import { scoreTraits } from './traits.js';

const EMPTY_TEXT = 'Tích những gì bạn nhìn thấy để xem món đồ giống loại nào.';
const NO_MATCH_TEXT = 'Chưa khớp loại nào trong danh sách.';
const WARNING_TEXT =
  'Không khớp loại nào không có nghĩa là món đồ vô hại. Đừng thử và hãy báo thầy cô, bố mẹ hoặc gọi đường dây nóng.';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function buildGroup(group) {
  const fieldset = el('fieldset', 'trait-group');
  fieldset.appendChild(el('legend', null, group.label));
  for (const trait of group.traits) {
    const label = el('label', 'trait-option');
    const box = el('input');
    box.type = 'checkbox';
    box.value = trait.id;
    label.appendChild(box);
    label.appendChild(el('span', null, trait.label));
    fieldset.appendChild(label);
  }
  return fieldset;
}

function renderResults(container, results, labels, onShowType) {
  container.replaceChildren();
  for (const { typeId, matched, total } of results) {
    const card = el('div', 'trait-result');
    const head = el('div', 'trait-result-head');
    head.appendChild(el('strong', null, labels.types.get(typeId) || typeId));
    head.appendChild(el('span', 'trait-result-score', `Khớp ${matched.length}/${total} đặc điểm`));
    card.appendChild(head);
    card.appendChild(el('p', 'trait-result-matched', matched.map((id) => labels.traits.get(id)).join(' · ')));
    const btn = el('button', 'btn btn-secondary trait-result-btn', 'Xem thẻ cảnh báo');
    btn.type = 'button';
    btn.addEventListener('click', () => onShowType(typeId));
    card.appendChild(btn);
    container.appendChild(card);
  }
}

/**
 * Dựng công cụ tích đặc điểm trong #trait-checker; giữ ẩn khi traits.json chưa được duyệt.
 */
export function setupTraitChecker({ traits, types, onShowType }) {
  const root = document.getElementById('trait-checker');
  if (!root || traits?.reviewed !== true) return;

  const labels = {
    types: new Map(types.map((t) => [t.id, t.name])),
    traits: new Map(traits.groups.flatMap((g) => g.traits.map((t) => [t.id, t.label])))
  };
  const form = el('form', 'trait-form');
  for (const group of traits.groups) form.appendChild(buildGroup(group));

  const status = el('div', 'trait-status');
  status.setAttribute('aria-live', 'polite');
  const message = el('p', 'trait-message', EMPTY_TEXT);
  const results = el('div', 'trait-results');
  status.append(message, results, el('p', 'trait-warning', WARNING_TEXT));

  const resetBtn = el('button', 'btn btn-ghost trait-reset', 'Bỏ chọn tất cả');
  resetBtn.type = 'reset';
  form.appendChild(resetBtn);

  const update = () => {
    const selected = new Set([...form.querySelectorAll('input:checked')].map((box) => box.value));
    const scored = scoreTraits(selected, traits.typeTraits);
    message.textContent = selected.size === 0 ? EMPTY_TEXT : scored.length === 0 ? NO_MATCH_TEXT : '';
    message.hidden = !message.textContent;
    renderResults(results, scored, labels, onShowType);
  };
  form.addEventListener('change', update);
  form.addEventListener('reset', () => setTimeout(update));

  root.querySelector('.trait-body').append(form, status);
  root.hidden = false;
}
