/**
 * せかいの国×代表恐竜ポスター（A4ヨコ・7大陸12か国）PDF ＆ Webプレビュー生成スクリプト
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

const COUNTRIES = [
  { ja: 'アメリカ', en: 'United States', cont: '北アメリカ', dino: 'ティラノサウルス', id: 'tyrannosaurus', color: '#ef4444' },
  { ja: 'カナダ', en: 'Canada', cont: '北アメリカ', dino: 'エドモントサウルス', id: 'edmontosaurus', color: '#dc2626' },
  { ja: '日本', en: 'Japan', cont: 'アジア', dino: 'フクイラプトル', id: 'fukuiraptor', color: '#e11d48' },
  { ja: 'モンゴル', en: 'Mongolia', cont: 'アジア', dino: 'ヴェロキラプトル', id: 'velociraptor', color: '#0284c7' },
  { ja: '中国', en: 'China', cont: 'アジア', dino: 'ユティラヌス', id: 'yutyrannus', color: '#ea580c' },
  { ja: 'アルゼンチン', en: 'Argentina', cont: '南アメリカ', dino: 'アルゼンチノサウルス', id: 'argentinosaurus', color: '#0ea5e9' },
  { ja: 'イギリス', en: 'United Kingdom', cont: 'ヨーロッパ', dino: 'イグアノドン', id: 'iguanodon', color: '#2563eb' },
  { ja: 'ドイツ', en: 'Germany', cont: 'ヨーロッパ', dino: '始祖鳥', id: 'archaeopteryx', color: '#ca8a04' },
  { ja: 'モロッコ', en: 'Morocco', cont: 'アフリカ', dino: 'スピノサウルス', id: 'spinosaurus', color: '#16a34a' },
  { ja: 'タンザニア', en: 'Tanzania', cont: 'アフリカ', dino: 'ブラキオサウルス', id: 'brachiosaurus', color: '#15803d' },
  { ja: 'オーストラリア', en: 'Australia', cont: 'オセアニア', dino: 'ムッタブラサウルス', id: 'muttaburrasaurus', color: '#7c3aed' },
  { ja: '南極大陸', en: 'Antarctica', cont: '南極', dino: 'クリオロフォサウルス', id: 'cryolophosaurus', color: '#0891b2' },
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

  const PAD_X = 76;
  const GRID_W = W - PAD_X * 2;
  const COLS = 4;
  const ROWS = 3;
  const GAP_X = 28;
  const GAP_Y = 26;
  const TOP_Y = 250;
  const CARD_W = Math.floor((GRID_W - GAP_X * (COLS - 1)) / COLS);
  const CARD_H = 540;
  const IMG_SIZE = 280;

  let cardsSvg = '';
  const composites = [];

  for (let i = 0; i < COUNTRIES.length; i++) {
    const c = COUNTRIES[i];
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = PAD_X + col * (CARD_W + GAP_X);
    const y = TOP_Y + row * (CARD_H + GAP_Y);

    cardsSvg += `
      <g>
        <rect x="${x}" y="${y}" width="${CARD_W}" height="${CARD_H}" rx="28" fill="#ffffff" stroke="#e2d9c8" stroke-width="4" />
        <rect x="${x}" y="${y}" width="${CARD_W}" height="16" rx="8" fill="${c.color}" />
        <rect x="${x + 24}" y="${y + 34}" width="180" height="44" rx="22" fill="${c.color}" />
        <text x="${x + 114}" y="${y + 64}" text-anchor="middle" font-family="${FONT_JA}" font-size="24" font-weight="800" fill="#ffffff">${c.cont}</text>

        <text x="${x + 28}" y="${y + 140}" font-family="${FONT_JA}" font-size="44" font-weight="900" fill="#1e293b">${c.ja}</text>
        <text x="${x + 28}" y="${y + 180}" font-family="${FONT_EN}" font-size="26" font-weight="800" fill="#64748b">${c.en}</text>

        <rect x="${x + 24}" y="${y + CARD_H - 110}" width="${CARD_W - 48}" height="82" rx="16" fill="#f8fafc" stroke="#e2e8f0" stroke-width="3" />
        <text x="${x + 42}" y="${y + CARD_H - 58}" font-family="${FONT_JA}" font-size="30" font-weight="900" fill="${c.color}">${c.dino}</text>
      </g>
    `;

    const mdText = fs.readFileSync(path.join(ROOT, 'src/content/dinosaurs', `${c.id}.md`), 'utf8');
    const relImg = (mdText.match(/^image:\s*"?([^"\n]+)"?/m) || [])[1];
    const thumbBuf = await createRoundedThumb(path.join(ROOT, 'public', relImg), IMG_SIZE, 22);
    composites.push({
      input: thumbBuf,
      left: Math.round(x + CARD_W - IMG_SIZE - 28),
      top: Math.round(y + 124),
    });
  }

  const baseSvg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="#fffbf2" />
      <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="32" fill="none" stroke="#7c3aed" stroke-width="6" stroke-dasharray="18 12" opacity="0.55" />

      <!-- Header -->
      <rect x="${PAD_X}" y="58" width="${GRID_W}" height="148" rx="28" fill="#7c3aed" />
      <text x="${PAD_X + 44}" y="136" font-family="${FONT_JA}" font-size="56" font-weight="900" fill="#ffffff">せかいの国×代表恐竜ポスター（7大陸12か国）</text>
      <text x="${PAD_X + 46}" y="180" font-family="${FONT_JA}" font-size="26" font-weight="700" fill="#ede9fe">恐竜が見つかった国と大陸を、日本語と英語でたのしく覚えよう！</text>

      <rect x="${W - PAD_X - 420}" y="90" width="386" height="86" rx="20" fill="#ffffff" />
      <text x="${W - PAD_X - 227}" y="130" text-anchor="middle" font-family="${FONT_EN}" font-size="32" font-weight="900" fill="#6d28d9">DINO-PORTAL</text>
      <text x="${W - PAD_X - 227}" y="160" text-anchor="middle" font-family="${FONT_JA}" font-size="20" font-weight="700" fill="#475569">親子でまなぶ恐竜ラボ</text>

      ${cardsSvg}

      <!-- Footer -->
      <text x="${W / 2}" y="${H - 44}" text-anchor="middle" font-family="${FONT_JA}" font-size="23" font-weight="700" fill="#64748b">
        © DINO-PORTAL 親子でまなぶ恐竜ラボ（https://dino-portal.com/learn/world/）｜ご家庭・保育園・幼稚園・学校での無料印刷OK
      </text>
    </svg>
  `);

  const composed = await sharp(baseSvg).composite(composites).jpeg({ quality: 92, mozjpeg: true }).toBuffer();
  const pdfBuf = buildPdfFromJpeg(composed, W, H, PDF_PT_W, PDF_PT_H);
  const pdfOut = path.join(OUT_PDF_DIR, 'dino-world-poster-a4.pdf');
  fs.writeFileSync(pdfOut, pdfBuf);

  const previewOut = path.join(OUT_IMG_DIR, 'dino-world-poster-preview.webp');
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
