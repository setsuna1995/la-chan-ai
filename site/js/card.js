const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1350;
const MAX_TEXT_WIDTH = 920;

export const CARD_THEMES = {
  wave: {
    id: 'wave',
    label: 'Sóng Xanh',
    grad: ['#2563EB', '#0EA5E9', '#10B981'],
    accent: '#FACC15',
    badgeBg: '#DBEAFE',
    badgeText: '#1E3A8A',
    boxBg: '#EFF6FF',
    boxBorder: '#2563EB',
    stamp: '#059669'
  },
  sunset: {
    id: 'sunset',
    label: 'Lửa Trẻ',
    grad: ['#FF5E62', '#EC4899', '#F59E0B'],
    accent: '#FEF08A',
    badgeBg: '#FCE7F3',
    badgeText: '#9D174D',
    boxBg: '#FFF1F2',
    boxBorder: '#E11D48',
    stamp: '#EA580C'
  },
  squad: {
    id: 'squad',
    label: 'Biệt Đội Tím',
    grad: ['#7C3AED', '#2563EB', '#F43F5E'],
    accent: '#38BDF8',
    badgeBg: '#EDE9FE',
    badgeText: '#4C1D95',
    boxBg: '#F5F3FF',
    boxBorder: '#7C3AED',
    stamp: '#6D28D9'
  }
};

/**
 * Làm sạch tên nhập vào: trim, bỏ ký tự điều khiển, cắt tối đa 30 grapheme.
 */
export function cleanName(raw) {
  const cleaned = String(raw ?? '')
    .replace(/[\u0000-\u001F\u007F-\u009F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return '';
  const segmenter = new Intl.Segmenter('vi', { granularity: 'grapheme' });
  const graphemes = [];
  for (const { segment } of segmenter.segment(cleaned)) {
    graphemes.push(segment);
    if (graphemes.length >= 30) break;
  }
  return graphemes.join('').trim();
}

/**
 * Tạo 4 dòng chữ chuẩn trên thiệp cam kết.
 */
export function cardLines(from, to) {
  const safeTo = cleanName(to) || 'bạn thân';
  const safeFrom = cleanName(from) || 'mình';
  return [
    `Gửi ${safeTo}`,
    'Tụi mình cùng nói không với ma túy!',
    `– ${safeFrom}`,
    'LTV – Lá chắn AI · Trường Trung học phổ thông Lương Thế Vinh'
  ];
}

function wrapLines(ctx, text, maxWidth) {
  const words = String(text).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [''];
  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const candidate = `${current} ${words[i]}`;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      lines.push(current);
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawSparkle(ctx, cx, cy, outerR, innerR, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 4;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawTape(ctx, x, y, w, h, angleRad) {
  if (typeof ctx.translate !== 'function' || typeof ctx.rotate !== 'function') return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);
  ctx.fillStyle = 'rgba(254, 240, 138, 0.78)';
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}

/**
 * Vẽ thiệp cam kết 1080×1350 phong cách Gen Z Digital Pledge Card, chỉ dùng fillText (chống XSS).
 */
export function drawCard(canvas, lines, logo = null, themeKey = 'wave') {
  const theme = CARD_THEMES[themeKey] || CARD_THEMES.wave;
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Nền mesh gradient rực rỡ
  if (typeof ctx.createLinearGradient === 'function') {
    const bgGrad = ctx.createLinearGradient(0, 0, CARD_WIDTH, CARD_HEIGHT);
    bgGrad.addColorStop(0, theme.grad[0]);
    bgGrad.addColorStop(0.5, theme.grad[1]);
    bgGrad.addColorStop(1, theme.grad[2]);
    ctx.fillStyle = bgGrad;
  } else {
    ctx.fillStyle = theme.grad[0];
  }
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // 2. Họa tiết chấm bi & vòng sáng Y2K/Gen Z
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  for (let gx = 44; gx < CARD_WIDTH; gx += 68) {
    for (let gy = 44; gy < CARD_HEIGHT; gy += 68) {
      ctx.beginPath();
      ctx.arc(gx, gy, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.beginPath();
  ctx.arc(CARD_WIDTH - 40, 120, 210, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(70, CARD_HEIGHT - 110, 230, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 3. Thanh sticker trạng thái trên cùng
  drawRoundedRect(ctx, 72, 46, 360, 54, 27);
  ctx.fillStyle = theme.accent;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#0F172A';
  ctx.stroke();
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 24px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CAM KẾT BẠN THÂN', 252, 73);

  drawRoundedRect(ctx, CARD_WIDTH - 342, 46, 270, 54, 27);
  ctx.fillStyle = '#0F172A';
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('100% TỈNH TÁO', CARD_WIDTH - 207, 73);

  // 4. Thẻ giấy chính có bóng cứng Neo-Pop
  const cardX = 72;
  const cardY = 134;
  const cardW = CARD_WIDTH - 144;
  const cardH = CARD_HEIGHT - 210;

  drawRoundedRect(ctx, cardX + 14, cardY + 14, cardW, cardH, 36);
  ctx.fillStyle = '#0F172A';
  ctx.fill();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#0F172A';
  ctx.stroke();

  // Băng dính washi trang trí 2 góc trên
  drawTape(ctx, cardX + 54, cardY + 10, 148, 40, -0.32);
  drawTape(ctx, cardX + cardW - 54, cardY + 10, 148, 40, 0.32);

  // Ngôi sao lấp lánh 4 góc
  drawSparkle(ctx, cardX + 74, cardY + 125, 22, 8, theme.accent);
  drawSparkle(ctx, cardX + cardW - 76, cardY + 145, 26, 9, theme.grad[1]);
  drawSparkle(ctx, cardX + 86, cardY + cardH - 170, 18, 6, theme.grad[2]);

  // 5. Logo trường trong huy hiệu tròn nổi
  const logoSize = 186;
  const logoX = (CARD_WIDTH - logoSize) / 2;
  const logoY = cardY + 48;

  ctx.save();
  ctx.beginPath();
  ctx.arc(CARD_WIDTH / 2, logoY + logoSize / 2, logoSize / 2 + 12, 0, Math.PI * 2);
  ctx.fillStyle = theme.accent;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#0F172A';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(CARD_WIDTH / 2, logoY + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.clip();
  if (logo && (logo.complete === undefined || logo.complete)) {
    ctx.drawImage(logo, logoX, logoY, logoSize, logoSize);
  } else {
    ctx.fillStyle = theme.grad[0];
    ctx.fillRect(logoX, logoY, logoSize, logoSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 46px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LTV', CARD_WIDTH / 2, logoY + logoSize / 2);
  }
  ctx.restore();

  // 6. Pill Gửi <to>
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = '800 44px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const toLines = wrapLines(ctx, lines[0] || '', MAX_TEXT_WIDTH - 120);
  const toPillH = toLines.length * 56 + 24;
  const toPillY = logoY + logoSize + 36;
  drawRoundedRect(ctx, 130, toPillY, CARD_WIDTH - 260, toPillH, 24);
  ctx.fillStyle = theme.badgeBg;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.boxBorder;
  ctx.stroke();

  ctx.fillStyle = theme.badgeText;
  let y = toPillY + 14;
  for (const line of toLines) {
    ctx.fillText(line, CARD_WIDTH / 2, y);
    y += 56;
  }

  // 7. Khung câu cam kết nổi bật
  const boxY = Math.max(540, toPillY + toPillH + 26);
  const boxH = 264;
  drawRoundedRect(ctx, 120 + 8, boxY + 8, CARD_WIDTH - 240, boxH, 28);
  ctx.fillStyle = theme.boxBorder;
  ctx.fill();

  drawRoundedRect(ctx, 120, boxY, CARD_WIDTH - 240, boxH, 28);
  ctx.fillStyle = theme.boxBg;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#0F172A';
  ctx.stroke();

  ctx.fillStyle = '#0F172A';
  ctx.font = '900 54px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const msgLines = wrapLines(ctx, lines[1] || '', MAX_TEXT_WIDTH - 150);
  const totalMsgHeight = msgLines.length * 70;
  let msgY = boxY + (boxH - totalMsgHeight) / 2;
  for (const line of msgLines) {
    ctx.fillText(line, CARD_WIDTH / 2, msgY);
    msgY += 70;
  }

  // 8. 3 pill checklist nhỏ đậm chất pledge card
  const checks = ['Không thử đồ lạ', 'Nhắc nhau tỉnh táo', 'Báo người lớn'];
  const pillY = boxY + boxH + 34;
  const pillW = 248;
  const gap = 18;
  const startX = (CARD_WIDTH - (pillW * 3 + gap * 2)) / 2;
  ctx.font = '700 22px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  checks.forEach((label, idx) => {
    const px = startX + idx * (pillW + gap);
    drawRoundedRect(ctx, px, pillY, pillW, 48, 24);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#CBD5E1';
    ctx.stroke();
    ctx.fillStyle = '#0F172A';
    ctx.fillText(label, px + pillW / 2, pillY + 24);
  });

  // 9. Chữ ký – <from> + Con dấu tròn Lá chắn xanh
  ctx.textBaseline = 'top';
  ctx.fillStyle = theme.stamp;
  ctx.font = '800 44px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const fromLines = wrapLines(ctx, lines[2] || '', MAX_TEXT_WIDTH - 280);
  let fromY = pillY + 78;
  for (const line of fromLines) {
    ctx.fillText(line, CARD_WIDTH / 2 - 60, fromY);
    fromY += 54;
  }

  // Con dấu tròn góc phải dưới
  const stampCx = cardX + cardW - 115;
  const stampCy = cardY + cardH - 155;
  ctx.save();
  ctx.beginPath();
  ctx.arc(stampCx, stampCy, 62, 0, Math.PI * 2);
  ctx.fillStyle = '#DCFCE7';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme.stamp;
  ctx.stroke();
  ctx.fillStyle = theme.stamp;
  ctx.font = '800 17px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('LÁ CHẮN', stampCx, stampCy - 11);
  ctx.fillText('XANH', stampCx, stampCy + 13);
  ctx.restore();

  // 10. Chân thiệp nguyên văn
  ctx.fillStyle = '#475569';
  ctx.font = '700 25px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'top';
  const footerLines = wrapLines(ctx, lines[3] || '', MAX_TEXT_WIDTH - 120);
  let footerY = cardY + cardH - 86;
  for (const line of footerLines) {
    ctx.fillText(line, CARD_WIDTH / 2, footerY);
    footerY += 34;
  }
}
