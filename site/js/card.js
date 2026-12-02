const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1350;
const MAX_TEXT_WIDTH = 920;

export const CARD_THEMES = {
  wave: {
    id: 'wave',
    label: 'Sóng Xanh',
    defaultArt: 'ban-than',
    pattern: 'waves',
    frame: 'editorial',
    dark: false,
    grad: ['#1D4ED8', '#0EA5E9', '#10B981'],
    paperBg: '#FFFFFF',
    paperBorder: '#0F172A',
    paperShadow: '#0F172A',
    accent: '#FACC15',
    accentText: '#0F172A',
    badgeBg: '#DBEAFE',
    badgeText: '#1E3A8A',
    boxBg: '#EFF6FF',
    boxBorder: '#1D4ED8',
    boxShadow: '#1D4ED8',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#F8FAFC',
    pillBorder: '#CBD5E1',
    stamp: '#059669',
    stampBg: '#DCFCE7'
  },
  sunset: {
    id: 'sunset',
    label: 'Lửa Trẻ',
    defaultArt: 'ngon-duoc',
    pattern: 'rays',
    frame: 'editorial',
    dark: false,
    grad: ['#FF5E62', '#EC4899', '#F59E0B'],
    paperBg: '#FFFDF9',
    paperBorder: '#0F172A',
    paperShadow: '#0F172A',
    accent: '#FEF08A',
    accentText: '#0F172A',
    badgeBg: '#FCE7F3',
    badgeText: '#9D174D',
    boxBg: '#FFF1F2',
    boxBorder: '#E11D48',
    boxShadow: '#E11D48',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#FFF7ED',
    pillBorder: '#FDBA74',
    stamp: '#EA580C',
    stampBg: '#FFEDD5'
  },
  squad: {
    id: 'squad',
    label: 'Đêm Neon',
    defaultArt: 'la-chan',
    pattern: 'grid',
    frame: 'neon',
    dark: true,
    grad: ['#0F172A', '#1E3A8A', '#0E7490'],
    paperBg: '#111827',
    paperBorder: '#38BDF8',
    paperShadow: '#0284C7',
    accent: '#38BDF8',
    accentText: '#0F172A',
    badgeBg: '#1E293B',
    badgeText: '#7DD3FC',
    boxBg: '#0F172A',
    boxBorder: '#34D399',
    boxShadow: '#059669',
    text: '#F8FAFC',
    muted: '#CBD5E1',
    pillBg: '#1E293B',
    pillBorder: '#334155',
    stamp: '#34D399',
    stampBg: '#064E3B'
  },
  forest: {
    id: 'forest',
    label: 'Rừng Xanh',
    defaultArt: 'ban-than',
    pattern: 'notebook',
    frame: 'editorial',
    dark: false,
    grad: ['#047857', '#10B981', '#14B8A6'],
    paperBg: '#FFFDF7',
    paperBorder: '#064E3B',
    paperShadow: '#064E3B',
    accent: '#A7F3D0',
    accentText: '#064E3B',
    badgeBg: '#D1FAE5',
    badgeText: '#065F46',
    boxBg: '#ECFDF5',
    boxBorder: '#059669',
    boxShadow: '#059669',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#F0FDF4',
    pillBorder: '#A7F3D0',
    stamp: '#047857',
    stampBg: '#D1FAE5'
  },
  polaroid: {
    id: 'polaroid',
    label: 'Kỷ Niệm',
    defaultArt: 'ban-than',
    pattern: 'stripes',
    frame: 'polaroid',
    dark: false,
    grad: ['#38BDF8', '#FDBA74', '#FB7185'],
    paperBg: '#FFFFFF',
    paperBorder: '#0F172A',
    paperShadow: '#0F172A',
    accent: '#FDE047',
    accentText: '#0F172A',
    badgeBg: '#FFEDD5',
    badgeText: '#9A3412',
    boxBg: '#F0F9FF',
    boxBorder: '#0284C7',
    boxShadow: '#0284C7',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#FFFBEB',
    pillBorder: '#FDE68A',
    stamp: '#E11D48',
    stampBg: '#FFE4E6'
  },
  trophy: {
    id: 'trophy',
    label: 'Huy Chương',
    defaultArt: 'ngon-duoc',
    pattern: 'rings',
    frame: 'editorial',
    dark: false,
    grad: ['#1E3A8A', '#1D4ED8', '#D97706'],
    paperBg: '#FFFFFF',
    paperBorder: '#B45309',
    paperShadow: '#0F172A',
    accent: '#FACC15',
    accentText: '#0F172A',
    badgeBg: '#FEF3C7',
    badgeText: '#92400E',
    boxBg: '#FFFBEB',
    boxBorder: '#D97706',
    boxShadow: '#D97706',
    text: '#0F172A',
    muted: '#475569',
    pillBg: '#FEF9C3',
    pillBorder: '#FCD34D',
    stamp: '#B45309',
    stampBg: '#FEF3C7'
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

function drawImageCover(ctx, img, x, y, w, h) {
  const iw = img.naturalWidth || img.width || w;
  const ih = img.naturalHeight || img.height || h;
  if (!iw || !ih) {
    ctx.drawImage(img, x, y, w, h);
    return;
  }
  const scale = Math.max(w / iw, h / ih);
  const sw = w / scale;
  const sh = h / scale;
  const sx = (iw - sw) / 2;
  const sy = (ih - sh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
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

function drawTape(ctx, x, y, w, h, angleRad, fill = 'rgba(254, 240, 138, 0.82)') {
  if (typeof ctx.translate !== 'function' || typeof ctx.rotate !== 'function') return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);
  ctx.fillStyle = fill;
  ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.restore();
}

function drawBackgroundMotif(ctx, theme) {
  ctx.save();
  if (theme.pattern === 'waves') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.beginPath();
    ctx.arc(CARD_WIDTH - 40, 140, 240, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(90, CARD_HEIGHT - 130, 260, 0, Math.PI * 2);
    ctx.fill();
  } else if (theme.pattern === 'rays') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(CARD_WIDTH / 2, 0);
      ctx.lineTo(i * 220 - 80, CARD_HEIGHT);
      ctx.lineTo(i * 220 + 20, CARD_HEIGHT);
      ctx.closePath();
      ctx.fill();
    }
  } else if (theme.pattern === 'grid') {
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 2;
    for (let x = 54; x < CARD_WIDTH; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, CARD_HEIGHT);
      ctx.stroke();
    }
    for (let y = 54; y < CARD_HEIGHT; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(CARD_WIDTH, y);
      ctx.stroke();
    }
  } else if (theme.pattern === 'stripes') {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
    for (let x = -400; x < CARD_WIDTH + 400; x += 96) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 42, 0);
      ctx.lineTo(x - 240, CARD_HEIGHT);
      ctx.lineTo(x - 282, CARD_HEIGHT);
      ctx.closePath();
      ctx.fill();
    }
  } else if (theme.pattern === 'rings') {
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.2)';
    ctx.lineWidth = 6;
    for (const r of [220, 340, 460]) {
      ctx.beginPath();
      ctx.arc(CARD_WIDTH / 2, 340, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    for (let gx = 48; gx < CARD_WIDTH; gx += 68) {
      for (let gy = 48; gy < CARD_HEIGHT; gy += 68) {
        ctx.beginPath();
        ctx.arc(gx, gy, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  ctx.restore();
}

function drawSchoolEmblem(ctx, logo, cx, cy, radius, ringColor) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
  ctx.fillStyle = ringColor;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#0F172A';
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.clip();
  if (logo && (logo.complete === undefined || logo.complete)) {
    drawImageCover(ctx, logo, cx - radius, cy - radius, radius * 2, radius * 2);
  } else {
    ctx.fillStyle = '#1D4ED8';
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `bold ${Math.round(radius * 0.6)}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LTV', cx, cy);
  }
  ctx.restore();
}

/**
 * Vẽ thiệp cam kết 1080×1350 theo 6 theme và ảnh minh họa / ảnh riêng (chỉ dùng fillText, chống XSS).
 */
export function drawCard(canvas, lines, logo = null, themeKey = 'wave', artwork = null) {
  const theme = CARD_THEMES[themeKey] || CARD_THEMES.wave;
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Nền gradient theo chủ đề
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

  // 2. Họa tiết nền riêng cho từng theme
  drawBackgroundMotif(ctx, theme);

  // 3. Thanh sticker trạng thái trên cùng
  drawRoundedRect(ctx, 72, 46, 360, 54, 27);
  ctx.fillStyle = theme.accent;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.paperBorder;
  ctx.stroke();
  ctx.fillStyle = theme.accentText;
  ctx.font = '800 24px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CAM KẾT BẠN THÂN', 252, 73);

  drawRoundedRect(ctx, CARD_WIDTH - 342, 46, 270, 54, 27);
  ctx.fillStyle = theme.dark ? '#1E293B' : '#0F172A';
  ctx.fill();
  if (theme.dark) {
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = theme.accent;
    ctx.stroke();
  }
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('100% TỈNH TÁO', CARD_WIDTH - 207, 73);

  // 4. Khung giấy chính của thiệp
  const cardX = 72;
  const cardY = 132;
  const cardW = CARD_WIDTH - 144;
  const cardH = CARD_HEIGHT - 208;

  drawRoundedRect(ctx, cardX + 12, cardY + 12, cardW, cardH, 36);
  ctx.fillStyle = theme.paperShadow;
  ctx.fill();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = theme.paperBg;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = theme.paperBorder;
  ctx.stroke();

  if (theme.pattern === 'notebook') {
    ctx.save();
    ctx.strokeStyle = 'rgba(5, 150, 105, 0.09)';
    ctx.lineWidth = 2;
    for (let ny = cardY + 72; ny < cardY + cardH - 40; ny += 52) {
      ctx.beginPath();
      ctx.moveTo(cardX + 28, ny);
      ctx.lineTo(cardX + cardW - 28, ny);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Băng dính washi trang trí 2 góc trên
  const tapeColor = theme.dark ? 'rgba(56, 189, 248, 0.45)' : 'rgba(254, 240, 138, 0.84)';
  drawTape(ctx, cardX + 54, cardY + 10, 148, 40, -0.32, tapeColor);
  drawTape(ctx, cardX + cardW - 54, cardY + 10, 148, 40, 0.32, tapeColor);

  // Ngôi sao lấp lánh 3 góc
  drawSparkle(ctx, cardX + 68, cardY + 118, 20, 7, theme.accent);
  drawSparkle(ctx, cardX + cardW - 72, cardY + 132, 24, 8, theme.grad[1]);
  drawSparkle(ctx, cardX + 82, cardY + cardH - 166, 18, 6, theme.grad[2]);

  // 5. Khung ảnh minh họa / ảnh riêng + Huy hiệu logo trường
  const artReady = Boolean(
    artwork && (artwork.complete === undefined || artwork.complete) && (artwork.naturalWidth === undefined || artwork.naturalWidth > 0)
  );

  let contentTopY = cardY + 256;

  if (artReady) {
    const isPolaroid = theme.frame === 'polaroid';
    const frameW = isPolaroid ? 430 : 320;
    const frameH = isPolaroid ? 268 : 244;
    const frameX = (CARD_WIDTH - frameW) / 2;
    const frameY = cardY + 38;

    drawRoundedRect(ctx, frameX + 8, frameY + 8, frameW, frameH, 24);
    ctx.fillStyle = theme.boxBorder;
    ctx.fill();

    ctx.save();
    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.clip();
    drawImageCover(ctx, artwork, frameX, frameY, frameW, frameH);
    ctx.restore();

    drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 24);
    ctx.lineWidth = 4;
    ctx.strokeStyle = theme.paperBorder;
    ctx.stroke();

    // Huy hiệu trường nhỏ gắn góc dưới phải khung ảnh
    drawSchoolEmblem(ctx, logo, frameX + frameW - 20, frameY + frameH - 18, 42, theme.accent);
    contentTopY = frameY + frameH + 26;
  } else {
    const logoRadius = 92;
    const logoCenterY = cardY + 46 + logoRadius;
    drawSchoolEmblem(ctx, logo, CARD_WIDTH / 2, logoCenterY, logoRadius, theme.accent);
    contentTopY = logoCenterY + logoRadius + 30;
  }

  // 6. Pill Gửi <to>
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = '800 42px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const toLines = wrapLines(ctx, lines[0] || '', MAX_TEXT_WIDTH - 140);
  const toPillH = toLines.length * 52 + 22;
  const toPillY = contentTopY;
  drawRoundedRect(ctx, 136, toPillY, CARD_WIDTH - 272, toPillH, 22);
  ctx.fillStyle = theme.badgeBg;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = theme.boxBorder;
  ctx.stroke();

  ctx.fillStyle = theme.badgeText;
  let y = toPillY + 12;
  for (const line of toLines) {
    ctx.fillText(line, CARD_WIDTH / 2, y);
    y += 52;
  }

  // 7. Khung câu cam kết nổi bật
  const boxY = Math.max(524, toPillY + toPillH + 22);
  const boxH = 246;
  drawRoundedRect(ctx, 120 + 8, boxY + 8, CARD_WIDTH - 240, boxH, 28);
  ctx.fillStyle = theme.boxShadow;
  ctx.fill();

  drawRoundedRect(ctx, 120, boxY, CARD_WIDTH - 240, boxH, 28);
  ctx.fillStyle = theme.boxBg;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme.paperBorder;
  ctx.stroke();

  ctx.fillStyle = theme.text;
  ctx.font = '900 52px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const msgLines = wrapLines(ctx, lines[1] || '', MAX_TEXT_WIDTH - 150);
  const totalMsgHeight = msgLines.length * 66;
  let msgY = boxY + (boxH - totalMsgHeight) / 2;
  for (const line of msgLines) {
    ctx.fillText(line, CARD_WIDTH / 2, msgY);
    msgY += 66;
  }

  // 8. 3 pill checklist nhỏ
  const checks = ['Không thử đồ lạ', 'Nhắc nhau tỉnh táo', 'Báo người lớn'];
  const pillY = boxY + boxH + 28;
  const pillW = 248;
  const gap = 18;
  const startX = (CARD_WIDTH - (pillW * 3 + gap * 2)) / 2;
  ctx.font = '700 22px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  checks.forEach((label, idx) => {
    const px = startX + idx * (pillW + gap);
    drawRoundedRect(ctx, px, pillY, pillW, 46, 23);
    ctx.fillStyle = theme.pillBg;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = theme.pillBorder;
    ctx.stroke();
    ctx.fillStyle = theme.text;
    ctx.fillText(label, px + pillW / 2, pillY + 23);
  });

  // 9. Chữ ký – <from> + Con dấu tròn Lá chắn xanh
  ctx.textBaseline = 'top';
  ctx.fillStyle = theme.stamp;
  ctx.font = '800 42px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const fromLines = wrapLines(ctx, lines[2] || '', MAX_TEXT_WIDTH - 280);
  let fromY = pillY + 72;
  for (const line of fromLines) {
    ctx.fillText(line, CARD_WIDTH / 2 - 60, fromY);
    fromY += 52;
  }

  const stampCx = cardX + cardW - 112;
  const stampCy = cardY + cardH - 148;
  ctx.save();
  ctx.beginPath();
  ctx.arc(stampCx, stampCy, 58, 0, Math.PI * 2);
  ctx.fillStyle = theme.stampBg;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = theme.stamp;
  ctx.stroke();
  ctx.fillStyle = theme.stamp;
  ctx.font = '800 17px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('LÁ CHẮN', stampCx, stampCy - 10);
  ctx.fillText('XANH', stampCx, stampCy + 12);
  ctx.restore();

  // 10. Chân thiệp nguyên văn
  ctx.fillStyle = theme.muted;
  ctx.font = '700 25px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textBaseline = 'top';
  const footerLines = wrapLines(ctx, lines[3] || '', MAX_TEXT_WIDTH - 120);
  let footerY = cardY + cardH - 82;
  for (const line of footerLines) {
    ctx.fillText(line, CARD_WIDTH / 2, footerY);
    footerY += 34;
  }
}
