const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1350;
const MAX_TEXT_WIDTH = 920;

const COLORS = {
  primary: '#1D3C8E',
  accent: '#F5A623',
  shield: '#15803D',
  bg: '#F8FAFC',
  card: '#FFFFFF',
  border: '#E2E8F0',
  text: '#0F172A',
  muted: '#475569'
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

/**
 * Vẽ thiệp cam kết 1080×1350 theo phong cách Flat Design, chỉ dùng fillText (không HTML).
 */
export function drawCard(canvas, lines, logo = null) {
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Nền ngoài rực rỡ (gradient xanh dương -> xanh lá chắn, an toàn với mock test)
  if (typeof ctx.createLinearGradient === 'function') {
    const bgGrad = ctx.createLinearGradient(0, 0, CARD_WIDTH, CARD_HEIGHT);
    bgGrad.addColorStop(0, COLORS.primary);
    bgGrad.addColorStop(0.55, '#143678');
    bgGrad.addColorStop(1, COLORS.shield);
    ctx.fillStyle = bgGrad;
  } else {
    ctx.fillStyle = COLORS.primary;
  }
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // Vòng sáng trang trí nhẹ phía góc
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.beginPath();
  ctx.arc(CARD_WIDTH - 90, 120, 220, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(90, CARD_HEIGHT - 120, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Thẻ trắng nổi trung tâm
  const pad = 54;
  drawRoundedRect(ctx, pad, pad, CARD_WIDTH - pad * 2, CARD_HEIGHT - pad * 2, 36);
  ctx.fillStyle = COLORS.card;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = COLORS.accent;
  ctx.stroke();

  // Dải nhấn ngọn đuốc trên cùng
  if (typeof ctx.createLinearGradient === 'function') {
    const topGrad = ctx.createLinearGradient(pad + 28, 0, CARD_WIDTH - pad - 28, 0);
    topGrad.addColorStop(0, '#DC2626');
    topGrad.addColorStop(0.5, COLORS.accent);
    topGrad.addColorStop(1, COLORS.shield);
    ctx.fillStyle = topGrad;
  } else {
    ctx.fillStyle = COLORS.accent;
  }
  drawRoundedRect(ctx, pad + 28, pad + 28, CARD_WIDTH - (pad + 28) * 2, 18, 9);
  ctx.fill();

  // Logo trường ở phần đầu thiệp
  const logoSize = 210;
  const logoX = (CARD_WIDTH - logoSize) / 2;
  const logoY = 128;
  if (logo && (logo.complete === undefined || logo.complete)) {
    ctx.drawImage(logo, logoX, logoY, logoSize, logoSize);
  } else {
    // Biểu tượng lá chắn tối giản khi chưa nạp ảnh logo
    drawRoundedRect(ctx, logoX + 35, logoY + 20, 140, 160, 28);
    ctx.fillStyle = COLORS.primary;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 44px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('LTV', CARD_WIDTH / 2, logoY + 100);
  }

  // Nhãn chiến dịch
  ctx.fillStyle = COLORS.shield;
  ctx.font = 'bold 30px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('LÁ CHẮN AI · CAM KẾT BẢO VỆ NHAU', CARD_WIDTH / 2, 380);

  // Dòng 1: Gửi <to>
  ctx.fillStyle = COLORS.primary;
  ctx.font = 'bold 52px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const toLines = wrapLines(ctx, lines[0] || '', MAX_TEXT_WIDTH);
  let y = 468;
  for (const line of toLines) {
    ctx.fillText(line, CARD_WIDTH / 2, y);
    y += 68;
  }

  // Khung thông điệp chính
  const boxY = Math.max(610, y + 20);
  const boxH = 310;
  drawRoundedRect(ctx, 80, boxY, CARD_WIDTH - 160, boxH, 24);
  ctx.fillStyle = '#EEF2FF';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = COLORS.primary;
  ctx.stroke();

  ctx.fillStyle = COLORS.text;
  ctx.font = 'bold 60px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const msgLines = wrapLines(ctx, lines[1] || '', MAX_TEXT_WIDTH - 64);
  const totalMsgHeight = msgLines.length * 76;
  let msgY = boxY + (boxH - totalMsgHeight) / 2;
  for (const line of msgLines) {
    ctx.fillText(line, CARD_WIDTH / 2, msgY);
    msgY += 76;
  }

  // Dòng 3: – <from>
  ctx.fillStyle = COLORS.shield;
  ctx.font = 'bold 46px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const fromLines = wrapLines(ctx, lines[2] || '', MAX_TEXT_WIDTH);
  let fromY = boxY + boxH + 56;
  for (const line of fromLines) {
    ctx.fillText(line, CARD_WIDTH / 2, fromY);
    fromY += 58;
  }

  // Dòng chân thiệp
  ctx.fillStyle = COLORS.muted;
  ctx.font = '600 28px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  const footerLines = wrapLines(ctx, lines[3] || '', MAX_TEXT_WIDTH);
  let footerY = CARD_HEIGHT - 138;
  for (const line of footerLines) {
    ctx.fillText(line, CARD_WIDTH / 2, footerY);
    footerY += 38;
  }
}
