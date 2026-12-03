const MAX_PICKED = 3;

/**
 * Đọc danh sách id AI chọn từ phản hồi dạng {"ids": [...]}; chỉ giữ id có trong danh sách ứng viên.
 * Trả về null khi phản hồi không đúng định dạng, để client giữ nguyên gợi ý của BM25.
 */
export function parsePickedIds(text, allowedIds) {
  if (typeof text !== 'string') return null;
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;
  let ids;
  try {
    ids = JSON.parse(match[0]).ids;
  } catch {
    return null;
  }
  if (!Array.isArray(ids) || ids.some((id) => typeof id !== 'string')) return null;
  const allowed = new Set(allowedIds);
  return [...new Set(ids)].filter((id) => allowed.has(id)).slice(0, MAX_PICKED);
}
