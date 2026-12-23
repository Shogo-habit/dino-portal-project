/**
 * 恐竜とけい れんしゅうプリント（A4ヨコ・8問＋こたえ付き）PDF ＆ Webプレビュー生成スクリプト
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

const PROBLEMS = [
  { num: 1, level: 'ちょうど', h: 3, m: 0, ans: '3じ' },
  { num: 2, level: 'ちょうど', h: 8, m: 0, ans: '8じ' },
  { num: 3, level: 'はん', h: 7, m: 30, ans: '7じ30ぷん' },
  { num: 4, level: 'はん', h: 10, m: 30, ans: '10じ30ぷん' },
  { num: 5, level: '5ふんきざみ', h: 1, m: 15, ans: '1じ15ふん' },
  { num: 6, level: '5ふんきざみ', h: 4, m: 45, ans: '4じ45ふん' },
  { num: 7, level: '5ふんきざみ', h: 6, m: 20, ans: '6じ20ぷん' },
  { num: 8, level: '5ふんきざみ', h: 11, m: 50, ans: '11じ50ぷん' },
];

function buildPdfFromJpeg(jpegBuffer, imgW, imgH, pageW, pageH) {
  const objects = [];
  const addObj = (content) => {
    objects.push(content);
    return objects.length;
  };
  addObj('<< /Type /Catalog /Pages 2 0 R >>');
  addObj('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  addObj(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
      `/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`
  );
  const imgHeader = Buffer.from(
    `<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} ` +
      `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBuffer.length} >>\nstream\n`,
    'ascii'
  );
  const imgFooter = Buffer.from('\nendstream', 'ascii');
  objects.push(Buffer.concat([imgHeader, jpegBuffer, imgFooter]));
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
  for (let i = 1; i <= objects.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  xref += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  chunks.push(Buffer.from(xref, 'ascii'));
  return Buffer.concat(chunks);
}

function renderClockSvg(cx, cy, r, h, m) {
  const FONT_EN = "'Helvetica Neue', Arial, sans-serif";
  let out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#0284c7" stroke-width="10" />`;
  out += `<circle cx="${cx}" cy="${cy}" r="${r - 12}" fill="#fffdf7" stroke="#e2e8f0" stroke-width="3" />`;

  for (let i = 0; i < 60; i++) {
    const ang = (i * 6 * Math.PI) / 180;
    const isHour = i % 5 === 0;
    const r1 = isHour ? r - 38 : r - 28;
    const r2 = r - 18;
    const x1 = cx + r1 * Math.sin(ang);
    const y1 = cy - r1 * Math.cos(ang);
    const x2 = cx + r2 * Math.sin(ang);
    const y2 = cy - r2 * Math.cos(ang);
    out += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isHour ? '#334155' : '#cbd5e1'}" stroke-width="${isHour ? 5 : 2}" stroke-linecap="round" />`;
  }

  for (let i = 0; i < 12; i++) {
    const ang = (i * 30 * Math.PI) / 180;
    const nx = cx + (r - 66) * Math.sin(ang);
    const ny = cy - (r - 66) * Math.cos(ang) + 14;
    out += `<text x="${nx.toFixed(1)}" y="${ny.toFixed(1)}" text-anchor="middle" font-family="${FONT_EN}" font-size="38" font-weight="900" fill="#1e293b">${i === 0 ? 12 : i}</text>`;
  }

  const minAngle = m * 6;
  const hourAngle = ((h % 12) + m / 60) * 30;
  // Hour hand (red)
  out += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r * 0.48}" stroke="#ef4444" stroke-width="16" stroke-linecap="round" transform="rotate(${hourAngle} ${cx} ${cy})" />`;
  // Minute hand (blue)
  out += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r * 0.72}" stroke="#0284c7" stroke-width="10" stroke-linecap="round" transform="rotate(${minAngle} ${cx} ${cy})" />`;
  out += `<circle cx="${cx}" cy="${cy}" r="14" fill="#1e293b" stroke="#ffffff" stroke-width="4" />`;
  return out;
}

async function main() {
  const FONT_JA = "'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  const FONT_EN = "'Helvetica Neue', Arial, sans-serif";

  const PAD_X = 90;
  const COLS = 4;
  const ROWS = 2;
  const GAP_X = 40;
  const GAP_Y = 38;
  const TOP_Y = 310;
  const GRID_W = W - PAD_X * 2;
  const CARD_W = Math.floor((GRID_W - GAP_X * (COLS - 1)) / COLS);
  const CARD_H = 760;

  let cardsSvg = '';
  for (let i = 0; i < PROBLEMS.length; i++) {
    const p = PROBLEMS[i];
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = PAD_X + col * (CARD_W + GAP_X);
    const y = TOP_Y + row * (CARD_H + GAP_Y);
    const cx = x + CARD_W / 2;
    const cy = y + 310;

    cardsSvg += `
      <g>
        <rect x="${x}" y="${y}" width="${CARD_W}" height="${CARD_H}" rx="28" fill="#ffffff" stroke="#cbd5e1" stroke-width="4" />
        <rect x="${x + 24}" y="${y + 24}" width="84" height="52" rx="14" fill="#0284c7" />
        <text x="${x + 66}" y="${y + 60}" text-anchor="middle" font-family="${FONT_EN}" font-size="32" font-weight="900" fill="#ffffff">(${p.num})</text>
        <rect x="${x + 120}" y="${y + 28}" width="180" height="44" rx="22" fill="#e0f2fe" />
        <text x="${x + 210}" y="${y + 58}" text-anchor="middle" font-family="${FONT_JA}" font-size="24" font-weight="800" fill="#0369a1">${p.level}</text>
        ${renderClockSvg(cx, cy, 210, p.h, p.m)}
        <!-- Answer Boxes -->
        <rect x="${x + 56}" y="${y + 575}" width="150" height="115" rx="18" fill="#fffdf7" stroke="#94a3b8" stroke-width="4" />
        <text x="${x + 235}" y="${y + 655}" font-family="${FONT_JA}" font-size="44" font-weight="900" fill="#1e293b">じ</text>
        <rect x="${x + 305}" y="${y + 575}" width="170" height="115" rx="18" fill="#fffdf7" stroke="#94a3b8" stroke-width="4" />
        <text x="${x + 500}" y="${y + 655}" font-family="${FONT_JA}" font-size="44" font-weight="900" fill="#1e293b">ふん</text>
      </g>
    `;
  }

  const answerKey = PROBLEMS.map((p) => `(${p.num}) ${p.ans}`).join('  ／  ');

  const svg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="#ffffff" />
      <rect x="34" y="34" width="${W - 68}" height="${H - 68}" rx="32" fill="none" stroke="#38bdf8" stroke-width="6" />

      <!-- Header -->
      <rect x="${PAD_X}" y="64" width="${GRID_W}" height="150" rx="28" fill="#0284c7" />
      <text x="${PAD_X + 42}" y="138" font-family="${FONT_JA}" font-size="58" font-weight="900" fill="#ffffff">恐竜とけい れんしゅうプリント</text>
      <text x="${PAD_X + 46}" y="182" font-family="${FONT_JA}" font-size="27" font-weight="700" fill="#e0f2fe">赤い みじかいはり＝「じ」、青い ながいはり＝「ふん」を みて こたえを かこう！</text>

      <!-- Name box -->
      <rect x="${W - PAD_X - 660}" y="94" width="620" height="90" rx="18" fill="#ffffff" />
      <text x="${W - PAD_X - 630}" y="150" font-family="${FONT_JA}" font-size="30" font-weight="800" fill="#64748b">なまえ：</text>

      <!-- Legend bar -->
      <text x="${PAD_X + 10}" y="274" font-family="${FONT_JA}" font-size="28" font-weight="800" fill="#334155">
        ★ ヒント：ながいはりが 12 のときは「00（ちょうど）」、6 のときは「30（はん）」だよ！
      </text>

      ${cardsSvg}

      <!-- Footer & Answer Key -->
      <text x="${PAD_X}" y="${H - 96}" font-family="${FONT_JA}" font-size="22" font-weight="700" fill="#64748b">
        【こたえ】 ${answerKey}
      </text>
      <text x="${W / 2}" y="${H - 48}" text-anchor="middle" font-family="${FONT_JA}" font-size="22" font-weight="700" fill="#94a3b8">
        © DINO-PORTAL 親子でまなぶ恐竜ラボ（https://dino-portal.com/learn/clock/）｜ご家庭・保育園・幼稚園・学校での無料印刷OK
      </text>
    </svg>
  `);

  const jpegBuf = await sharp(svg).jpeg({ quality: 92, mozjpeg: true }).toBuffer();
  const pdfBuf = buildPdfFromJpeg(jpegBuf, W, H, PDF_PT_W, PDF_PT_H);
  const pdfOut = path.join(OUT_PDF_DIR, 'dino-clock-worksheet-a4.pdf');
  fs.writeFileSync(pdfOut, pdfBuf);

  const previewOut = path.join(OUT_IMG_DIR, 'dino-clock-worksheet-preview.webp');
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
