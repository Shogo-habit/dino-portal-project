/**
 * 恐竜かず表 1〜100（A4ヨコ・日英ガイド付き）PDF ＆ Webプレビュー生成スクリプト
 * AI画像生成クオータ消費ゼロ（sharp＋SVG＋ピュアPDF 1.4エンコーダ）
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

const ROW_COLORS = [
  '#fef2f2', '#fff7ed', '#fefce8', '#f0fdf4', '#ecfeff',
  '#eff6ff', '#eef2ff', '#faf5ff', '#fdf2f8', '#f8fafc',
];
const ROW_ACCENTS = [
  '#ef4444', '#f97316', '#ca8a04', '#16a34a', '#0891b2',
  '#2563eb', '#4f46e5', '#9333ea', '#db2777', '#475569',
];

const EN_GUIDE = [
  ['1', 'One'], ['2', 'Two'], ['3', 'Three'], ['4', 'Four'], ['5', 'Five'],
  ['6', 'Six'], ['7', 'Seven'], ['8', 'Eight'], ['9', 'Nine'], ['10', 'Ten'],
  ['11', 'Eleven'], ['12', 'Twelve'], ['13', 'Thirteen'], ['14', 'Fourteen'], ['15', 'Fifteen'],
  ['16', 'Sixteen'], ['17', 'Seventeen'], ['18', 'Eighteen'], ['19', 'Nineteen'], ['20', 'Twenty'],
  ['30', 'Thirty'], ['40', 'Forty'], ['50', 'Fifty'], ['60', 'Sixty'], ['70', 'Seventy'],
  ['80', 'Eighty'], ['90', 'Ninety'], ['100', 'One hundred'],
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

async function main() {
  const FONT_JA = "'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  const FONT_EN = "'Helvetica Neue', Arial, sans-serif";

  const PAD_X = 76;
  const GRID_X = PAD_X;
  const GRID_Y = 250;
  const CELL_W = 198;
  const CELL_H = 158;
  const GAP = 12;

  let gridSvg = '';
  for (let n = 1; n <= 100; n++) {
    const row = Math.floor((n - 1) / 10);
    const col = (n - 1) % 10;
    const x = GRID_X + col * (CELL_W + GAP);
    const y = GRID_Y + row * (CELL_H + GAP);
    const isTen = n % 10 === 0;
    const bg = isTen ? ROW_ACCENTS[row] : ROW_COLORS[row];
    const stroke = ROW_ACCENTS[row];
    const txtColor = isTen ? '#ffffff' : '#1e293b';

    gridSvg += `
      <rect x="${x}" y="${y}" width="${CELL_W}" height="${CELL_H}" rx="20" fill="${bg}" stroke="${stroke}" stroke-width="${isTen ? 5 : 3}" />
      <text x="${x + CELL_W / 2}" y="${y + 106}" text-anchor="middle" font-family="${FONT_EN}" font-size="${n === 100 ? 64 : 74}" font-weight="900" fill="${txtColor}">${n}</text>
    `;
  }

  // Right sidebar: English Number Guide
  const SIDE_X = GRID_X + 10 * (CELL_W + GAP) + 28;
  const SIDE_W = W - PAD_X - SIDE_X;
  const SIDE_H = 10 * CELL_H + 9 * GAP;

  let guideRows = '';
  for (let i = 0; i < EN_GUIDE.length; i++) {
    const [num, en] = EN_GUIDE[i];
    const col = i < 14 ? 0 : 1;
    const row = i % 14;
    const gx = SIDE_X + 26 + col * ((SIDE_W - 52) / 2);
    const gy = GRID_Y + 126 + row * 108;
    guideRows += `
      <rect x="${gx}" y="${gy}" width="${(SIDE_W - 68) / 2}" height="90" rx="14" fill="#ffffff" stroke="#fed7aa" stroke-width="3" />
      <text x="${gx + 22}" y="${gy + 58}" font-family="${FONT_EN}" font-size="34" font-weight="900" fill="#ea580c">${num}</text>
      <text x="${gx + 96}" y="${gy + 56}" font-family="${FONT_EN}" font-size="${en.length > 9 ? 23 : 28}" font-weight="800" fill="#1e293b">${en}</text>
    `;
  }

  const svg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="#fffbf2" />
      <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="32" fill="none" stroke="#f97316" stroke-width="6" stroke-dasharray="18 12" opacity="0.55" />

      <!-- Header -->
      <rect x="${PAD_X}" y="58" width="${W - PAD_X * 2}" height="148" rx="28" fill="#ea580c" />
      <text x="${PAD_X + 44}" y="136" font-family="${FONT_JA}" font-size="58" font-weight="900" fill="#ffffff">恐竜かず表 1〜100（日英ガイド付き）</text>
      <text x="${PAD_X + 46}" y="180" font-family="${FONT_JA}" font-size="27" font-weight="700" fill="#ffedd5">10のまとまりごとに色分け！1から100まで指さしながら、日本語と英語でたのしくかぞえよう！</text>

      <rect x="${W - PAD_X - 420}" y="90" width="386" height="86" rx="20" fill="#ffffff" />
      <text x="${W - PAD_X - 227}" y="130" text-anchor="middle" font-family="${FONT_EN}" font-size="32" font-weight="900" fill="#c2410c">DINO-PORTAL</text>
      <text x="${W - PAD_X - 227}" y="160" text-anchor="middle" font-family="${FONT_JA}" font-size="20" font-weight="700" fill="#475569">親子でまなぶ恐竜ラボ</text>

      <!-- 1-100 Grid -->
      ${gridSvg}

      <!-- English Sidebar -->
      <rect x="${SIDE_X}" y="${GRID_Y}" width="${SIDE_W}" height="${SIDE_H}" rx="28" fill="#fff7ed" stroke="#fdba74" stroke-width="5" />
      <rect x="${SIDE_X + 24}" y="${GRID_Y + 24}" width="${SIDE_W - 48}" height="74" rx="18" fill="#ea580c" />
      <text x="${SIDE_X + SIDE_W / 2}" y="${GRID_Y + 72}" text-anchor="middle" font-family="${FONT_JA}" font-size="34" font-weight="900" fill="#ffffff">えいごのかず ガイド</text>
      ${guideRows}

      <!-- Footer -->
      <text x="${W / 2}" y="${H - 44}" text-anchor="middle" font-family="${FONT_JA}" font-size="23" font-weight="700" fill="#64748b">
        © DINO-PORTAL 親子でまなぶ恐竜ラボ（https://dino-portal.com/learn/numbers/）｜ご家庭・保育園・幼稚園・学校での無料印刷OK
      </text>
    </svg>
  `);

  const jpegBuf = await sharp(svg).jpeg({ quality: 92, mozjpeg: true }).toBuffer();
  const pdfBuf = buildPdfFromJpeg(jpegBuf, W, H, PDF_PT_W, PDF_PT_H);
  const pdfOut = path.join(OUT_PDF_DIR, 'dino-numbers-poster-a4.pdf');
  fs.writeFileSync(pdfOut, pdfBuf);

  const previewOut = path.join(OUT_IMG_DIR, 'dino-numbers-poster-preview.webp');
  await sharp(jpegBuf)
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
