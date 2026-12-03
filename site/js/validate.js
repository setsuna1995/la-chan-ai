const VALID_GROUPS = new Set([
  'tu-nhien',
  'ban-tong-hop',
  'tong-hop',
  'nup-bong'
]);

export const BANNED_SAFETY_PHRASES = [
  'an toàn',
  'không chứa ma túy',
  'yên tâm sử dụng'
];

const EXPECTED_SCHOOL_NAMES = new Set([
  'Trường THPT Lương Thế Vinh',
  'Trường Trung học phổ thông Lương Thế Vinh'
]);

function checkForbiddenText(text, contextLabel, errors) {
  const lower = String(text || '').toLowerCase();
  for (const phrase of BANNED_SAFETY_PHRASES) {
    if (lower.includes(phrase)) {
      errors.push(`${contextLabel}: chứa cụm từ cấm "${phrase}"`);
    }
  }
  if (lower.includes('bộ công an')) {
    errors.push(`${contextLabel}: chứa cụm "Bộ Công an" trong mô tả nội dung`);
  }
}

export function computePreview(qa, types, cfg) {
  const hasDraftType = Array.isArray(types) && types.some((t) => Boolean(t.draft));
  const hasUnreviewedQA = Array.isArray(qa) && qa.some((q) => !q.reviewed);
  const hotlineUnverified = !cfg?.hotline?.verified;
  const inboxUnverified = !cfg?.inbox?.verified;
  return hasDraftType || hasUnreviewedQA || hotlineUnverified || inboxUnverified;
}

export function validateTypes(types) {
  const errors = [];
  if (!Array.isArray(types)) {
    return ['types.json phải là một mảng'];
  }
  if (types.length !== 17) {
    errors.push(`types.json phải có đúng 17 mục (hiện có ${types.length})`);
  }

  const seenIds = new Set();
  for (const [idx, item] of types.entries()) {
    const label = `types[${idx}] (${item?.id || 'no-id'})`;
    if (!item?.id || typeof item.id !== 'string') {
      errors.push(`${label}: thiếu id`);
    } else if (seenIds.has(item.id)) {
      errors.push(`${label}: trùng id "${item.id}"`);
    } else {
      seenIds.add(item.id);
    }

    if (!VALID_GROUPS.has(item?.group)) {
      errors.push(`${label}: group "${item?.group}" không hợp lệ`);
    }

    for (const field of ['name', 'disguise', 'signs', 'harm', 'refName']) {
      if (!item?.[field] || typeof item[field] !== 'string' || !item[field].trim()) {
        errors.push(`${label}: thiếu trường ${field}`);
      } else {
        checkForbiddenText(item[field], `${label}.${field}`, errors);
      }
    }

    if (typeof item?.refUrl !== 'string' || !item.refUrl.startsWith('https://')) {
      errors.push(`${label}: refUrl phải bắt đầu bằng https://`);
    }

    if (item?.image !== null && item?.image !== undefined) {
      if (!item?.source || typeof item.source !== 'string' || !item.source.trim()) {
        errors.push(`${label}: có image thì bắt buộc phải ghi rõ source`);
      }
    }

    if (typeof item?.draft !== 'boolean') {
      errors.push(`${label}: draft phải là boolean`);
    }
  }
  return errors;
}

export function validateQA(qa, types = []) {
  const errors = [];
  if (!Array.isArray(qa) || qa.length === 0) {
    return ['qa.json phải là một mảng không rỗng'];
  }

  const typeIds = new Set((Array.isArray(types) ? types : []).map((t) => t.id));
  const seenIds = new Set();

  for (const [idx, item] of qa.entries()) {
    const label = `qa[${idx}] (${item?.id || 'no-id'})`;
    if (!item?.id || typeof item.id !== 'string') {
      errors.push(`${label}: thiếu id`);
    } else if (seenIds.has(item.id)) {
      errors.push(`${label}: trùng id "${item.id}"`);
    } else {
      seenIds.add(item.id);
    }

    if (!Array.isArray(item?.keywords) || item.keywords.length === 0) {
      errors.push(`${label}: thiếu keywords`);
    }

    for (const field of ['question', 'signs', 'action']) {
      if (!item?.[field] || typeof item[field] !== 'string' || !item[field].trim()) {
        errors.push(`${label}: thiếu trường ${field}`);
      } else {
        checkForbiddenText(item[field], `${label}.${field}`, errors);
      }
    }

    if (item?.typeId !== undefined && item.typeId !== null && !typeIds.has(item.typeId)) {
      errors.push(`${label}: typeId "${item.typeId}" không tồn tại trong types.json`);
    }

    if (typeof item?.reviewed !== 'boolean') {
      errors.push(`${label}: reviewed phải là boolean`);
    }
  }
  return errors;
}

export function validateConfig(cfg) {
  const errors = [];
  if (!cfg || typeof cfg !== 'object') {
    return ['config.json phải là object'];
  }
  if (!EXPECTED_SCHOOL_NAMES.has(cfg.schoolName)) {
    errors.push('schoolName phải là "Trường THPT Lương Thế Vinh"');
  }
  if (typeof cfg.siteUrl !== 'string' || !cfg.siteUrl.startsWith('https://')) {
    errors.push('siteUrl phải bắt đầu bằng https://');
  }
  if (!cfg.hotline || typeof cfg.hotline.verified !== 'boolean' || !cfg.hotline.label) {
    errors.push('hotline thiếu label hoặc verified');
  } else if (cfg.hotline.verified && !String(cfg.hotline.number || '').trim()) {
    errors.push('hotline đã verified nhưng thiếu number');
  }
  if (!cfg.inbox || typeof cfg.inbox.verified !== 'boolean' || !cfg.inbox.label) {
    errors.push('inbox thiếu label hoặc verified');
  } else if (
    cfg.inbox.verified &&
    !String(cfg.inbox.url || '').startsWith('https://') &&
    !String(cfg.inbox.url || '').startsWith('mailto:')
  ) {
    errors.push('inbox đã verified nhưng url không hợp lệ');
  }
  return errors;
}
