import test from 'node:test';
import assert from 'node:assert/strict';
import { cosineTopK } from '../worker/vector.js';
import { isSafeOpener } from '../worker/opener-filter.js';

test('cosineTopK xếp theo độ tương đồng và cắt k', () => {
  const res = cosineTopK([1, 0], [
    { id: 'a', vec: [0, 1] },
    { id: 'b', vec: [2, 0] },
    { id: 'c', vec: [1, 1] }
  ], 2);
  assert.deepEqual(res.map((r) => r.id), ['b', 'c']);
  assert.ok(Math.abs(res[0].score - 1) < 1e-9);
});

test('isSafeOpener chấp nhận một câu đồng cảm ngắn', () => {
  assert.ok(isSafeOpener('Bạn đang lo vì bạn mình uống nhầm nước lạ à?'));
  assert.ok(isSafeOpener('Mình hiểu bạn đang lo lắng'));
});

test('isSafeOpener chặn số, link, cụm cấm, nhiều câu, quá dài, rỗng', () => {
  const unsafe = [
    'Gọi ngay 0769040404 nhé.',
    'Kẹo này an toàn mà.',
    'Keo nay an toan ma',
    'Mình nói rằng nó không chứa ma túy đâu',
    'Xem tại http://x.vn',
    'Liên hệ abc@x.vn',
    'Câu một. Câu hai.',
    'Câu một. tiếp tục',
    'x'.repeat(141),
    '',
    '   ',
    null
  ];
  for (const text of unsafe) {
    assert.equal(isSafeOpener(text), false, String(text));
  }
});

import { parsePickedIds } from '../worker/pick.js';

test('parsePickedIds giữ thứ tự, chỉ nhận id ứng viên, tối đa 3, bỏ trùng', () => {
  const allowed = ['a', 'b', 'c', 'd'];
  assert.deepEqual(parsePickedIds('{"ids":["c","a"]}', allowed), ['c', 'a']);
  assert.deepEqual(parsePickedIds('Kết quả: {"ids": ["b","x","b","d","a","c"]} xong', allowed), ['b', 'd', 'a']);
  assert.deepEqual(parsePickedIds('{"ids":[]}', allowed), []);
});

test('parsePickedIds trả null khi phản hồi không dùng được', () => {
  for (const text of ['', 'không có json', '{"ids":"a"}', '{"ids":[1,2]}', '{bad json', null]) {
    assert.equal(parsePickedIds(text, ['a']), null, String(text));
  }
});
