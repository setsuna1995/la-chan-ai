function dot(a, b) {
  let s = 0;
  for (let i = 0; i < a.length; i++) s += a[i] * b[i];
  return s;
}

/**
 * Cosine giữa vector truy vấn và từng vector mục, trả về k mục cao nhất dạng {id, score}.
 */
export function cosineTopK(queryVec, docs, k) {
  const qNorm = Math.sqrt(dot(queryVec, queryVec)) || 1;
  return docs
    .map(({ id, vec }) => ({ id, score: dot(queryVec, vec) / (qNorm * (Math.sqrt(dot(vec, vec)) || 1)) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}
