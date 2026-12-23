/**
 * 恐竜ABC アルファベット表（A4ヨコ・フルカラー）PDF ＆ Webプレビュー画像 生成スクリプト
 * AI画像生成クオータ消費ゼロ（既存図鑑WebP＋sharp＋ピュアPDF 1.4エンコーダ）
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const ROOT = process.cwd();
const OUT_PDF_DIR = path.join(ROOT, 'public/downloads/learn');
const OUT_IMG_DIR = path.join(ROOT, 'public/images/learn');
fs.mkdirSync(OUT_PDF_DIR, { recursive: true });
fs.mkdirSync(OUT_IMG_DIR, { recursive: true });

// A4 Landscape (297mm x 210mm) at 254 DPI -> 2970 x 2100 px
const W = 2970;
const H = 2100;
const PDF_PT_W = 841.89; // A4 landscape points
const PDF_PT_H = 595.28;

const ABC_ITEMS = [
  { letter: 'A', id: 'ankylosaurus', en: 'Ankylosaurus', ja: 'アンキロサウルス', color: '#ef4444' },
  { letter: 'B', id: 'brachiosaurus', en: 'Brachiosaurus', ja: 'ブラキオサウルス', color: '#f97316' },
  { letter: 'C', id: 'carnotaurus', en: 'Carnotaurus', ja: 'カルノタウルス', color: '#eab308' },
  { letter: 'D', id: 'diplodocus', en: 'Diplodocus', ja: 'ディプロドクス', color: '#22c55e' },
  { letter: 'E', id: 'edmontosaurus', en: 'Edmontosaurus', ja: 'エドモントサウルス', color: '#14b8a6' },
  { letter: 'F', id: 'fukuiraptor', en: 'Fukuiraptor', ja: 'フクイラプトル', color: '#0ea5e9' },
  { letter: 'G', id: 'giganotosaurus', en: 'Giganotosaurus', ja: 'ギガノトサウルス', color: '#3b82f6' },
  { letter: 'H', id: 'herrerasaurus', en: 'Herrerasaurus', ja: 'ヘレラサウルス', color: '#6366f1' },
  { letter: 'I', id: 'iguanodon', en: 'Iguanodon', ja: 'イグアノドン', color: '#8b5cf6' },
  { letter: 'J', id: 'jobaria', en: 'Jobaria', ja: 'ジョバリア', color: '#ec4899' },
  { letter: 'K', id: 'kamuysaurus', en: 'Kamuysaurus', ja: 'カムイサウルス', color: '#f43f5e' },
  { letter: 'L', id: 'lambeosaurus', en: 'Lambeosaurus', ja: 'ランベオサウルス', color: '#ef4444' },
  { letter: 'M', id: 'maiasaura', en: 'Maiasaura', ja: 'マイアサウラ', color: '#f97316' },
  { letter: 'N', id: 'nigersaurus', en: 'Nigersaurus', ja: 'ニジェールサウルス', color: '#eab308' },
  { letter: 'O', id: 'oviraptor', en: 'Oviraptor', ja: 'オヴィラプトル', color: '#22c55e' },
  { letter: 'P', id: 'parasaurolophus', en: 'Parasaurolophus', ja: 'パラサウロロフス', color: '#14b8a6' },
  { letter: 'Q', id: 'quetzalcoatlus', en: 'Quetzalcoatlus', ja: 'ケツァルコアトルス', color: '#0ea5e9' },
  { letter: 'R', id: 'regaliceratops', en: 'Regaliceratops', ja: 'レガリケラトプス', color: '#3b82f6' },
  { letter: 'S', id: 'stegosaurus', en: 'Stegosaurus', ja: 'ステゴサウルス', color: '#6366f1' },
  { letter: 'T', id: 'tyrannosaurus', en: 'Tyrannosaurus', ja: 'ティラノサウルス', color: '#8b5cf6' },
  { letter: 'U', id: 'utahraptor', en: 'Utahraptor', ja: 'ユタラプトル', color: '#ec4899' },
  { letter: 'V', id: 'velociraptor', en: 'Velociraptor', ja: 'ヴェロキラプトル', color: '#f43f5e' },
  { letter: 'W', id: 'wuerhosaurus', en: 'Wuerhosaurus', ja: 'ウエルホサウルス', color: '#ef4444' },
  { letter: 'X', id: 'xenoceratops', en: 'Xenoceratops', ja: 'クセノケラトプス', color: '#f97316' },
  { letter: 'Y', id: 'yutyrannus', en: 'Yutyrannus', ja: 'ユティラヌス', color: '#eab308' },
  { letter: 'Z', id: 'zuul', en: 'Zuul', ja: 'ズール', color: '#22c55e' },
];

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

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
    const header = Buffer.from(`${i + 1} 0 obj\n`, 'ascii');
    const body = Buffer.isBuffer(objects[i]) ? objects[i] : Buffer.from(objects[i], 'ascii');
    const footer = Buffer.from('\nendobj\n', 'ascii');
    const full = Buffer.concat([header, body, footer]);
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
  const PAD_X = 72;
  const HEADER_H = 220;
  const FOOTER_H = 64;
  const COLS = 7;
  const ROWS = 4;
  const GAP_X = 24;
  const GAP_Y = 22;

  const gridW = W - PAD_X * 2;
  const gridH = H - HEADER_H - FOOTER_H - 20;
  const cardW = Math.floor((gridW - GAP_X * (COLS - 1)) / COLS);
  const cardH = Math.floor((gridH - GAP_Y * (ROWS - 1)) / ROWS);
  const imgSize = 232;

  const FONT_JA = "'Hiragino Maru Gothic ProN', 'Hiragino Sans', 'Yu Gothic', sans-serif";
  const FONT_EN = "'Helvetica Neue', 'Arial Rounded MT Bold', Arial, sans-serif";

  let cardsSvg = '';
  const composites = [];

  for (let i = 0; i < ABC_ITEMS.length; i++) {
    const item = ABC_ITEMS[i];
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = PAD_X + col * (cardW + GAP_X);
    const y = HEADER_H + row * (cardH + GAP_Y);

    // Card frame & header accent
    cardsSvg += `
      <g>
        <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="24" fill="#ffffff" stroke="#e5dcc9" stroke-width="4" />
        <rect x="${x}" y="${y}" width="${cardW}" height="14" rx="7" fill="${item.color}" />
        <rect x="${x + 18}" y="${y + 26}" width="118" height="62" rx="16" fill="${item.color}" />
        <text x="${x + 77}" y="${y + 72}" text-anchor="middle" font-family="${FONT_EN}" font-size="44" font-weight="900" fill="#ffffff">${item.letter} ${item.letter.toLowerCase()}</text>
        <text x="${x + cardW / 2}" y="${y + cardH - 54}" text-anchor="middle" font-family="${FONT_EN}" font-size="28" font-weight="800" fill="#1e293b">
          <tspan fill="${item.color}" font-size="32">${esc(item.en[0])}</tspan>${esc(item.en.slice(1))}
        </text>
        <text x="${x + cardW / 2}" y="${y + cardH - 20}" text-anchor="middle" font-family="${FONT_JA}" font-size="23" font-weight="700" fill="#475569">${esc(item.ja)}</text>
      </g>
    `;

    // Dino thumbnail (read actual image path from dinosaur markdown frontmatter)
    const mdText = fs.readFileSync(path.join(ROOT, 'src/content/dinosaurs', `${item.id}.md`), 'utf8');
    const relImg = (mdText.match(/^image:\s*"?([^"\n]+)"?/m) || [])[1];
    const imgPath = path.join(ROOT, 'public', relImg);
    const thumbBuf = await createRoundedThumb(imgPath, imgSize, 20);
    composites.push({
      input: thumbBuf,
      left: Math.round(x + (cardW - imgSize) / 2),
      top: Math.round(y + 98),
    });
  }

  // Bottom-right merged info card (slots 26 & 27)
  const infoX = PAD_X + 5 * (cardW + GAP_X);
  const infoY = HEADER_H + 3 * (cardH + GAP_Y);
  const infoW = cardW * 2 + GAP_X;
  const infoH = cardH;

  cardsSvg += `
    <g>
      <rect x="${infoX}" y="${infoY}" width="${infoW}" height="${infoH}" rx="24" fill="#ecfdf5" stroke="#86efac" stroke-width="5" />
      <rect x="${infoX + 28}" y="${infoY + 28}" width="260" height="44" rx="22" fill="#16a34a" />
      <text x="${infoX + 158}" y="${infoY + 58}" text-anchor="middle" font-family="${FONT_JA}" font-size="24" font-weight="800" fill="#ffffff">親子でまなぶ恐竜ラボ</text>
      <text x="${infoX + 32}" y="${infoY + 130}" font-family="${FONT_JA}" font-size="34" font-weight="900" fill="#14532d">えいごの はつおんも</text>
      <text x="${infoX + 32}" y="${infoY + 178}" font-family="${FONT_JA}" font-size="34" font-weight="900" fill="#14532d">Webできけるよ！</text>
      <text x="${infoX + 32}" y="${infoY + 236}" font-family="${FONT_JA}" font-size="24" font-weight="700" fill="#334155">4たくクイズ＆400種の恐竜図鑑も無料！</text>
      <rect x="${infoX + 28}" y="${infoY + infoH - 96}" width="${infoW - 56}" height="64" rx="16" fill="#ffffff" stroke="#bbf7d0" stroke-width="3" />
      <text x="${infoX + infoW / 2}" y="${infoY + infoH - 54}" text-anchor="middle" font-family="${FONT_EN}" font-size="30" font-weight="800" fill="#15803d">https://dino-portal.com/learn/abc/</text>
    </g>
  `;

  const baseSvg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="#fffbf2" />
      <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="32" fill="none" stroke="#f59e0b" stroke-width="6" stroke-dasharray="18 12" opacity="0.55" />

      <!-- Header -->
      <rect x="${PAD_X}" y="54" width="${gridW}" height="136" rx="28" fill="#16a34a" />
      <text x="${PAD_X + 42}" y="128" font-family="${FONT_JA}" font-size="60" font-weight="900" fill="#ffffff">恐竜ABC アルファベット表</text>
      <text x="${PAD_X + 46}" y="168" font-family="${FONT_JA}" font-size="26" font-weight="700" fill="#dcfce7">AからZまで 26とうの きょうりゅうといっしょに えいごを たのしく おぼえよう！</text>

      <rect x="${W - PAD_X - 420}" y="82" width="386" height="80" rx="20" fill="#ffffff" />
      <text x="${W - PAD_X - 227}" y="120" text-anchor="middle" font-family="${FONT_EN}" font-size="32" font-weight="900" fill="#15803d">DINO-PORTAL</text>
      <text x="${W - PAD_X - 227}" y="150" text-anchor="middle" font-family="${FONT_JA}" font-size="20" font-weight="700" fill="#475569">400種のデジタル恐竜図鑑</text>

      <!-- Cards -->
      ${cardsSvg}

      <!-- Footer -->
      <text x="${W / 2}" y="${H - 36}" text-anchor="middle" font-family="${FONT_JA}" font-size="22" font-weight="700" fill="#64748b">
        © DINO-PORTAL 親子でまなぶ恐竜ラボ（https://dino-portal.com/learn/）｜ご家庭・保育園・幼稚園・学校での無料印刷OK
      </text>
    </svg>
  `);

  const composed = await sharp(baseSvg)
    .composite(composites)
    .jpeg({ quality: 92, mozjpeg: true })
    .toBuffer();

  // Save PDF
  const pdfBuf = buildPdfFromJpeg(composed, W, H, PDF_PT_W, PDF_PT_H);
  const pdfOut = path.join(OUT_PDF_DIR, 'dino-abc-poster-a4.pdf');
  fs.writeFileSync(pdfOut, pdfBuf);

  // Save Web Preview WebP
  const previewOut = path.join(OUT_IMG_DIR, 'dino-abc-poster-preview.webp');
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
