import fs from 'node:fs';
import { findAnswer, fuseRankings } from '../site/js/match.js';

const baseUrl = process.argv[2] || 'http://localhost:8787';
const qa = JSON.parse(fs.readFileSync(new URL('../site/data/qa.json', import.meta.url), 'utf8'));
const queries = JSON.parse(fs.readFileSync(new URL('../tests/fixtures/queries.json', import.meta.url), 'utf8'));

async function vectorResults(q) {
  const res = await fetch(`${baseUrl}/api/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ q })
  });
  return res.ok ? (await res.json()).results : [];
}

const isHit = (res, expectId) => res.status === 'match' && res.item.id === expectId;
let bm25Hits = 0;
let hybridHits = 0;
for (const { q, expectId } of queries) {
  const vectors = await vectorResults(q);
  const bm25 = findAnswer(q, qa);
  const hybrid = fuseRankings(q, qa, vectors);
  if (isHit(bm25, expectId)) bm25Hits += 1;
  if (isHit(hybrid, expectId)) hybridHits += 1;
  const top = vectors[0] ? `${vectors[0].id}@${vectors[0].score.toFixed(2)}` : '-';
  console.log(`${isHit(bm25, expectId) ? '✓' : '·'}${isHit(hybrid, expectId) ? '✓' : '·'} ${q} [${expectId}] vec=${top}`);
}
console.log(`BM25 ${bm25Hits}/${queries.length}  hybrid ${hybridHits}/${queries.length}`);
for (const q of ['máy giặt', 'thời tiết hôm nay', 'điểm thi đại học']) {
  const res = fuseRankings(q, qa, await vectorResults(q));
  console.log(`không liên quan: "${q}" → ${res.status}`);
}
