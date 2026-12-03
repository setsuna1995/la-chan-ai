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

// Tiếng lóng → cụm có trong dữ liệu. Chỉ thêm khi có truy vấn thật bị trượt.
const SYNONYMS = {
  'nuoc suong': 'nuoc vui',
  'nuoc khoai': 'nuoc vui',
  'ke': 'ketamine',
  'da': 'ma tuy da',
  'thuoc lac': 'mdma',
  'can sa': 'thc',
  'vape': 'thuoc la dien tu',
  'pod': 'thuoc la dien tu'
};

const FIELD_BOOSTS = { keywords: 3, question: 2, signs: 1, action: 1 };
const BM25_K1 = 1.2;
const BM25_B = 0.75;
const FUZZY_MIN_LEN = 4;
const MATCH_MIN_REL = 0.35;
const MATCH_MIN_MARGIN = 1.25;
const MATCH_DOMINANT_REL = 1.0;
const MATCH_MIN_COVERAGE = 0.75;
const SUGGEST_MIN_REL = 0.15;
const SUGGEST_MIN_COVERAGE = 0.6;
const MAX_SUGGESTIONS = 3;

/**
 * Chuẩn hóa chuỗi tiếng Việt: chữ thường, bỏ dấu (gồm đ -> d), bỏ dấu câu, gộp khoảng trắng.
 */
export function normalize(text) {
  if (typeof text !== 'string') return '';
  return text
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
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

function bigrams(syllables) {
  const out = [];
  for (let i = 0; i + 1 < syllables.length; i++) out.push(`${syllables[i]}_${syllables[i + 1]}`);
  return out;
}

function analyze(text) {
  const syllables = normalize(text).split(' ').filter(Boolean);
  return [...syllables, ...bigrams(syllables)];
}

function levenshteinAtMostOne(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

const indexCache = new WeakMap();

function buildIndex(qa) {
  const fields = {};
  for (const field of Object.keys(FIELD_BOOSTS)) {
    const docs = qa.map((item) => {
      const value = field === 'keywords' ? (item.keywords || []).join(' . ') : item[field];
      const terms = analyze(typeof value === 'string' ? value : '');
      const tf = new Map();
      for (const t of terms) tf.set(t, (tf.get(t) || 0) + 1);
      return { tf, len: terms.length };
    });
    const df = new Map();
    for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) || 0) + 1);
    const avgLen = docs.reduce((s, d) => s + d.len, 0) / Math.max(docs.length, 1) || 1;
    fields[field] = { docs, df, avgLen };
  }
  const vocab = new Set();
  for (const f of Object.values(fields)) for (const t of f.df.keys()) if (!t.includes('_')) vocab.add(t);
  return { fields, vocab, n: qa.length };
}

function getIndex(qa) {
  let index = indexCache.get(qa);
  if (!index) {
    index = buildIndex(qa);
    indexCache.set(qa, index);
  }
  return index;
}

function idf(n, df) {
  return Math.log(1 + (n - df + 0.5) / (df + 0.5));
}

function expandSynonyms(norm) {
  let out = ` ${norm} `;
  for (const [from, to] of Object.entries(SYNONYMS)) {
    if (out.includes(` ${from} `)) out += `${to} `;
  }
  return out.trim();
}

function correctTypo(token, vocab) {
  if (vocab.has(token) || token.length < FUZZY_MIN_LEN) return token;
  for (const v of vocab) {
    if (v.length >= FUZZY_MIN_LEN && levenshteinAtMostOne(token, v)) return v;
  }
  return token;
}

function queryTerms(query, index) {
  const syllables = expandSynonyms(normalize(query))
    .split(' ')
    .filter(Boolean)
    .map((t) => correctTypo(t, index.vocab));
  const unigrams = syllables.filter((t) => !STOP_WORDS.has(t));
  const words = [...new Set(unigrams.length > 0 ? unigrams : syllables)];
  return { words, terms: [...new Set([...words, ...bigrams(syllables)])] };
}

function coverage(words, index, docIndex) {
  const hits = words.filter((w) =>
    Object.values(index.fields).some((f) => f.docs[docIndex].tf.has(w))
  );
  return hits.length / words.length;
}

function scoreDoc(terms, index, docIndex) {
  let score = 0;
  for (const [field, boost] of Object.entries(FIELD_BOOSTS)) {
    const { docs, df, avgLen } = index.fields[field];
    const doc = docs[docIndex];
    for (const t of terms) {
      const tf = doc.tf.get(t);
      if (!tf) continue;
      const norm = tf + BM25_K1 * (1 - BM25_B + (BM25_B * doc.len) / avgLen);
      score += boost * idf(index.n, df.get(t)) * ((tf * (BM25_K1 + 1)) / norm);
    }
  }
  return score;
}

function maxPossibleScore(terms, index) {
  const { df } = index.fields.keywords;
  return terms.reduce((s, t) => s + FIELD_BOOSTS.keywords * idf(index.n, df.get(t) || 0), 0);
}

/**
 * Xếp hạng toàn bộ mục theo BM25 đa trường. rel = score / điểm tối đa lý thuyết của truy vấn.
 */
export function rankBm25(query, qa) {
  const items = Array.isArray(qa) ? qa : [];
  if (!normalize(query) || items.length === 0) return [];
  const index = getIndex(items);
  const { words, terms } = queryTerms(query, index);
  const max = maxPossibleScore(terms, index) || 1;
  return items
    .map((item, i) => {
      const score = scoreDoc(terms, index, i);
      return { item, score, rel: score / max, coverage: score > 0 ? coverage(words, index, i) : 0 };
    })
    .filter((e) => e.score > 0)
    .sort((a, b) => b.score - a.score);
}

function decide(ranked) {
  const [top, second] = ranked;
  if (!top || top.rel < SUGGEST_MIN_REL || top.coverage < SUGGEST_MIN_COVERAGE) {
    return { status: 'fallback', score: top?.rel ?? 0 };
  }
  const clearWinner =
    !second || top.score >= second.score * MATCH_MIN_MARGIN || top.rel >= MATCH_DOMINANT_REL;
  if (top.rel >= MATCH_MIN_REL && top.coverage >= MATCH_MIN_COVERAGE && clearWinner) {
    return { status: 'match', item: top.item, score: top.rel };
  }
  const suggestions = ranked
    .filter((e) => e.rel >= SUGGEST_MIN_REL)
    .slice(0, MAX_SUGGESTIONS)
    .map((e) => e.item);
  return { status: 'suggest', suggestions, score: top.rel };
}

/**
 * Tìm câu trả lời phù hợp nhất cho câu hỏi của người dùng (100% offline).
 */
export function findAnswer(query, qa) {
  if (!normalize(query)) return { status: 'empty' };
  return decide(rankBm25(query, qa));
}

// Đo trên /api/search thật: khi cosine hạng 1 hơn hạng 2 từ 0,08 trở lên thì vector luôn đúng,
// dưới mức đó vector sai khoảng một nửa và không tách được câu không liên quan.
const VECTOR_CONFIDENT_GAP = 0.08;
// Câu ngoài chủ đề có cosine hạng 1 tối đa khoảng 0,49; từ 0,55 trở lên thì câu hỏi chắc chắn thuộc chủ đề,
// đủ để gợi ý (không đủ để tự trả lời, vì vector chọn sai mục vẫn có thể đạt tới khoảng 0,59).
const VECTOR_SUGGEST_FLOOR = 0.55;

function suggestOnTopic(base, vectorResults, byId) {
  const suggestions = vectorResults
    .filter((r) => r.score >= VECTOR_SUGGEST_FLOOR)
    .map((r) => byId.get(r.id))
    .filter(Boolean)
    .slice(0, MAX_SUGGESTIONS);
  return suggestions.length > 0 ? { status: 'suggest', suggestions, score: base.score } : base;
}

function confidentVectorItem(vectorResults, byId) {
  const [first, second] = vectorResults;
  if (!first || !second || first.score - second.score < VECTOR_CONFIDENT_GAP) return null;
  return byId.get(first.id) || null;
}

/**
 * Dùng kết quả vector ({id, score} từ /api/search) để nâng kết quả BM25 khi vector đủ chắc chắn.
 * BM25 đã match thì giữ nguyên. Trả về cùng dạng với findAnswer.
 */
export function fuseRankings(query, qa, vectorResults) {
  const base = findAnswer(query, qa);
  const vectors = Array.isArray(vectorResults) ? vectorResults : [];
  if (base.status === 'empty' || base.status === 'match') return base;

  const byId = new Map(qa.map((item) => [item.id, item]));
  const top = confidentVectorItem(vectors, byId);
  if (!top) return base.status === 'fallback' ? suggestOnTopic(base, vectors, byId) : base;

  if (base.status === 'suggest') {
    if (base.suggestions.includes(top)) return { status: 'match', item: top, score: base.score };
    const rest = base.suggestions.filter((item) => item !== top);
    return { status: 'suggest', suggestions: [top, ...rest].slice(0, MAX_SUGGESTIONS), score: base.score };
  }
  return { status: 'suggest', suggestions: [top], score: base.score };
}
