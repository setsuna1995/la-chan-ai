import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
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
