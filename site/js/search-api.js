// Khởi động lạnh của Worker (embed lại các mục) đo được tới khoảng 5s; kết quả BM25 đã hiện trước nên chờ lâu không chặn người dùng.
const VECTOR_TIMEOUT_MS = 5000;
const OPENER_TIMEOUT_MS = 3000;
const PICK_TIMEOUT_MS = 4000;

export function hasServer() {
  return window.location.protocol === 'http:' || window.location.protocol === 'https:';
}

async function postJson(path, body, timeoutMs) {
  if (!hasServer()) return null;
  try {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs)
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

/**
 * Kết quả vector từ Worker; mảng rỗng khi không có mạng, timeout hoặc server lỗi.
 */
export async function fetchVectorResults(query) {
  const data = await postJson('/api/search', { q: query }, VECTOR_TIMEOUT_MS);
  return Array.isArray(data?.results) ? data.results : [];
}

/**
 * Danh sách id mục hỏi đáp do AI chọn và xếp thứ tự trong số ứng viên; null khi không có kết quả dùng được.
 */
export async function fetchPick(query, ids) {
  const data = await postJson('/api/pick', { q: query, ids }, PICK_TIMEOUT_MS);
  return Array.isArray(data?.ids) ? data.ids : null;
}

/**
 * Câu mở đầu do LLM viết (đã lọc ở Worker); null khi không có.
 */
export async function fetchOpener(query, id) {
  const data = await postJson('/api/opener', { q: query, id }, OPENER_TIMEOUT_MS);
  return typeof data?.opener === 'string' ? data.opener : null;
}
