import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { normalize, tokenize, findAnswer, rankBm25, fuseRankings, FALLBACK_TEXT } from '../site/js/match.js';

const QA = [
  {
    id: 'keo-nguoi',
    keywords: ['keo nguoi', 'keo dang', 'keo vui'],
    question: 'Kẹo người hoặc kẹo đắng lạ là gì?',
    signs: 'Viên kẹo màu sắc sặc sỡ, không nhãn mác hoặc mùi hắc lạ.',
    action: 'Không ăn thử và báo ngay thầy cô hoặc bố mẹ.',
    typeId: 'keo-deo',
    reviewed: false
  },
  {
    id: 'nuoc-vui-ve',
    keywords: ['nuoc vui', 'nuoc bien', 'nuoc dau', 'nuoc xoai'],
    question: 'Nước vui, nước xoài pha chất lạ nguy hiểm thế nào?',
    signs: 'Gói bột hoặc chai nước đóng gói bắt mắt nhưng không rõ nguồn gốc.',
    action: 'Từ chối ngay và cảnh báo bạn bè xung quanh.',
    typeId: 'nuoc-vui',
    reviewed: false
  },
  {
    id: 'keo-gau',
    keywords: ['keo gau', 'keo deo thc'],
    question: 'Kẹo gấu, kẹo dẻo không nhãn mác có nguy cơ gì?',
    signs: 'Kẹo dẻo hình gấu dễ gây nhầm với đồ ăn vặt thông thường.',
    action: 'Tuyệt đối không nếm thử dù chỉ một viên.',
    typeId: 'keo-deo',
    reviewed: false
  },
  {
    id: 'banh-ngot',
    keywords: ['banh luoi', 'banh can sa', 'banh ngot la'],
    question: 'Bánh lười hoặc bánh ngọt trộn cần sa nhận biết ra sao?',
    signs: 'Bánh quy hoặc bánh bông lan có mùi hăng lạ, bao bì ghi chữ nước ngoài mập mờ.',
    action: 'Không nhận từ người lạ và báo người lớn kiểm tra.',
    typeId: 'banh-luoi',
    reviewed: false
  }
];

const REAL_QA = JSON.parse(fs.readFileSync(new URL('../site/data/qa.json', import.meta.url), 'utf8'));
const PARAPHRASES = JSON.parse(fs.readFileSync(new URL('./fixtures/queries.json', import.meta.url), 'utf8'));

test('normalize bỏ dấu và đ', () => {
  assert.equal(normalize('  Kẹo  Đắng! '), 'keo dang');
});

test('rỗng → empty', () => {
  assert.equal(findAnswer('   ', QA).status, 'empty');
});

test('không dấu vẫn khớp', () => {
  const res = findAnswer('keo nguoi', QA);
  assert.equal(res.status, 'match');
  assert.equal(res.item.id, 'keo-nguoi');
});

test('sai 1 ký tự vẫn khớp', () => {
  const res = findAnswer('nuoc vui ve', QA);
  assert.equal(res.status, 'match');
  assert.equal(res.item.id, 'nuoc-vui-ve');
});

test('vô nghĩa → fallback với đúng FALLBACK_TEXT', () => {
  const res = findAnswer('máy giặt', QA);
  assert.equal(res.status, 'fallback');
  assert.equal(
    FALLBACK_TEXT,
    'Mình chưa có thông tin về món này. Đừng thử. Hãy báo thầy cô/bố mẹ hoặc gọi đường dây nóng.'
  );
});

test('tokenize lọc stop-words nhưng giữ nguyên khi toàn stop-words', () => {
  assert.deepEqual(tokenize('bạn em cho cái kẹo gấu'), ['keo', 'gau']);
  assert.deepEqual(tokenize('cái gì vậy'), ['cai', 'gi', 'vay']);
});

// Dữ liệu thật: site/data/qa.json. Gõ "sirô" (dạng ngụy trang nêu trong signs của nuoc-vui-1)
// trước đây rơi vào fallback dù câu trả lời nước vui có nhắc sirô.
test('dữ liệu thật: "sirô"/"siro" khớp câu nước vui, không rơi vào fallback', async () => {
  const fs = await import('node:fs');
  const realQA = JSON.parse(fs.readFileSync(new URL('../site/data/qa.json', import.meta.url), 'utf8'));
  for (const q of ['sirô', 'siro', 'nước sirô lạ']) {
    const res = findAnswer(q, realQA);
    assert.equal(res.status, 'match', `"${q}" => ${res.status}`);
    assert.equal(res.item.id, 'nuoc-vui-1', `"${q}" => ${res.item?.id}`);
  }
});

test('dữ liệu thật: thêm "siro" không làm lệch các truy vấn khác', async () => {
  const fs = await import('node:fs');
  const realQA = JSON.parse(fs.readFileSync(new URL('../site/data/qa.json', import.meta.url), 'utf8'));
  assert.equal(findAnswer('trà sữa', realQA).item?.id === 'nuoc-vui-1', false);
  assert.equal(findAnswer('thuốc lá điện tử', realQA).item?.id === 'nuoc-vui-1', false);
  const tim = findAnswer('kẹo lạ màu tím', realQA);
  assert.ok(tim.status !== 'fallback' && (tim.item ?? tim.suggestions[0]).id.startsWith('keo-deo'));
});

test('dữ liệu thật: câu dài tự nhiên vẫn khớp', () => {
  const res = findAnswer('bạn em cho cái kẹo gấu lạ lắm có sao không', REAL_QA);
  assert.equal(res.status, 'match');
  assert.equal(res.item.id, 'keo-deo-1');
});

test('dữ liệu thật: hai mục sát điểm nhau → suggest, tối đa 3 gợi ý', () => {
  const res = findAnswer('kẹo dẻo có ma túy vị có khác không', REAL_QA);
  assert.equal(res.status, 'suggest');
  assert.ok(res.suggestions.length >= 1 && res.suggestions.length <= 3);
  assert.equal(res.suggestions[0].id, 'keo-deo-2');
});

const SELF_MATCH_MIN = 95;
const PARAPHRASE_TOP1_MIN = 40;
const PARAPHRASE_MATCH_MIN = 36;

test('dữ liệu thật: gõ nguyên câu hỏi của mục nào ra đúng mục đó (≥ 95/98)', () => {
  const misses = REAL_QA.filter((it) => {
    const res = findAnswer(it.question, REAL_QA);
    return !(res.status === 'match' && res.item.id === it.id);
  });
  assert.ok(REAL_QA.length - misses.length >= SELF_MATCH_MIN, `sai: ${misses.map((m) => m.id).join(', ')}`);
});

test('dữ liệu thật: câu diễn đạt lại xếp đúng hạng 1 và đủ số match', () => {
  let top1 = 0;
  let matched = 0;
  for (const { q, expectId } of PARAPHRASES) {
    if (rankBm25(q, REAL_QA)[0]?.item.id === expectId) top1 += 1;
    const res = findAnswer(q, REAL_QA);
    if (res.status === 'match' && res.item.id === expectId) matched += 1;
  }
  assert.ok(top1 >= PARAPHRASE_TOP1_MIN, `top1 ${top1}/${PARAPHRASES.length}`);
  assert.ok(matched >= PARAPHRASE_MATCH_MIN, `match ${matched}/${PARAPHRASES.length}`);
});

test('dữ liệu thật: từ không liên quan → fallback', () => {
  assert.equal(findAnswer('máy giặt', REAL_QA).status, 'fallback');
});

test('rankBm25 trả mảng rỗng với truy vấn rỗng', () => {
  assert.deepEqual(rankBm25('   ', REAL_QA), []);
});

test('fuseRankings: không có vector → giống findAnswer', () => {
  assert.deepEqual(fuseRankings('nước vui', REAL_QA, []), findAnswer('nước vui', REAL_QA));
});

test('fuseRankings: vector đồng ý thì giữ match', () => {
  const res = fuseRankings('nước vui', REAL_QA, [{ id: 'nuoc-vui-1', score: 0.8 }]);
  assert.equal(res.status, 'match');
  assert.equal(res.item.id, 'nuoc-vui-1');
});

test('fuseRankings: suggest được vector mạnh nâng lên match', () => {
  const q = 'kẹo dẻo có ma túy vị có khác không';
  assert.equal(findAnswer(q, REAL_QA).status, 'suggest');
  const res = fuseRankings(q, REAL_QA, [
    { id: 'keo-deo-2', score: 0.82 },
    { id: 'keo-deo-1', score: 0.7 }
  ]);
  assert.equal(res.status, 'match');
  assert.equal(res.item.id, 'keo-deo-2');
});

test('fuseRankings: fallback thành suggest khi vector đủ mạnh', () => {
  const res = fuseRankings('máy giặt', REAL_QA, [
    { id: 'tinh-huong-kiem-tra-1', score: 0.65 },
    { id: 'pdf-th-9', score: 0.4 }
  ]);
  assert.equal(res.status, 'suggest');
  assert.deepEqual(res.suggestions.map((s) => s.id), ['tinh-huong-kiem-tra-1']);
});

test('fuseRankings: vector yếu thì giữ fallback', () => {
  assert.equal(fuseRankings('máy giặt', REAL_QA, [{ id: 'pdf-th-9', score: 0.4 }]).status, 'fallback');
});

test('fuseRankings: id lạ bị bỏ qua', () => {
  const res = fuseRankings('nước vui', REAL_QA, [{ id: 'khong-ton-tai', score: 0.9 }]);
  assert.equal(res.item.id, 'nuoc-vui-1');
});

// Kết quả /api/search thật (bge-m3) đo ngày 2026-12-03. Vector yếu hơn BM25 nhiều,
// nên trộn vào không được làm giảm số câu BM25 đã trả lời đúng.
const VECTOR_SNAPSHOT = JSON.parse(fs.readFileSync(new URL('./fixtures/vector-snapshot.json', import.meta.url), 'utf8'));

test('snapshot vector thật: hybrid không bao giờ thua BM25 và không match câu không liên quan', () => {
  let bm25Hits = 0;
  let hybridHits = 0;
  for (const { q, expectId, vectors } of VECTOR_SNAPSHOT) {
    const bm25 = findAnswer(q, REAL_QA);
    const hybrid = fuseRankings(q, REAL_QA, vectors);
    if (!expectId) {
      assert.notEqual(hybrid.status, 'match', `không liên quan mà match: ${q}`);
      continue;
    }
    if (bm25.status === 'match' && bm25.item.id === expectId) bm25Hits += 1;
    if (hybrid.status === 'match' && hybrid.item.id === expectId) hybridHits += 1;
    if (bm25.status === 'match') assert.deepEqual(hybrid, bm25, `BM25 match bị đổi: ${q}`);
  }
  assert.ok(hybridHits >= bm25Hits, `hybrid ${hybridHits} < BM25 ${bm25Hits}`);
});

test('fuseRankings: vector chênh ít thì giữ nguyên suggest', () => {
  const q = 'kẹo dẻo có ma túy vị có khác không';
  const res = fuseRankings(q, REAL_QA, [
    { id: 'keo-deo-2', score: 0.51 },
    { id: 'keo-deo-1', score: 0.5 }
  ]);
  assert.deepEqual(res, findAnswer(q, REAL_QA));
});

test('fuseRankings: BM25 fallback nhưng vector chắc chủ đề (top ≥ 0,55) → gợi ý từ vector', () => {
  const q = 'bạn rủ mình uống nước có mùi lạ';
  assert.equal(findAnswer(q, REAL_QA).status, 'fallback');
  const res = fuseRankings(q, REAL_QA, [
    { id: 'nuoc-vui-2', score: 0.6193 },
    { id: 'pdf-th-3', score: 0.6097 },
    { id: 'nuoc-xoai-2', score: 0.6095 },
    { id: 'tinh-huong-ban-co-dau-hieu-1', score: 0.5962 },
    { id: 'pdf-th-15', score: 0.5864 }
  ]);
  assert.equal(res.status, 'suggest');
  assert.deepEqual(res.suggestions.map((s) => s.id), ['nuoc-vui-2', 'pdf-th-3', 'nuoc-xoai-2']);
});

test('snapshot vector thật: câu ngoài chủ đề vẫn fallback', () => {
  for (const q of ['máy giặt', 'thời tiết hôm nay', 'điểm thi đại học', 'công thức nấu phở']) {
    const row = VECTOR_SNAPSHOT.find((r) => r.q === q);
    assert.equal(fuseRankings(q, REAL_QA, row.vectors).status, 'fallback', q);
  }
});
