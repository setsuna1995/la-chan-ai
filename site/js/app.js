import { findAnswer, FALLBACK_TEXT } from './match.js';
import { computePreview } from './validate.js';
import { cardLines, drawCard } from './card.js';

const GROUP_ICONS = {
  'do-uong': './assets/icons/do-uong.svg',
  'banh-keo': './assets/icons/banh-keo.svg',
  'thuoc-la': './assets/icons/thuoc-la.svg',
  'thao-moc': './assets/icons/thao-moc.svg',
  'tem-giay': './assets/icons/tem-giay.svg',
  'thuoc-vien': './assets/icons/thuoc-vien.svg',
  'bot': './assets/icons/bot.svg'
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function scrollToTypeCard(typeId) {
  const target = document.getElementById(`type-${typeId}`);
  if (!target) return;
  const allBtn = document.querySelector('.filter-btn[data-group="all"]');
  if (allBtn) allBtn.click();
  target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  target.classList.add('is-highlighted');
  setTimeout(() => target.classList.remove('is-highlighted'), 2000);
}

function renderAssistant(query, qa) {
  const hint = document.getElementById('assistant-hint');
  const container = document.getElementById('assistant-result');
  container.replaceChildren();

  const res = findAnswer(query, qa);
  if (res.status === 'empty') {
    hint.hidden = false;
    return;
  }
  hint.hidden = true;

  if (res.status === 'match') {
    const box = el('div', 'answer-box');
    box.appendChild(el('h3', 'answer-question', res.item.question));

    const signsWrap = el('div', 'answer-block is-signs');
    signsWrap.appendChild(el('span', 'answer-label', 'Dấu hiệu nghi vấn'));
    signsWrap.appendChild(el('span', null, res.item.signs));
    box.appendChild(signsWrap);

    const actionWrap = el('div', 'answer-block is-action');
    actionWrap.appendChild(el('span', 'answer-label', 'Việc nên làm'));
    actionWrap.appendChild(el('span', null, res.item.action));
    box.appendChild(actionWrap);

    const actions = el('div', 'answer-actions');
    const callJump = el('a', 'btn btn-danger', 'Tới mục Đường dây nóng');
    callJump.href = '#sec-hotline';
    actions.appendChild(callJump);

    if (res.item.typeId) {
      const cardJump = el('button', 'btn btn-secondary', 'Xem thẻ cảnh báo chi tiết');
      cardJump.type = 'button';
      cardJump.addEventListener('click', () => scrollToTypeCard(res.item.typeId));
      actions.appendChild(cardJump);
    }
    box.appendChild(actions);
    container.appendChild(box);
    return;
  }

  const box = el('div', 'answer-box is-fallback');
  box.appendChild(el('p', 'answer-question', FALLBACK_TEXT));

  if (res.status === 'suggest' && Array.isArray(res.suggestions) && res.suggestions.length > 0) {
    box.appendChild(el('span', 'answer-label', 'Có phải bạn muốn hỏi:'));
    const list = el('div', 'suggest-list');
    for (const item of res.suggestions) {
      const btn = el('button', 'suggest-btn', item.question);
      btn.type = 'button';
      btn.addEventListener('click', () => {
        const input = document.getElementById('query-input');
        input.value = item.keywords[0] || item.question;
        renderAssistant(input.value, qa);
      });
      list.appendChild(btn);
    }
    box.appendChild(list);
  }

  const actions = el('div', 'answer-actions');
  const callJump = el('a', 'btn btn-danger', 'Tới mục Đường dây nóng');
  callJump.href = '#sec-hotline';
  actions.appendChild(callJump);
  box.appendChild(actions);
  container.appendChild(box);
}

function renderTypes(types) {
  const grid = document.getElementById('types-grid');
  grid.replaceChildren();

  for (const item of types) {
    const card = el('article', 'type-card');
    card.id = `type-${item.id}`;
    card.dataset.group = item.group;

    const head = el('div', 'type-head');
    if (item.image) {
      const img = el('img', 'type-photo');
      img.src = item.image;
      img.alt = item.name;
      head.appendChild(img);
    } else {
      const icon = el('img', 'type-icon');
      icon.src = GROUP_ICONS[item.group] || GROUP_ICONS['do-uong'];
      icon.alt = '';
      icon.setAttribute('aria-hidden', 'true');
      head.appendChild(icon);
    }

    const titleWrap = el('div');
    titleWrap.appendChild(el('h3', 'type-name', item.name));
    if (item.draft) {
      titleWrap.appendChild(el('span', 'draft-badge', 'Nháp – chờ đề cương BTC'));
    }
    head.appendChild(titleWrap);
    card.appendChild(head);

    const pDisguise = el('p', 'type-detail');
    pDisguise.appendChild(el('strong', null, 'Ngụy trang: '));
    pDisguise.appendChild(document.createTextNode(item.disguise));
    card.appendChild(pDisguise);

    const pSigns = el('p', 'type-detail');
    pSigns.appendChild(el('strong', null, 'Dấu hiệu: '));
    pSigns.appendChild(document.createTextNode(item.signs));
    card.appendChild(pSigns);

    const pHarm = el('p', 'type-detail');
    pHarm.appendChild(el('strong', null, 'Tác hại: '));
    pHarm.appendChild(document.createTextNode(item.harm));
    card.appendChild(pHarm);

    if (item.source) {
      const pSource = el('p', 'type-detail');
      pSource.appendChild(el('strong', null, 'Nguồn ảnh: '));
      pSource.appendChild(document.createTextNode(item.source));
      card.appendChild(pSource);
    }

    const ref = el('a', 'ref-link', `Nguồn: ${item.refName}`);
    ref.href = item.refUrl;
    ref.target = '_blank';
    ref.rel = 'noopener noreferrer';
    card.appendChild(ref);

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
      for (const card of document.querySelectorAll('.type-card')) {
        card.hidden = group !== 'all' && card.dataset.group !== group;
      }
    });
  }
}

function setupHotlineAndInbox(cfg) {
  const hotlineBtn = document.getElementById('hotline-btn');
  if (cfg?.hotline?.verified && cfg.hotline.number) {
    hotlineBtn.href = `tel:${cfg.hotline.number}`;
    hotlineBtn.removeAttribute('aria-disabled');
    hotlineBtn.textContent = `${cfg.hotline.label}: ${cfg.hotline.number}`;
  } else {
    hotlineBtn.removeAttribute('href');
    hotlineBtn.setAttribute('aria-disabled', 'true');
    hotlineBtn.textContent = 'Đang chờ trường xác nhận số';
  }

  const inboxBtn = document.getElementById('inbox-btn');
  if (cfg?.inbox?.verified && cfg.inbox.url) {
    inboxBtn.href = cfg.inbox.url;
    inboxBtn.textContent = cfg.inbox.label;
    inboxBtn.hidden = false;
  } else {
    inboxBtn.hidden = true;
  }
}

function spawnConfetti(anchor) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  const rect = anchor.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const palette = ['#2563EB', '#10B981', '#FACC15', '#EC4899', '#7C3AED', '#F97316'];

  const layer = document.createElement('div');
  layer.className = 'confetti-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);

  for (let i = 0; i < 24; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.35;
    const dist = 60 + Math.random() * 110;
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.backgroundColor = palette[i % palette.length];
    piece.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    piece.style.setProperty('--dy', `${Math.sin(angle) * dist - 40}px`);
    piece.style.setProperty('--rot', `${Math.round(Math.random() * 540 - 270)}deg`);
    layer.appendChild(piece);
  }
  setTimeout(() => layer.remove(), 950);
}

function setupRevealObserver() {
  const targets = document.querySelectorAll('.section-card, .type-card');
  if (
    typeof IntersectionObserver !== 'function' ||
    (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    for (const t of targets) t.classList.add('is-visible');
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
  );
  for (const t of targets) {
    t.classList.add('reveal');
    observer.observe(t);
  }
}

function setupCardBuilder() {
  const fromInput = document.getElementById('from-name');
  const toInput = document.getElementById('to-name');
  const canvas = document.getElementById('card-canvas');
  const shareBtn = document.getElementById('share-card-btn');
  const themeBtns = document.querySelectorAll('.theme-btn');

  let activeTheme = 'wave';
  const logo = new Image();
  let logoReady = false;
  const redraw = () => {
    const lines = cardLines(fromInput.value, toInput.value);
    drawCard(canvas, lines, logoReady ? logo : null, activeTheme);
  };
  logo.onload = () => {
    logoReady = true;
    redraw();
  };
  logo.src = './assets/logo.jpg';
  redraw();

  for (const btn of themeBtns) {
    btn.addEventListener('click', () => {
      activeTheme = btn.dataset.theme || 'wave';
      for (const b of themeBtns) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      redraw();
      canvas.classList.remove('is-pop');
      void canvas.offsetWidth;
      canvas.classList.add('is-pop');
    });
  }

  fromInput.addEventListener('input', redraw);
  toInput.addEventListener('input', redraw);

  shareBtn.addEventListener('click', () => {
    redraw();
    spawnConfetti(shareBtn);
    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], 'thiep-cam-ket.png', { type: 'image/png' });
      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            title: 'Thiệp cam kết LTV – Lá chắn AI',
            text: 'Tụi mình cùng nói không với ma túy!',
            files: [file]
          });
          return;
        } catch {
          // Người dùng hủy chia sẻ hoặc trình duyệt từ chối -> chuyển sang tải ảnh
        }
      }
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
  const [qa, types, cfg] = await Promise.all([
    fetch('./data/qa.json').then((r) => r.json()),
    fetch('./data/types.json').then((r) => r.json()),
    fetch('./data/config.json').then((r) => r.json())
  ]);

  const banner = document.getElementById('preview-banner');
  banner.hidden = !computePreview(qa, types, cfg);

  const form = document.getElementById('query-form');
  const input = document.getElementById('query-input');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    renderAssistant(input.value, qa);
  });

  for (const chip of document.querySelectorAll('.chip-btn')) {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.query || '';
      renderAssistant(input.value, qa);
    });
  }

  renderTypes(types);
  setupFilters();
  setupHotlineAndInbox(cfg);
  setupCardBuilder();
  setupRevealObserver();
}

init();
