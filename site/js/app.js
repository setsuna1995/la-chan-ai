import { findAnswer, fuseRankings, rankBm25, FALLBACK_TEXT, normalize } from './match.js';
import { fetchVectorResults, fetchOpener, fetchPick, hasServer } from './search-api.js';
import { CARD_THEMES, cleanName, cardLines, drawCard } from './card.js';
import { setupTraitChecker } from './trait-checker.js';

const GROUP_LABELS = {
  'tu-nhien': 'Tự nhiên',
  'ban-tong-hop': 'Bán tổng hợp',
  'tong-hop': 'Tổng hợp',
  'nup-bong': 'Núp bóng & Điện tử'
};

const GROUP_ICONS = {
  'tu-nhien': './assets/icons/thao-moc.svg',
  'ban-tong-hop': './assets/icons/bot.svg',
  'tong-hop': './assets/icons/thuoc-vien.svg',
  'nup-bong': './assets/icons/do-uong.svg'
};

const SVG_NS = 'http://www.w3.org/2000/svg';

const ICON_SHAPES = {
  question: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['path', { d: 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3' }],
    ['path', { d: 'M12 17h.01' }]
  ],
  alert: [
    ['path', { d: 'm10.29 3.86-8.4 14.53A2 2 0 0 0 3.6 21h16.8a2 2 0 0 0 1.71-2.61l-8.4-14.53a2 2 0 0 0-3.42 0z' }],
    ['path', { d: 'M12 9v4' }],
    ['path', { d: 'M12 17h.01' }]
  ],
  shieldCheck: [
    ['path', { d: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' }],
    ['path', { d: 'm9 12 2 2 4-4' }]
  ],
  phone: [
    ['path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' }]
  ],
  card: [
    ['rect', { x: '3', y: '4', width: '18', height: '16', rx: '2' }],
    ['path', { d: 'M7 9h10' }],
    ['path', { d: 'M7 13h6' }]
  ],
  chevronRight: [
    ['path', { d: 'm9 18 6-6-6-6' }]
  ],
  chevronDown: [
    ['path', { d: 'm6 9 6 6 6-6' }]
  ],
  refresh: [
    ['path', { d: 'M3 12a9 9 0 1 0 3-6.7L3 8' }],
    ['path', { d: 'M3 3v5h5' }]
  ],
  externalLink: [
    ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }],
    ['polyline', { points: '15 3 21 3 21 9' }],
    ['line', { x1: '10', y1: '14', x2: '21', y2: '3' }]
  ]
};

const QA_CATEGORIES = {
  'nhan-dien': { id: 'nhan-dien', label: 'Nhận diện ma túy' },
  'phap-luat': { id: 'phap-luat', label: 'Pháp luật & Xử phạt' },
  'tinh-huong': { id: 'tinh-huong', label: 'Tình huống thực tế' }
};

const FEATURED_QA_IDS = [
  'nuoc-vui-1',
  'pod-chill-1',
  'tem-giay-1',
  'pdf-th-2',
  'pl-luat-2025-1',
  'tinh-huong-lo-dung-1'
];

const FALLBACK_RECOVERY_IDS = [
  'tinh-huong-kiem-tra-1',
  'tinh-huong-bi-moi-1',
  'tinh-huong-duong-day-nong-1'
];

function svgIcon(name, size = 18) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  const shapes = ICON_SHAPES[name] || [];
  for (const [tag, attrs] of shapes) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, v);
    }
    svg.appendChild(node);
  }
  return svg;
}

// Hình minh họa cho câu trả lời dự phòng: biển dừng + điện thoại (nhắc "đừng thử, hãy báo").
const FALLBACK_ART_SHAPES = [
  ['ellipse', { cx: '110', cy: '112', rx: '90', ry: '6', fill: '#FFE4E6' }],
  ['path', { d: 'M48 18 h28 l20 20 v28 l-20 20 h-28 l-20 -20 v-28 z', fill: '#C81E2B', stroke: '#0F172A', 'stroke-width': '2.4', 'stroke-linejoin': 'round' }],
  ['rect', { x: '40', y: '46', width: '44', height: '12', rx: '4', fill: '#FFFFFF' }],
  ['path', { d: 'M62 86 v24', stroke: '#0F172A', 'stroke-width': '4', 'stroke-linecap': 'round' }],
  ['rect', { x: '128', y: '20', width: '52', height: '92', rx: '10', fill: '#0F172A' }],
  ['rect', { x: '134', y: '30', width: '40', height: '72', rx: '5', fill: '#FFF1F2' }],
  ['circle', { cx: '154', cy: '58', r: '14', fill: '#C81E2B' }],
  ['path', { d: 'M148 55 q6 9 12 6', fill: 'none', stroke: '#FFFFFF', 'stroke-width': '3', 'stroke-linecap': 'round' }],
  ['rect', { x: '142', y: '82', width: '24', height: '6', rx: '3', fill: '#F59E0B' }],
  ['path', { d: 'M192 40 a20 20 0 0 1 0 34', fill: 'none', stroke: '#E11D48', 'stroke-width': '4', 'stroke-linecap': 'round' }],
  ['path', { d: 'M202 30 a34 34 0 0 1 0 54', fill: 'none', stroke: '#E11D48', 'stroke-width': '4', 'stroke-linecap': 'round' }]
];

function fallbackArt() {
  const wrap = el('div', 'fallback-art');
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 220 120');
  svg.setAttribute('aria-hidden', 'true');
  for (const [tag, attrs] of FALLBACK_ART_SHAPES) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    svg.appendChild(node);
  }
  wrap.appendChild(svg);
  return wrap;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function getQaCategory(item) {
  if (item?.category && QA_CATEGORIES[item.category]) {
    return QA_CATEGORIES[item.category];
  }
  if (item?.typeId) return QA_CATEGORIES['nhan-dien'];
  return QA_CATEGORIES['tinh-huong'];
}

function createCategoryTag(cat) {
  const tag = el('span', 'qa-cat-tag', cat.label);
  tag.dataset.cat = cat.id;
  return tag;
}

function createAnswerBlocks(item) {
  const blocks = el('div', 'qa-blocks');

  const signsWrap = el('div', 'answer-block is-signs');
  const signsHead = el('div', 'answer-block-head');
  const signsIcon = el('span', 'answer-block-icon');
  signsIcon.appendChild(svgIcon('alert', 16));
  signsHead.appendChild(signsIcon);
  signsHead.appendChild(el('span', 'answer-label', 'Dấu hiệu nghi vấn'));
  signsWrap.appendChild(signsHead);
  signsWrap.appendChild(el('p', 'answer-text', item.signs));
  blocks.appendChild(signsWrap);

  const actionWrap = el('div', 'answer-block is-action');
  const actionHead = el('div', 'answer-block-head');
  const actionIcon = el('span', 'answer-block-icon');
  actionIcon.appendChild(svgIcon('shieldCheck', 16));
  actionHead.appendChild(actionIcon);
  actionHead.appendChild(el('span', 'answer-label', 'Việc nên làm'));
  actionWrap.appendChild(actionHead);
  actionWrap.appendChild(el('p', 'answer-text', item.action));
  blocks.appendChild(actionWrap);

  return blocks;
}

function createActionButton(tag, className, iconName, label) {
  const btn = el(tag, className);
  btn.appendChild(svgIcon(iconName, 18));
  btn.appendChild(el('span', null, label));
  return btn;
}

function getRelatedItems(item, qa, typeGroupMap) {
  const cat = getQaCategory(item, typeGroupMap);
  const sameType = item.typeId
    ? qa.filter((q) => q.id !== item.id && q.typeId === item.typeId)
    : [];
  const sameCat = qa.filter(
    (q) => q.id !== item.id && q.typeId !== item.typeId && getQaCategory(q, typeGroupMap).id === cat.id
  );
  return [...sameType, ...sameCat].slice(0, 3);
}

function hideLiveSuggest() {
  const box = document.getElementById('qa-live-suggest');
  if (box) {
    box.hidden = true;
    box.replaceChildren();
  }
}

function syncChipStates(query) {
  const normQuery = normalize(query);
  for (const chip of document.querySelectorAll('.chip-btn')) {
    const isActive = Boolean(normQuery) && normalize(chip.dataset.query || '') === normQuery;
    chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  }
}

function scrollToTypeCard(typeId) {
  const target = document.getElementById(`type-${typeId}`);
  if (!target) return;
  const allBtn = document.querySelector('.filter-btn[data-group="all"]');
  if (allBtn) allBtn.click();
  const toggleBtn = target.querySelector('.type-detail-toggle[aria-expanded="false"]');
  if (toggleBtn) toggleBtn.click();
  if (window.LTVMotion && typeof window.LTVMotion.smoothScrollToElement === 'function') {
    window.LTVMotion.smoothScrollToElement(target, { block: 'center' });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  target.classList.add('is-highlighted');
  setTimeout(() => target.classList.remove('is-highlighted'), 2000);
}

const PENDING_TEXT = 'Trợ lý đang hoàn thiện câu trả lời…';
const SUGGEST_WARNING = 'Dù không khớp đặc điểm nào, bạn cũng đừng thử và hãy báo người lớn.';
const MAX_PICK_CANDIDATES = 6;
let renderSeq = 0;
let pendingCount = 0;

function updatePendingIndicator() {
  const container = document.getElementById('assistant-result');
  const node = container.querySelector('.qa-pending');
  if (pendingCount > 0 && !node) {
    const indicator = el('p', 'qa-pending', PENDING_TEXT);
    indicator.setAttribute('role', 'status');
    container.prepend(indicator);
  } else if (pendingCount === 0 && node) {
    node.remove();
  }
}

// Đếm các request server còn chờ của lượt hiển thị hiện tại; lượt cũ bị bỏ qua.
async function trackPending(seq, promise) {
  if (seq === renderSeq) {
    pendingCount += 1;
    updatePendingIndicator();
  }
  try {
    return await promise;
  } finally {
    if (seq === renderSeq) {
      pendingCount -= 1;
      updatePendingIndicator();
    }
  }
}

function isCurrentQuery(query) {
  return document.getElementById('query-input').value === query;
}

function resultIds(res) {
  if (res.status === 'match') return [res.item.id];
  return (res.suggestions || []).map((s) => s.id);
}

function sameResult(a, b) {
  return a.status === b.status && resultIds(a).join() === resultIds(b).join();
}

async function enhanceWithVector(query, baseRes, qa, typeGroupMap, seq) {
  const vectors = await trackPending(seq, fetchVectorResults(query));
  if (vectors.length === 0 || !isCurrentQuery(query)) return;
  const fused = fuseRankings(query, qa, vectors);
  if (!sameResult(fused, baseRes)) {
    renderAssistant(query, qa, typeGroupMap, null, fused);
  }
}

// AI chỉ chọn và xếp lại các mục đã có; nội dung hiển thị vẫn là văn bản đã duyệt.
async function pickWithAi(query, res, qa, typeGroupMap, seq) {
  const bm25Items = rankBm25(query, qa).slice(0, MAX_PICK_CANDIDATES).map((e) => e.item);
  const candidates = [...new Set([...res.suggestions, ...bm25Items])].slice(0, MAX_PICK_CANDIDATES);
  const ids = await trackPending(seq, fetchPick(query, candidates.map((item) => item.id)));
  if (!ids || ids.length === 0 || seq !== renderSeq || !isCurrentQuery(query)) return;
  const byId = new Map(candidates.map((item) => [item.id, item]));
  const picked = { status: 'suggest', suggestions: ids.map((id) => byId.get(id)), score: res.score, picked: true };
  if (!sameResult(picked, res)) {
    renderAssistant(query, qa, typeGroupMap, null, picked);
  }
}

async function showOpener(query, itemId, seq) {
  const opener = await trackPending(seq, fetchOpener(query, itemId));
  const box = document.querySelector('#assistant-result .answer-box');
  if (!opener || !isCurrentQuery(query) || box?.dataset.itemId !== itemId) return;
  if (box.querySelector('.qa-opener')) return;
  (box.querySelector('.qa-answer-head') || box).prepend(el('p', 'qa-opener', opener));
}

function renderAssistant(query, qa, typeGroupMap, forcedItem = null, presetResult = null) {
  const hint = document.getElementById('assistant-hint');
  const container = document.getElementById('assistant-result');
  const input = document.getElementById('query-input');
  const clearBtn = document.getElementById('query-clear-btn');

  hideLiveSuggest();
  syncChipStates(query);
  if (clearBtn) {
    clearBtn.hidden = !String(query || '').trim();
  }
  container.replaceChildren();
  renderSeq += 1;
  pendingCount = 0;
  const seq = renderSeq;

  const res = presetResult || (forcedItem ? { status: 'match', item: forcedItem } : findAnswer(query, qa));
  if (res.status === 'empty') {
    hint.hidden = false;
    return;
  }
  hint.hidden = true;

  const typedQuery = !forcedItem && hasServer();
  if (typedQuery && !presetResult) {
    enhanceWithVector(query, res, qa, typeGroupMap, seq);
  }
  if (typedQuery && res.status === 'match') {
    showOpener(query, res.item.id, seq);
  }
  if (typedQuery && res.status === 'suggest' && !res.picked) {
    pickWithAi(query, res, qa, typeGroupMap, seq);
  }

  const resetQuery = () => {
    input.value = '';
    renderAssistant('', qa, typeGroupMap);
    input.focus();
  };

  if (res.status === 'match') {
    const cat = getQaCategory(res.item, typeGroupMap);
    const box = el('div', 'answer-box');
    box.dataset.itemId = res.item.id;

    const head = el('div', 'qa-answer-head');
    const meta = el('div', 'qa-answer-meta');
    meta.appendChild(createCategoryTag(cat));
    meta.appendChild(el('span', 'qa-badge-sub', 'Câu trả lời nhanh'));
    head.appendChild(meta);

    const qRow = el('div', 'qa-question-row');
    const qBadge = el('span', 'qa-q-badge');
    qBadge.appendChild(svgIcon('question', 18));
    qRow.appendChild(qBadge);
    qRow.appendChild(el('h3', 'answer-question', res.item.question));
    head.appendChild(qRow);
    box.appendChild(head);

    const body = el('div', 'qa-answer-body');
    body.appendChild(createAnswerBlocks(res.item));

    const actions = el('div', 'answer-actions');
    const callJump = createActionButton('a', 'btn btn-danger', 'phone', 'Tới mục Đường dây nóng');
    callJump.href = '#sec-hotline';
    actions.appendChild(callJump);

    if (res.item.typeId) {
      const cardJump = createActionButton('button', 'btn btn-secondary', 'card', 'Xem thẻ cảnh báo chi tiết');
      cardJump.type = 'button';
      cardJump.addEventListener('click', () => scrollToTypeCard(res.item.typeId));
      actions.appendChild(cardJump);
    }

    const askAgainBtn = createActionButton('button', 'btn btn-ghost', 'refresh', 'Hỏi câu khác');
    askAgainBtn.type = 'button';
    askAgainBtn.addEventListener('click', resetQuery);
    actions.appendChild(askAgainBtn);
    body.appendChild(actions);

    const related = getRelatedItems(res.item, qa, typeGroupMap);
    if (related.length > 0) {
      const relWrap = el('div', 'qa-related');
      relWrap.appendChild(el('p', 'qa-sub-heading', 'Câu hỏi liên quan bạn có thể xem thêm:'));
      const relList = el('div', 'qa-related-list');
      for (const rel of related) {
        const relBtn = el('button', 'qa-related-btn');
        relBtn.type = 'button';
        relBtn.appendChild(el('span', null, rel.question));
        relBtn.appendChild(svgIcon('chevronRight', 18));
        relBtn.addEventListener('click', () => {
          input.value = rel.question;
          renderAssistant(rel.question, qa, typeGroupMap, rel);
        });
        relList.appendChild(relBtn);
      }
      relWrap.appendChild(relList);
      body.appendChild(relWrap);
    }

    box.appendChild(body);
    container.appendChild(box);
    return;
  }

  const box = el('div', 'answer-box is-fallback');
  const head = el('div', 'qa-answer-head');
  const meta = el('div', 'qa-answer-meta');
  const fallbackTag = el('span', 'qa-cat-tag', 'Lưu ý quan trọng');
  fallbackTag.dataset.cat = 'fallback';
  meta.appendChild(fallbackTag);
  head.appendChild(meta);

  const qRow = el('div', 'qa-question-row');
  const qBadge = el('span', 'qa-q-badge');
  qBadge.appendChild(svgIcon('alert', 18));
  qRow.appendChild(qBadge);
  qRow.appendChild(el('p', 'answer-question', FALLBACK_TEXT));
  head.appendChild(qRow);
  box.appendChild(head);

  const body = el('div', 'qa-answer-body');
  body.appendChild(fallbackArt());
  if (res.status === 'suggest' && Array.isArray(res.suggestions) && res.suggestions.length > 0) {
    const suggestWrap = el('div');
    suggestWrap.appendChild(el('p', 'qa-sub-heading', 'Có phải bạn muốn hỏi:'));
    const list = el('div', 'suggest-list');
    for (const item of res.suggestions) {
      const btn = el('button', 'suggest-btn');
      btn.type = 'button';
      const textWrap = el('span', 'suggest-text');
      textWrap.appendChild(el('span', 'suggest-q', item.question));
      if (item.category === 'nhan-dien') {
        textWrap.appendChild(el('span', 'suggest-signs', `Đặc điểm để tự kiểm tra: ${item.signs}`));
      }
      btn.appendChild(textWrap);
      btn.appendChild(svgIcon('chevronRight', 18));
      btn.addEventListener('click', () => {
        input.value = item.question;
        renderAssistant(item.question, qa, typeGroupMap, item);
      });
      list.appendChild(btn);
    }
    suggestWrap.appendChild(list);
    if (res.suggestions.some((item) => item.category === 'nhan-dien')) {
      suggestWrap.appendChild(el('p', 'suggest-warning', SUGGEST_WARNING));
    }
    body.appendChild(suggestWrap);
  } else {
    const byId = new Map(qa.map((item) => [item.id, item]));
    const fallbackItems = FALLBACK_RECOVERY_IDS.map((id) => byId.get(id)).filter(Boolean);
    const recoveryList = fallbackItems.length > 0 ? fallbackItems : qa.slice(0, 3);
    if (recoveryList.length > 0) {
      const recWrap = el('div');
      recWrap.appendChild(el('p', 'qa-sub-heading', 'Bạn có thể xem nhanh vài tình huống hay gặp:'));
      const list = el('div', 'qa-related-list');
      for (const item of recoveryList) {
        const btn = el('button', 'fallback-suggest-btn');
        btn.type = 'button';
        btn.appendChild(el('span', null, item.question));
        btn.appendChild(svgIcon('chevronRight', 18));
        btn.addEventListener('click', () => {
          input.value = item.question;
          renderAssistant(item.question, qa, typeGroupMap, item);
        });
        list.appendChild(btn);
      }
      recWrap.appendChild(list);
      body.appendChild(recWrap);
    }
  }

  const actions = el('div', 'answer-actions');
  const callJump = createActionButton('a', 'btn btn-danger', 'phone', 'Tới mục Đường dây nóng');
  callJump.href = '#sec-hotline';
  actions.appendChild(callJump);

  const askAgainBtn = createActionButton('button', 'btn btn-ghost', 'refresh', 'Hỏi câu khác');
  askAgainBtn.type = 'button';
  askAgainBtn.addEventListener('click', resetQuery);
  actions.appendChild(askAgainBtn);

  body.appendChild(actions);
  box.appendChild(body);
  container.appendChild(box);
}

function setupLiveSuggest(input, clearBtn, qa, typeGroupMap) {
  const suggestBox = document.getElementById('qa-live-suggest');
  const searchWrap = input.closest('.search-wrap');

  const updateClearVisibility = () => {
    clearBtn.hidden = !input.value.trim();
  };

  const renderLive = () => {
    updateClearVisibility();
    const norm = normalize(input.value);
    if (norm.length < 2) {
      hideLiveSuggest();
      return;
    }

    const qTokens = norm.split(' ').filter(Boolean);
    const candidates = [];
    for (const item of qa) {
      const normQ = normalize(item.question);
      const normKws = (item.keywords || []).map(normalize);
      let rank = 0;
      if (normKws.some((k) => k === norm || k.includes(norm))) {
        rank = 3;
      } else if (normQ.includes(norm)) {
        rank = 2;
      } else if (qTokens.every((t) => normQ.includes(t) || normKws.some((k) => k.includes(t)))) {
        rank = 1;
      }
      if (rank > 0) {
        candidates.push({ item, rank });
      }
    }

    candidates.sort((a, b) => b.rank - a.rank);
    const top = candidates.slice(0, 4);
    if (top.length === 0) {
      hideLiveSuggest();
      return;
    }

    suggestBox.replaceChildren();
    suggestBox.appendChild(el('div', 'qa-live-head', 'Gợi ý nhanh khớp với từ bạn đang gõ'));
    for (const { item } of top) {
      const btn = el('button', 'qa-live-item');
      btn.type = 'button';
      const textWrap = el('span', 'qa-live-text');
      textWrap.appendChild(createCategoryTag(getQaCategory(item, typeGroupMap)));
      textWrap.appendChild(el('span', 'qa-live-q', item.question));
      btn.appendChild(textWrap);
      btn.appendChild(svgIcon('chevronRight', 18));
      btn.addEventListener('click', () => {
        input.value = item.question;
        renderAssistant(item.question, qa, typeGroupMap, item);
      });
      suggestBox.appendChild(btn);
    }
    suggestBox.hidden = false;
  };

  input.addEventListener('input', renderLive);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideLiveSuggest();
    }
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    hideLiveSuggest();
    renderAssistant('', qa, typeGroupMap);
    input.focus();
  });

  document.addEventListener('click', (e) => {
    if (searchWrap && !searchWrap.contains(e.target)) {
      hideLiveSuggest();
    }
  });
}

function setupQaLibrary(qa, typeGroupMap) {
  const tabRow = document.getElementById('qa-tab-row');
  const listEl = document.getElementById('qa-accordion-list');
  const statusEl = document.getElementById('qa-count-status');
  const moreWrap = document.getElementById('qa-more-wrap');
  if (!tabRow || !listEl || !statusEl || !moreWrap) return;

  const byId = new Map(qa.map((item) => [item.id, item]));
  const featuredItems = FEATURED_QA_IDS.map((id) => byId.get(id)).filter(Boolean);
  const featuredList = featuredItems.length >= 4 ? featuredItems : qa.slice(0, 6);

  const tabs = [
    { id: 'featured', label: 'Nổi bật' },
    { id: 'nhan-dien', label: 'Nhận diện ma túy' },
    { id: 'phap-luat', label: 'Pháp luật & Xử phạt' },
    { id: 'tinh-huong', label: 'Tình huống thực tế' },
    { id: 'all', label: `Tất cả (${qa.length})` }
  ];

  let activeTab = 'featured';
  let visibleCount = 6;
  const openIds = new Set();

  const getFiltered = () => {
    if (activeTab === 'featured') return featuredList;
    if (activeTab === 'all') return qa;
    return qa.filter((item) => getQaCategory(item, typeGroupMap).id === activeTab);
  };

  const renderList = (animate = false) => {
    const filtered = getFiltered();
    const shown = filtered.slice(0, visibleCount);

    statusEl.textContent = `Đang hiện ${shown.length} / ${filtered.length} câu hỏi`;
    listEl.replaceChildren();

    shown.forEach((item, idx) => {
      const isOpen = openIds.has(item.id);
      const cardClass = [
        'qa-item',
        isOpen ? 'is-open' : '',
        animate ? 'is-entering' : ''
      ].filter(Boolean).join(' ');
      const card = el('article', cardClass);
      if (animate) {
        card.style.animationDelay = `${Math.min(idx, 6) * 60}ms`;
        card.addEventListener(
          'animationend',
          () => {
            card.classList.remove('is-entering');
            card.style.animationDelay = '';
          },
          { once: true }
        );
      }
      const panelId = `qa-panel-${item.id}`;

      const trigger = el('button', 'qa-trigger');
      trigger.type = 'button';
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      trigger.setAttribute('aria-controls', panelId);

      const main = el('span', 'qa-trigger-main');
      main.appendChild(createCategoryTag(getQaCategory(item, typeGroupMap)));
      main.appendChild(el('span', 'qa-trigger-q', item.question));
      trigger.appendChild(main);

      const chev = el('span', 'qa-chevron-wrap');
      chev.appendChild(svgIcon('chevronDown', 18));
      trigger.appendChild(chev);

      const panel = el('div', 'qa-panel');
      panel.id = panelId;
      panel.hidden = !isOpen;
      panel.appendChild(createAnswerBlocks(item));

      const panelActions = el('div', 'qa-panel-actions');
      if (item.typeId) {
        const cardBtn = createActionButton('button', 'btn btn-secondary', 'card', 'Xem thẻ cảnh báo');
        cardBtn.type = 'button';
        cardBtn.addEventListener('click', () => scrollToTypeCard(item.typeId));
        panelActions.appendChild(cardBtn);
      }
      const hotLink = createActionButton('a', 'btn btn-danger', 'phone', 'Đường dây nóng');
      hotLink.href = '#sec-hotline';
      panelActions.appendChild(hotLink);
      panel.appendChild(panelActions);

      trigger.addEventListener('click', () => {
        const nextOpen = !openIds.has(item.id);
        if (nextOpen) {
          openIds.add(item.id);
        } else {
          openIds.delete(item.id);
        }
        trigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
        panel.hidden = !nextOpen;
        card.classList.toggle('is-open', nextOpen);
      });

      card.appendChild(trigger);
      card.appendChild(panel);
      listEl.appendChild(card);
    });

    moreWrap.replaceChildren();
    const remaining = filtered.length - shown.length;
    if (remaining > 0) {
      moreWrap.hidden = false;
      const moreBtn = el('button', 'btn btn-secondary qa-more-btn', `Xem thêm câu hỏi (còn ${remaining} câu)`);
      moreBtn.type = 'button';
      moreBtn.addEventListener('click', () => {
        visibleCount += 8;
        renderList(true);
      });
      moreWrap.appendChild(moreBtn);
    } else {
      moreWrap.hidden = true;
    }
  };

  tabRow.replaceChildren();
  for (const tab of tabs) {
    const btn = el('button', 'qa-tab-btn', tab.label);
    btn.type = 'button';
    btn.dataset.tab = tab.id;
    btn.setAttribute('aria-pressed', tab.id === activeTab ? 'true' : 'false');
    btn.addEventListener('click', () => {
      activeTab = tab.id;
      visibleCount = 6;
      for (const b of tabRow.querySelectorAll('.qa-tab-btn')) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      renderList(true);
    });
    tabRow.appendChild(btn);
  }

  renderList(false);
}

function renderTypes(types) {
  const grid = document.getElementById('types-grid');
  grid.replaceChildren();

  for (const item of types) {
    const card = el('article', 'type-card');
    card.id = `type-${item.id}`;
    card.dataset.group = item.group;

    if (item.image) {
      const media = el('div', 'type-media');
      const img = el('img', 'type-photo');
      img.src = item.image;
      img.alt = `Hình minh họa ${item.name}`;
      img.loading = 'lazy';
      media.appendChild(img);
      if (GROUP_LABELS[item.group]) {
        media.appendChild(el('span', 'type-group-pill', GROUP_LABELS[item.group]));
      }
      card.appendChild(media);
    }

    const head = el('div', 'type-head');
    if (!item.image) {
      const icon = el('img', 'type-icon');
      icon.src = GROUP_ICONS[item.group] || GROUP_ICONS['nup-bong'];
      icon.alt = '';
      icon.setAttribute('aria-hidden', 'true');
      head.appendChild(icon);
    }

    head.appendChild(el('h3', 'type-name', item.name));
    if (!item.image && GROUP_LABELS[item.group]) {
      head.appendChild(el('span', 'type-group-pill', GROUP_LABELS[item.group]));
    }
    card.appendChild(head);

    const summaryBox = el('div', 'type-summary');
    const pSummary = el('p', 'type-summary-text');
    pSummary.appendChild(el('strong', null, 'Ngụy trang: '));
    pSummary.appendChild(document.createTextNode(item.disguise));
    summaryBox.appendChild(pSummary);
    card.appendChild(summaryBox);

    const extraId = `type-extra-${item.id}`;
    const toggleBtn = el('button', 'type-detail-toggle');
    toggleBtn.type = 'button';
    toggleBtn.setAttribute('aria-expanded', 'false');
    toggleBtn.setAttribute('aria-controls', extraId);
    const toggleLabel = el('span', 'type-toggle-label', 'Xem chi tiết');
    const chevron = svgIcon('chevronDown', 18);
    chevron.classList.add('type-toggle-chevron');
    toggleBtn.appendChild(toggleLabel);
    toggleBtn.appendChild(chevron);
    card.appendChild(toggleBtn);

    const extra = el('div', 'type-extra');
    extra.id = extraId;
    extra.hidden = true;

    const pSigns = el('p', 'type-extra-block is-signs');
    pSigns.appendChild(el('strong', null, 'Dấu hiệu: '));
    pSigns.appendChild(document.createTextNode(item.signs));
    extra.appendChild(pSigns);

    const pHarm = el('p', 'type-extra-block is-harm');
    pHarm.appendChild(el('strong', null, 'Tác hại: '));
    pHarm.appendChild(document.createTextNode(item.harm));
    extra.appendChild(pHarm);

    const ref = el('a', 'ref-link');
    ref.href = item.refUrl;
    ref.target = '_blank';
    ref.rel = 'noopener noreferrer';
    ref.appendChild(el('span', null, `Nguồn: ${item.refName}`));
    ref.appendChild(svgIcon('externalLink', 15));
    extra.appendChild(ref);

    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.getAttribute('aria-expanded') !== 'true';
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      extra.hidden = !isOpen;
      card.classList.toggle('is-open', isOpen);
      toggleLabel.textContent = isOpen ? 'Thu gọn' : 'Xem chi tiết';
    });

    card.appendChild(extra);
    grid.appendChild(card);
  }
}

function setupFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      for (const b of buttons) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      let visibleIdx = 0;
      for (const card of document.querySelectorAll('.type-card')) {
        const show = group === 'all' || card.dataset.group === group;
        card.hidden = !show;
        card.classList.remove('is-filtering');
        if (show) {
          card.classList.add('is-visible');
          void card.offsetWidth;
          card.style.animationDelay = `${Math.min(visibleIdx, 8) * 50}ms`;
          card.classList.add('is-filtering');
          card.addEventListener(
            'animationend',
            () => {
              card.classList.remove('is-filtering');
              card.style.animationDelay = '';
            },
            { once: true }
          );
          visibleIdx += 1;
        }
      }
      if (window.LTVMotion && typeof window.LTVMotion.refreshAOS === 'function') {
        window.LTVMotion.refreshAOS();
      }
    });
  }
}

async function copyTextToClipboard(text) {
  let copied = false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      copied = false;
    }
  }
  if (!copied) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      copied = document.execCommand('copy');
    } catch {
      copied = false;
    }
    ta.remove();
  }
  return copied;
}

function flashCopiedButton(btn) {
  if (!btn) return;
  btn.classList.add('is-copied');
  if (btn._copyTimer) clearTimeout(btn._copyTimer);
  btn._copyTimer = setTimeout(() => {
    btn.classList.remove('is-copied');
    btn._copyTimer = null;
  }, 1800);
}

function renderHotlineNoteLines(noteEl, rawNote) {
  if (!noteEl) return;
  const lines = String(rawNote || '')
    .split(/\s+[–—-]\s+|\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean);
  noteEl.replaceChildren();
  if (lines.length === 0) {
    noteEl.hidden = true;
    return;
  }
  lines.forEach((line, idx) => {
    const formatted = idx > 0 ? line.charAt(0).toUpperCase() + line.slice(1) : line;
    const span = document.createElement('span');
    span.className = 'hotline-note-line';
    span.textContent = formatted;
    noteEl.appendChild(span);
  });
  noteEl.hidden = false;
}

function setupHotlineAndInbox(cfg) {
  const hotlineBtn = document.getElementById('hotline-btn');
  const hotlineNote = document.getElementById('hotline-note');
  const hotlineMetaBox = document.getElementById('hotline-meta-box');
  const hotlineNumberText = document.getElementById('hotline-number-text');
  const copyHotlineBtn = document.getElementById('copy-hotline-btn');
  const copyHotlineStatus = document.getElementById('copy-hotline-status');

  if (cfg?.hotline?.verified && cfg.hotline.number) {
    const telNum = cfg.hotline.tel || String(cfg.hotline.number).replace(/[^0-9+]/g, '');
    hotlineBtn.href = `tel:${telNum}`;
    hotlineBtn.removeAttribute('aria-disabled');
    hotlineBtn.textContent = cfg.hotline.label;
    renderHotlineNoteLines(hotlineNote, cfg.hotline.note);
    if (hotlineMetaBox && hotlineNumberText && copyHotlineBtn) {
      hotlineNumberText.textContent = cfg.hotline.number;
      hotlineMetaBox.hidden = false;
      copyHotlineBtn.onclick = async () => {
        const copied = await copyTextToClipboard(cfg.hotline.number);
        if (copied) flashCopiedButton(copyHotlineBtn);
        if (copyHotlineStatus) {
          copyHotlineStatus.textContent = copied
            ? `Đã sao chép số đường dây nóng: ${cfg.hotline.number}`
            : `Số đường dây nóng: ${cfg.hotline.number}`;
          copyHotlineStatus.hidden = false;
        }
      };
    }
  } else {
    hotlineBtn.removeAttribute('href');
    hotlineBtn.setAttribute('aria-disabled', 'true');
    hotlineBtn.textContent = 'Đường dây nóng đang được cập nhật';
    if (hotlineNote) hotlineNote.hidden = true;
    if (hotlineMetaBox) hotlineMetaBox.hidden = true;
    if (copyHotlineStatus) copyHotlineStatus.hidden = true;
  }

  const inboxBtn = document.getElementById('inbox-btn');
  const inboxMetaBox = document.getElementById('inbox-meta-box');
  const inboxEmailText = document.getElementById('inbox-email-text');
  const copyInboxBtn = document.getElementById('copy-inbox-btn');
  const copyInboxStatus = document.getElementById('copy-inbox-status');

  if (cfg?.inbox?.verified && cfg.inbox.url) {
    inboxBtn.href = cfg.inbox.url;
    inboxBtn.textContent = cfg.inbox.label;
    inboxBtn.hidden = false;
    if (String(cfg.inbox.url).startsWith('mailto:')) {
      inboxBtn.removeAttribute('target');
      inboxBtn.removeAttribute('rel');
    } else {
      inboxBtn.target = '_blank';
      inboxBtn.rel = 'noopener noreferrer';
    }
  } else {
    inboxBtn.hidden = true;
  }

  const email = cfg?.inbox?.email || (String(cfg?.inbox?.url || '').startsWith('mailto:') ? String(cfg.inbox.url).slice(7) : '');
  if (inboxMetaBox && inboxEmailText && copyInboxBtn) {
    if (cfg?.inbox?.verified && email) {
      inboxEmailText.textContent = email;
      inboxMetaBox.hidden = false;
      copyInboxBtn.onclick = async () => {
        const copied = await copyTextToClipboard(email);
        if (copied) flashCopiedButton(copyInboxBtn);
        if (copyInboxStatus) {
          copyInboxStatus.textContent = copied
            ? `Đã sao chép địa chỉ email: ${email}`
            : `Địa chỉ email: ${email}`;
          copyInboxStatus.hidden = false;
        }
      };
    } else {
      inboxMetaBox.hidden = true;
      if (copyInboxStatus) copyInboxStatus.hidden = true;
    }
  }
}

function countGraphemes(text) {
  const cleaned = cleanName(text);
  if (!cleaned) return 0;
  const segmenter = new Intl.Segmenter('vi', { granularity: 'grapheme' });
  return [...segmenter.segment(cleaned)].length;
}

function spawnSparkles(anchor) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  const rect = anchor.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const palette = ['#1D4ED8', '#0EA5E9', '#10B981', '#F59E0B', '#E11D48'];

  const layer = document.createElement('div');
  layer.className = 'sparkle-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  for (let i = 0; i < 14; i++) {
    const dot = document.createElement('span');
    dot.className = 'sparkle-dot';
    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.3;
    const dist = 46 + Math.random() * 72;
    dot.style.left = `${originX}px`;
    dot.style.top = `${originY}px`;
    dot.style.backgroundColor = palette[i % palette.length];
    dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    dot.style.setProperty('--dy', `${Math.sin(angle) * dist - 28}px`);
    dot.style.setProperty('--rot', `${Math.round(Math.random() * 360 - 180)}deg`);
    layer.appendChild(dot);
  }
  setTimeout(() => layer.remove(), 1150);
}

const CARD_ARTWORKS = {
  'ban-than': './assets/cards/ban-than.jpg',
  'ngon-duoc': './assets/cards/ngon-duoc.jpg',
  'la-chan': './assets/cards/la-chan.jpg'
};

function setupCardBuilder() {
  const fromInput = document.getElementById('from-name');
  const toInput = document.getElementById('to-name');
  const fromCount = document.getElementById('from-count');
  const toCount = document.getElementById('to-count');
  const canvas = document.getElementById('card-canvas');
  const stage = document.getElementById('card-stage');
  const shareBtn = document.getElementById('share-card-btn');
  const shareStatus = document.getElementById('card-share-status');
  const themeBtns = document.querySelectorAll('.theme-btn');
  const artBtns = document.querySelectorAll('.art-btn');
  const photoInput = document.getElementById('card-photo-input');
  const photoClearBtn = document.getElementById('card-photo-clear');

  let activeTheme = 'wave';
  let activeArtKey = 'ban-than';
  let artLockedByUser = false;
  let customPhotoImg = null;
  let customPhotoUrl = null;

  const logo = new Image();
  let logoReady = false;

  const artCache = new Map();
  const artReady = new Set();

  const updateCounters = () => {
    if (fromCount) fromCount.textContent = `${countGraphemes(fromInput.value)}/30`;
    if (toCount) toCount.textContent = `${countGraphemes(toInput.value)}/30`;
  };

  const syncArtButtons = () => {
    for (const btn of artBtns) {
      const pressed = !customPhotoImg && btn.dataset.art === activeArtKey;
      btn.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  };

  const getActiveArtwork = () => {
    if (customPhotoImg) return customPhotoImg;
    if (activeArtKey === 'logo') return null;
    if (artReady.has(activeArtKey)) return artCache.get(activeArtKey) || null;
    return null;
  };

  const popCanvas = () => {
    canvas.classList.remove('is-pop');
    void canvas.offsetWidth;
    canvas.classList.add('is-pop');
  };

  const redraw = () => {
    updateCounters();
    const lines = cardLines(fromInput.value, toInput.value);
    drawCard(canvas, lines, logoReady ? logo : null, activeTheme, getActiveArtwork());
  };

  logo.onload = () => {
    logoReady = true;
    redraw();
  };
  logo.src = './assets/logo.jpg';

  for (const [key, src] of Object.entries(CARD_ARTWORKS)) {
    const img = new Image();
    img.onload = () => {
      artReady.add(key);
      if (!customPhotoImg && activeArtKey === key) redraw();
    };
    img.src = src;
    artCache.set(key, img);
  }

  syncArtButtons();
  redraw();

  for (const btn of themeBtns) {
    btn.addEventListener('click', () => {
      activeTheme = btn.dataset.theme || 'wave';
      for (const b of themeBtns) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      if (stage) stage.dataset.theme = activeTheme;
      if (!customPhotoImg && !artLockedByUser) {
        activeArtKey = CARD_THEMES[activeTheme]?.defaultArt || 'ban-than';
        syncArtButtons();
      }
      redraw();
      popCanvas();
    });
  }

  for (const btn of artBtns) {
    btn.addEventListener('click', () => {
      if (customPhotoUrl) {
        URL.revokeObjectURL(customPhotoUrl);
        customPhotoUrl = null;
      }
      customPhotoImg = null;
      if (photoInput) photoInput.value = '';
      if (photoClearBtn) photoClearBtn.hidden = true;
      activeArtKey = btn.dataset.art || 'ban-than';
      artLockedByUser = true;
      syncArtButtons();
      redraw();
      popCanvas();
    });
  }

  if (photoInput) {
    photoInput.addEventListener('change', () => {
      const file = photoInput.files && photoInput.files[0];
      if (!file) return;
      const nextUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        if (customPhotoUrl) URL.revokeObjectURL(customPhotoUrl);
        customPhotoUrl = nextUrl;
        customPhotoImg = img;
        if (photoClearBtn) photoClearBtn.hidden = false;
        syncArtButtons();
        redraw();
        popCanvas();
      };
      img.onerror = () => {
        URL.revokeObjectURL(nextUrl);
      };
      img.src = nextUrl;
    });
  }

  if (photoClearBtn) {
    photoClearBtn.addEventListener('click', () => {
      if (customPhotoUrl) {
        URL.revokeObjectURL(customPhotoUrl);
        customPhotoUrl = null;
      }
      customPhotoImg = null;
      if (photoInput) photoInput.value = '';
      photoClearBtn.hidden = true;
      syncArtButtons();
      redraw();
      popCanvas();
    });
  }

  fromInput.addEventListener('input', redraw);
  toInput.addEventListener('input', redraw);

  shareBtn.addEventListener('click', () => {
    redraw();
    if (!window.LTVMotion || typeof window.LTVMotion.burstConfetti !== 'function' || !window.LTVMotion.burstConfetti(shareBtn)) {
      spawnSparkles(shareBtn);
    }
    if (shareStatus) {
      shareStatus.textContent = 'Đã tải xuống ảnh thiệp cam kết về máy.';
      shareStatus.hidden = false;
    }
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'thiep-cam-ket.png';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  });
}

async function init() {
  setupCardBuilder();

  const [qa, types, cfg, traits] = await Promise.all([
    fetch('./data/qa.json').then((r) => r.json()),
    fetch('./data/types.json').then((r) => r.json()),
    fetch('./data/config.json').then((r) => r.json()),
    fetch('./data/traits.json').then((r) => r.json())
  ]);
  setupTraitChecker({ traits, types, onShowType: scrollToTypeCard });

  const heroQaCount = document.getElementById('hero-qa-count');
  if (heroQaCount) {
    heroQaCount.textContent = `${qa.length} tình huống`;
  }
  for (const node of document.querySelectorAll('[data-qa-total]')) {
    node.textContent = String(qa.length);
  }
  const assistantQaCount = document.getElementById('assistant-qa-count');
  if (assistantQaCount) {
    assistantQaCount.textContent = `${qa.length} câu hỏi thường gặp`;
  }

  const typeGroupMap = new Map(types.map((t) => [t.id, t.group]));

  const form = document.getElementById('query-form');
  const input = document.getElementById('query-input');
  const clearBtn = document.getElementById('query-clear-btn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    renderAssistant(input.value, qa, typeGroupMap);
  });

  for (const chip of document.querySelectorAll('.chip-btn')) {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.query || '';
      renderAssistant(input.value, qa, typeGroupMap);
    });
  }

  setupLiveSuggest(input, clearBtn, qa, typeGroupMap);
  setupQaLibrary(qa, typeGroupMap);
  renderTypes(types);
  setupFilters();
  setupHotlineAndInbox(cfg);
  if (window.LTVMotion) {
    if (typeof window.LTVMotion.refreshAOS === 'function') window.LTVMotion.refreshAOS();
    if (typeof window.LTVMotion.animateCounters === 'function') window.LTVMotion.animateCounters();
  }
}

init();
