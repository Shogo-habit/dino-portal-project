/**
 * 恐竜 ようび＆じかん表（A4ヨコ・フルカラー）PDF ＆ Webプレビュー生成スクリプト
 * AI画像生成クオータ消費ゼロ（既存図鑑WebP＋sharp＋SVG＋ピュアPDF 1.4エンコーダ）
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const ROOT = process.cwd();
const OUT_PDF_DIR = path.join(ROOT, 'public/downloads/learn');
const OUT_IMG_DIR = path.join(ROOT, 'public/images/learn');
fs.mkdirSync(OUT_PDF_DIR, { recursive: true });
fs.mkdirSync(OUT_IMG_DIR, { recursive: true });

const W = 2970;
const H = 2100;
const PDF_PT_W = 841.89;
const PDF_PT_H = 595.28;

const DAYS = [
  { shortJa: '日', ja: '日曜日', hira: 'にちようび', en: 'Sunday', kana: 'サンデー', hint: 'おひさまの日', id: 'tyrannosaurus', img: 'images/dinosaurs/tyrannosaurus/main.webp', color: '#ef4444' },
  { shortJa: '月', ja: '月曜日', hira: 'げつようび', en: 'Monday', kana: 'マンデー', hint: 'おつきさまの日', id: 'brachiosaurus', img: 'images/dinosaurs/brachiosaurus/main.webp', color: '#f59e0b' },
  { shortJa: '火', ja: '火曜日', hira: 'かようび', en: 'Tuesday', kana: 'チューズデー', hint: 'メラメラひの日', id: 'triceratops', img: 'images/dinosaurs/triceratops/main.webp', color: '#f97316' },
  { shortJa: '水', ja: '水曜日', hira: 'すいようび', en: 'Wednesday', kana: 'ウェンズデー', hint: 'ジャブジャブみずの日', id: 'spinosaurus', img: 'images/dinosaurs/spinosaurus/main.webp', color: '#0ea5e9' },
  { shortJa: '木', ja: '木曜日', hira: 'もくようび', en: 'Thursday', kana: 'サーズデー', hint: 'みどりのきの日', id: 'stegosaurus', img: 'images/dinosaurs/stegosaurus/main.webp', color: '#16a34a' },
  { shortJa: '金', ja: '金曜日', hira: 'きんようび', en: 'Friday', kana: 'フライデー', hint: 'キラキラきんの日', id: 'ankylosaurus', img: 'images/dinosaurs/ankylosaurus/main.webp', color: '#eab308' },
  { shortJa: '土', ja: '土曜日', hira: 'どようび', en: 'Saturday', kana: 'サタデー', hint: 'だいちのつちの日', id: 'velociraptor', img: 'images/dinosaurs/velociraptor/main.webp', color: '#6366f1' },
];

const AXIS = [
  { label: 'おおむかし', sub: '恐竜のじだい', color: '#15803d', bg: '#dcfce7' },
  { label: 'むかし', sub: 'ずっとまえ', color: '#b45309', bg: '#fef3c7' },
  { label: 'おととい', sub: '2日まえ', color: '#475569', bg: '#f1f5f9' },
  { label: 'きのう', sub: '1日まえ', color: '#0369a1', bg: '#e0f2fe' },
  { label: 'きょう', sub: 'いまの1日', color: '#dc2626', bg: '#fee2e2' },
  { label: 'あした', sub: '1日あと', color: '#ea580c', bg: '#ffedd5' },
  { label: 'あさって', sub: '2日あと', color: '#7c3aed', bg: '#ede9fe' },
  { label: 'みらい', sub: 'これからさき', color: '#2563eb', bg: '#dbeafe' },
];

function buildPdfFromJpeg(jpegBuffer, imgW, imgH, pageW, pageH) {
  const objects = [];
  const addObj = (c) => { objects.push(c); return objects.length; };
  addObj('<< /Type /Catalog /Pages 2 0 R >>');
  addObj('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  addObj(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  objects.push(Buffer.concat([
    Buffer.from(`<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBuffer.length} >>\nstream\n`, 'ascii'),
    jpegBuffer,
    Buffer.from('\nendstream', 'ascii'),
  ]));
  const streamContent = `q\n${pageW.toFixed(2)} 0 0 ${pageH.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
  addObj(`<< /Length ${Buffer.byteLength(streamContent, 'ascii')} >>\nstream\n${streamContent}endstream`);

  const chunks = [Buffer.from('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n', 'binary')];
  const offsets = [0];
  let byteOffset = chunks[0].length;
  for (let i = 0; i < objects.length; i++) {
    offsets.push(byteOffset);
    const full = Buffer.concat([
      Buffer.from(`${i + 1} 0 obj\n`, 'ascii'),
      Buffer.isBuffer(objects[i]) ? objects[i] : Buffer.from(objects[i], 'ascii'),
      Buffer.from('\nendobj\n', 'ascii'),
    ]);
    chunks.push(full);
    byteOffset += full.length;
  }
  const xrefOffset = byteOffset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  xref += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  chunks.push(Buffer.from(xref, 'ascii'));
  return Buffer.concat(chunks);
}

async function createRoundedThumb(imgPath, size, radius) {
  const maskSvg = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="#ffffff"/></svg>`
  );
  return sharp(imgPath)
    .resize(size, size, { fit: 'cover' })
    .ensureAlpha()
    .composite([{ input: maskSvg, blend: 'dest-in' }])
    .png()
    .toBuffer();
}

async function main() {
  const FONT_JA = "'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  const FONT_EN = "'Helvetica Neue', Arial, sans-serif";

  const PAD_X = 80;
  const GRID_W = W - PAD_X * 2;
  const GAP = 24;
  const CARD_W = Math.floor((GRID_W - GAP * 6) / 7);
  const CARD_Y = 300;
  const CARD_H = 920;
  const IMG_SIZE = 280;

  let daysSvg = '';
  const composites = [];

  for (let i = 0; i < DAYS.length; i++) {
    const d = DAYS[i];
    const x = PAD_X + i * (CARD_W + GAP);
    const cx = x + CARD_W / 2;

    daysSvg += `
      <g>
        <rect x="${x}" y="${CARD_Y}" width="${CARD_W}" height="${CARD_H}" rx="28" fill="#ffffff" stroke="#e2d9c8" stroke-width="4" />
        <rect x="${x}" y="${CARD_Y}" width="${CARD_W}" height="18" rx="9" fill="${d.color}" />
        <circle cx="${cx}" cy="${CARD_Y + 96}" r="54" fill="${d.color}" />
        <text x="${cx}" y="${CARD_Y + 116}" text-anchor="middle" font-family="${FONT_JA}" font-size="60" font-weight="900" fill="#ffffff">${d.shortJa}</text>

        <text x="${cx}" y="${CARD_Y + 520}" text-anchor="middle" font-family="${FONT_JA}" font-size="44" font-weight="900" fill="#1e293b">${d.ja}</text>
        <text x="${cx}" y="${CARD_Y + 566}" text-anchor="middle" font-family="${FONT_JA}" font-size="28" font-weight="700" fill="#64748b">${d.hira}</text>

        <rect x="${x + 24}" y="${CARD_Y + 605}" width="${CARD_W - 48}" height="118" rx="18" fill="#f8fafc" stroke="#e2e8f0" stroke-width="3" />
        <text x="${cx}" y="${CARD_Y + 658}" text-anchor="middle" font-family="${FONT_EN}" font-size="36" font-weight="900" fill="${d.color}">${d.en}</text>
        <text x="${cx}" y="${CARD_Y + 700}" text-anchor="middle" font-family="${FONT_JA}" font-size="26" font-weight="800" fill="#475569">${d.kana}</text>

        <text x="${cx}" y="${CARD_Y + 790}" text-anchor="middle" font-family="${FONT_JA}" font-size="26" font-weight="800" fill="#334155">${d.hint}</text>
      </g>
    `;

    const thumbBuf = await createRoundedThumb(path.join(ROOT, 'public', d.img), IMG_SIZE, 24);
    composites.push({
      input: thumbBuf,
      left: Math.round(cx - IMG_SIZE / 2),
      top: Math.round(CARD_Y + 178),
    });
  }

  // Bottom section: Time Axis (おおむかし -> きょう -> みらい)
  const AXIS_Y = 1340;
  const AXIS_GAP = 18;
  const AXIS_W = Math.floor((GRID_W - AXIS_GAP * 7) / 8);
  const AXIS_H = 480;
  let axisSvg = '';

  for (let i = 0; i < AXIS.length; i++) {
    const a = AXIS[i];
    const x = PAD_X + i * (AXIS_W + AXIS_GAP);
    const cx = x + AXIS_W / 2;
    axisSvg += `
      <g>
        <rect x="${x}" y="${AXIS_Y + 80}" width="${AXIS_W}" height="${AXIS_H - 80}" rx="24" fill="${a.bg}" stroke="${a.color}" stroke-width="${a.label === 'きょう' ? 7 : 4}" />
        <text x="${cx}" y="${AXIS_Y + 230}" text-anchor="middle" font-family="${FONT_JA}" font-size="40" font-weight="900" fill="${a.color}">${a.label}</text>
        <text x="${cx}" y="${AXIS_Y + 295}" text-anchor="middle" font-family="${FONT_JA}" font-size="27" font-weight="800" fill="#334155">${a.sub}</text>
        ${i < AXIS.length - 1 ? `<text x="${x + AXIS_W + AXIS_GAP / 2}" y="${AXIS_Y + 280}" text-anchor="middle" font-family="${FONT_EN}" font-size="36" font-weight="900" fill="#94a3b8">→</text>` : ''}
      </g>
    `;
  }

  const baseSvg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="#fffbf2" />
      <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="32" fill="none" stroke="#0ea5e9" stroke-width="6" stroke-dasharray="18 12" opacity="0.55" />

      <!-- Header -->
      <rect x="${PAD_X}" y="60" width="${GRID_W}" height="150" rx="28" fill="#0284c7" />
      <text x="${PAD_X + 44}" y="138" font-family="${FONT_JA}" font-size="58" font-weight="900" fill="#ffffff">恐竜 ようび＆じかん表</text>
      <text x="${PAD_X + 46}" y="182" font-family="${FONT_JA}" font-size="27" font-weight="700" fill="#e0f2fe">7つのようび（にほんご・えいご）と「おおむかし〜きのう・きょう・あした〜みらい」をおぼえよう！</text>

      <rect x="${W - PAD_X - 420}" y="92" width="386" height="86" rx="20" fill="#ffffff" />
      <text x="${W - PAD_X - 227}" y="132" text-anchor="middle" font-family="${FONT_EN}" font-size="32" font-weight="900" fill="#0369a1">DINO-PORTAL</text>
      <text x="${W - PAD_X - 227}" y="162" text-anchor="middle" font-family="${FONT_JA}" font-size="20" font-weight="700" fill="#475569">親子でまなぶ恐竜ラボ</text>

      <!-- Section 1 Title -->
      <text x="${PAD_X}" y="272" font-family="${FONT_JA}" font-size="34" font-weight="900" fill="#1e293b">1しゅうかん（7つのようび）</text>
      ${daysSvg}

      <!-- Section 2 Title -->
      <text x="${PAD_X}" y="${AXIS_Y + 46}" font-family="${FONT_JA}" font-size="34" font-weight="900" fill="#1e293b">じかんのながれ（おおむかし → きょう → みらい）</text>
      ${axisSvg}

      <!-- Footer -->
      <text x="${W / 2}" y="${H - 44}" text-anchor="middle" font-family="${FONT_JA}" font-size="23" font-weight="700" fill="#64748b">
        © DINO-PORTAL 親子でまなぶ恐竜ラボ（https://dino-portal.com/learn/time/）｜ご家庭・保育園・幼稚園・学校での無料印刷OK
      </text>
    </svg>
  `);

  const composed = await sharp(baseSvg).composite(composites).jpeg({ quality: 92, mozjpeg: true }).toBuffer();
  const pdfBuf = buildPdfFromJpeg(composed, W, H, PDF_PT_W, PDF_PT_H);
  const pdfOut = path.join(OUT_PDF_DIR, 'dino-time-poster-a4.pdf');
  fs.writeFileSync(pdfOut, pdfBuf);

  const previewOut = path.join(OUT_IMG_DIR, 'dino-time-poster-preview.webp');
  await sharp(composed)
    .resize(1200, Math.round((1200 * H) / W))
    .webp({ quality: 86 })
    .toFile(previewOut);

  console.log(`Generated PDF: ${pdfOut} (${(pdfBuf.length / 1024).toFixed(1)} KB)`);
  console.log(`Generated Preview: ${previewOut}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
