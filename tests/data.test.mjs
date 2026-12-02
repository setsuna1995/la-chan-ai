import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  validateQA,
  validateTypes,
  validateConfig,
  computePreview
} from '../site/js/validate.js';

const DATA_DIR = path.resolve('site/data');
const readJson = (name) => JSON.parse(fs.readFileSync(path.join(DATA_DIR, name), 'utf8'));

test('dữ liệu thật trong site/data/*.json hợp lệ 100% và đã hoàn thiện (không ở chế độ thử nghiệm)', () => {
  const types = readJson('types.json');
  const qa = readJson('qa.json');
  const cfg = readJson('config.json');

  assert.deepEqual(validateTypes(types), []);
  assert.deepEqual(validateQA(qa, types), []);
  assert.deepEqual(validateConfig(cfg), []);
  assert.equal(computePreview(qa, types, cfg), false);
});

test('bắt từ cấm khẳng định an toàn trong qa', () => {
  const types = readJson('types.json');
  const badQA = [
    {
      id: 'bad-1',
      keywords: ['keo'],
      question: 'Kẹo này có sao không?',
      signs: 'Bao bì lạ.',
      action: 'Cái này an toàn và yên tâm sử dụng nhé.',
      reviewed: false
    }
  ];
  const errs = validateQA(badQA, types);
  assert.ok(errs.length > 0);
});

test('bắt chữ Bộ Công an trong mô tả tính năng', () => {
  const types = readJson('types.json');
  const badQA = [
    {
      id: 'bad-bca',
      keywords: ['kiem tra'],
      question: 'Trang có đối chiếu dữ liệu Bộ Công an không?',
      signs: 'Không.',
      action: 'Không dùng.',
      reviewed: false
    }
  ];
  const errs = validateQA(badQA, types);
  assert.ok(errs.some((e) => e.includes('Bộ Công an')));
});

test('bắt id trùng, thiếu keyword và typeId không tồn tại', () => {
  const types = readJson('types.json');
  const badQA = [
    {
      id: 'dup',
      keywords: [],
      question: 'Hỏi 1',
      signs: 'Dấu hiệu 1',
      action: 'Hành động 1',
      typeId: 'khong-ton-tai',
      reviewed: false
    },
    {
      id: 'dup',
      keywords: ['abc'],
      question: 'Hỏi 2',
      signs: 'Dấu hiệu 2',
      action: 'Hành động 2',
      reviewed: false
    }
  ];
  const errs = validateQA(badQA, types);
  assert.ok(errs.length >= 3);
});

test('validateTypes bắt đủ lỗi: số lượng != 17, image có mà source null, refUrl không https', () => {
  const types = readJson('types.json');
  assert.ok(validateTypes(types.slice(0, 16)).length > 0);

  const mutated = structuredClone(types);
  mutated[0].image = 'assets/test.jpg';
  mutated[0].source = null;
  mutated[1].refUrl = 'http://example.com';
  const errs = validateTypes(mutated);
  assert.ok(errs.length >= 2);
});

test('computePreview chỉ trả false khi tất cả đã duyệt và xác minh', () => {
  const types = readJson('types.json').map((t) => ({ ...t, draft: false }));
  const qa = readJson('qa.json').map((q) => ({ ...q, reviewed: true }));
  const cfg = {
    ...readJson('config.json'),
    hotline: { label: 'Đường dây nóng', number: '111', verified: true },
    inbox: { label: 'Hộp thư tâm lý ẩn danh', url: 'https://forms.gle/example', verified: true }
  };
  assert.equal(computePreview(qa, types, cfg), false);

  const oneDraft = structuredClone(types);
  oneDraft[0].draft = true;
  assert.equal(computePreview(qa, oneDraft, cfg), true);

  const oneUnreviewed = structuredClone(qa);
  oneUnreviewed[0].reviewed = false;
  assert.equal(computePreview(oneUnreviewed, types, cfg), true);

  const unverifiedHotline = structuredClone(cfg);
  unverifiedHotline.hotline.verified = false;
  assert.equal(computePreview(qa, types, unverifiedHotline), true);

  const mailtoCfg = {
    ...readJson('config.json'),
    inbox: {
      label: 'Gửi hộp thư tố giác – Bộ Công an',
      email: 'tiepnhantogiactoipham@mps.gov.vn',
      url: 'mailto:tiepnhantogiactoipham@mps.gov.vn',
      verified: true
    }
  };
  assert.deepEqual(validateConfig(mailtoCfg), []);
});
