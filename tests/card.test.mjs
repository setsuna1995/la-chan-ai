import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanName, cardLines, drawCard } from '../site/js/card.js';

test('cắt 30 grapheme (kể cả emoji ghép)', () => {
  const longText = 'a'.repeat(200);
  const cleaned = cleanName(longText);
  assert.equal([...new Intl.Segmenter().segment(cleaned)].length, 30);
});

test('bỏ ký tự điều khiển và trim khoảng trắng', () => {
  assert.equal(cleanName('  An\u0000\u0007 Bình \n '), 'An Bình');
});

test('giữ nguyên chữ thô, không render HTML', () => {
  assert.equal(cleanName('<b>An</b>'), '<b>An</b>');
});

test('tên rỗng dùng mặc định bạn thân / mình', () => {
  assert.deepEqual(cardLines('', '').slice(0, 4), [
    'Gửi bạn thân',
    'Tụi mình cùng nói không với ma túy!',
    '– mình',
    'LTV – Lá chắn AI · Trường Trung học phổ thông Lương Thế Vinh'
  ]);
});

test('drawCard vẽ qua fillText và giới hạn bề rộng <= 920px', () => {
  const fillTexts = [];
  const ctx = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 0,
    font: '',
    textAlign: '',
    textBaseline: '',
    fillRect() {},
    strokeRect() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    arc() {},
    closePath() {},
    fill() {},
    stroke() {},
    save() {},
    restore() {},
    clip() {},
    drawImage() {},
    measureText(str) {
      return { width: String(str).length * 24 };
    },
    fillText(text, x, y) {
      fillTexts.push({ text, x, y });
    }
  };
  const canvas = {
    width: 0,
    height: 0,
    getContext: () => ctx
  };

  drawCard(canvas, cardLines('Minh', 'Danh'), null);
  assert.equal(canvas.width, 1080);
  assert.equal(canvas.height, 1350);
  const allRendered = fillTexts.map((t) => t.text).join(' ');
  assert.ok(allRendered.includes('Tụi mình cùng nói không với ma túy!'));
  assert.ok(allRendered.includes('Trường Trung học phổ thông Lương Thế Vinh'));
  for (const entry of fillTexts) {
    assert.ok(ctx.measureText(entry.text).width <= 920, `Dòng quá rộng: ${entry.text}`);
  }
});
