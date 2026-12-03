import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { scoreTraits, MAX_TRAIT_RESULTS } from '../site/js/traits.js';
import { validateTraits } from '../site/js/validate.js';

const readJson = (name) => JSON.parse(fs.readFileSync(new URL(`../site/data/${name}`, import.meta.url), 'utf8'));
const TRAITS = readJson('traits.json');
const TYPES = readJson('types.json');

test('dữ liệu thật: traits.json hợp lệ và khớp 17 loại', () => {
  assert.deepEqual(validateTraits(TRAITS, TYPES), []);
});

test('validateTraits bắt lỗi cấu trúc', () => {
  const broken = {
    reviewed: 'no',
    groups: [{ id: 'g', label: 'Nhóm', traits: [{ id: 't1', label: 'Một' }, { id: 't1', label: 'Trùng' }, { id: 't2', label: 'Không ai dùng' }] }],
    typeTraits: { a: ['t1', 'khong-co'], b: ['t1', 'khong-co'], c: ['t1'] }
  };
  const errors = validateTraits(broken, [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }]).join('\n');
  for (const part of ['reviewed', 'trùng id', 'không tồn tại "khong-co"', 'trùng hoàn toàn', 'ít nhất', '"d" chưa được gắn', '"t2" không được loại nào dùng']) {
    assert.ok(errors.includes(part), `thiếu lỗi: ${part}\n${errors}`);
  }
});

const SAMPLE = {
  a: ['x', 'y', 'z'],
  b: ['x', 'y'],
  c: ['x'],
  d: ['w', 'x', 'y', 'z']
};

test('scoreTraits: không tích gì → mảng rỗng', () => {
  assert.deepEqual(scoreTraits(new Set(), SAMPLE), []);
});

test('scoreTraits: xếp theo số khớp, rồi tỷ lệ khớp, tối đa 3 mục', () => {
  const res = scoreTraits(new Set(['x', 'y']), SAMPLE);
  assert.equal(res.length, MAX_TRAIT_RESULTS);
  assert.deepEqual(res.map((r) => r.typeId), ['b', 'a', 'd']);
  assert.deepEqual(res[0], { typeId: 'b', matched: ['x', 'y'], total: 2 });
});

test('scoreTraits: bỏ loại không khớp đặc điểm nào', () => {
  assert.deepEqual(scoreTraits(new Set(['w']), SAMPLE).map((r) => r.typeId), ['d']);
});

test('dữ liệu thật: các kịch bản tích đặc điểm ra đúng loại đứng đầu', () => {
  const top = (ids) => scoreTraits(new Set(ids), TRAITS.typeTraits)[0]?.typeId;
  assert.equal(top(['bot-mau-pha-nuoc', 'vi-trai-cay']), 'nuoc-vui');
  assert.equal(top(['giay-in-hinh']), 'lsd');
  assert.equal(top(['bot-trang', 'giay-bac-chay']), 'heroin');
  assert.equal(top(['tinh-dau-pod', 'quang-cao-khong-mui']), 'etomidate');
});
