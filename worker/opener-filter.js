import { normalize } from '../site/js/match.js';
import { BANNED_SAFETY_PHRASES } from '../site/js/validate.js';

const MAX_OPENER_LENGTH = 140;
const BANNED_NORMALIZED = BANNED_SAFETY_PHRASES.map(normalize);

/**
 * Câu mở đầu do LLM viết chỉ được hiện khi qua hết các điều kiện an toàn.
 */
export function isSafeOpener(text) {
  if (typeof text !== 'string') return false;
  const trimmed = text.trim();
  if (!trimmed || trimmed.length > MAX_OPENER_LENGTH) return false;
  if (/[0-9]/.test(trimmed)) return false;
  if (/http|www|@/i.test(trimmed)) return false;
  const terminators = trimmed.match(/[.?!…]/g) || [];
  if (terminators.length > 1) return false;
  if (terminators.length === 1 && !/[.?!…]$/.test(trimmed)) return false;
  const norm = ` ${normalize(trimmed)} `;
  return !BANNED_NORMALIZED.some((phrase) => norm.includes(` ${phrase} `));
}
