export const FALLBACK_TEXT =
  'Mình chưa có thông tin về món này. Đừng thử. Hãy báo thầy cô/bố mẹ hoặc gọi đường dây nóng.';

// Chỉ lọc từ đệm thật sự; giữ lại các âm tiết dễ trùng từ khóa như "co" (cỏ), "la" (lá/lạ), "thu" (thử), "do" (đỏ/đồ).
const STOP_WORDS = new Set([
  'gi', 'khong', 'ko', 'k', 'sao', 'vay', 'the', 'a', 'nhi',
  'ban', 'em', 'minh', 'toi', 'anh', 'chi', 'cho', 'xin',
  'cai', 'mon', 'loai', 'nay', 'kia', 'lam', 'qua', 'bi',
  'duoc', 'biet', 'hoi', 've', 'cua', 'va', 'hay', 'hoac',
  'neu', 'thi', 'ma', 'de', 'nhe', 'nha', 'oi', 'luon', 'voi'
]);

/**
 * Chuẩn hóa chuỗi tiếng Việt: chữ thường, bỏ dấu (gồm đ -> d), bỏ dấu câu, gộp khoảng trắng.
 */
export function normalize(text) {
  if (typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Tách từ đã chuẩn hóa và loại từ đệm; giữ nguyên token gốc nếu lọc xong bị rỗng.
 */
export function tokenize(text) {
  const norm = normalize(text);
  if (!norm) return [];
  const rawTokens = norm.split(' ');
  const filtered = rawTokens.filter((t) => !STOP_WORDS.has(t));
  return filtered.length > 0 ? filtered : rawTokens;
}

function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 1) return 2;
  const prev = Array.from({ length: n + 1 }, (_, j) => j);
  const curr = new Array(n + 1);
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

function tokenMatches(kwTok, queryTokens) {
  for (const qTok of queryTokens) {
    if (kwTok === qTok) return true;
    if (kwTok.length >= 4 && qTok.length >= 4 && levenshtein(kwTok, qTok) <= 1) {
      return true;
    }
  }
  return false;
}

function scoreItem(normQuery, queryTokens, item) {
  const keywords = Array.isArray(item.keywords) ? item.keywords : [];
  let best = { score: 0, exactPhrase: false, kwLen: 0 };

  for (const kw of keywords) {
    const normKw = normalize(kw);
    if (!normKw) continue;
    let kwTokens = tokenize(kw);
    if (kwTokens.length === 0) kwTokens = normKw.split(' ');

    let matched = 0;
    for (const kwTok of kwTokens) {
      if (tokenMatches(kwTok, queryTokens)) matched += 1;
    }
    const score = matched / kwTokens.length;
    const exactPhrase = normQuery.includes(normKw);
    const kwLen = kwTokens.length;

    const isBetter =
      score > best.score ||
      (score === best.score && exactPhrase && !best.exactPhrase) ||
      (score === best.score && exactPhrase === best.exactPhrase && kwLen > best.kwLen);

    if (isBetter) {
      best = { score, exactPhrase, kwLen };
    }
  }
  return best;
}

/**
 * Tìm câu trả lời phù hợp nhất cho câu hỏi của người dùng (100% offline).
 */
export function findAnswer(query, qa) {
  const normQuery = normalize(query);
  if (!normQuery) {
    return { status: 'empty' };
  }
  const queryTokens = tokenize(query);
  const items = Array.isArray(qa) ? qa : [];

  const ranked = items
    .map((item, index) => ({
      item,
      index,
      ...scoreItem(normQuery, queryTokens, item)
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.exactPhrase !== a.exactPhrase) return b.exactPhrase ? 1 : -1;
      if (b.kwLen !== a.kwLen) return b.kwLen - a.kwLen;
      return a.index - b.index;
    });

  if (ranked.length === 0 || ranked[0].score < 0.45) {
    return { status: 'fallback', score: ranked[0]?.score ?? 0 };
  }

  const best = ranked[0];
  if (best.score >= 0.75) {
    return { status: 'match', item: best.item, score: best.score };
  }

  const suggestions = ranked
    .filter((entry) => entry.score >= 0.45)
    .slice(0, 3)
    .map((entry) => entry.item);

  return { status: 'suggest', suggestions, score: best.score };
}
