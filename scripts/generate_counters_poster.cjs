/**
 * 恐竜 かぞえかた表（助数詞：匹・頭・個・枚・本・人 / A4ヨコ）PDF ＆ Webプレビュー生成スクリプト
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

const GROUPS = [
  {
    title: '匹（ひき）',
    target: 'ちいさな恐竜・どうぶつ',
    color: '#16a34a',
    bg: '#f0fdf4',
    items: [
      ['1匹', 'いっぴき', true], ['2匹', 'にひき', false], ['3匹', 'さんびき', true],
      ['4匹', 'よんひき', false], ['5匹', 'ごひき', false], ['6匹', 'ろっぴき', true],
      ['7匹', 'ななひき', false], ['8匹', 'はっぴき', true], ['9匹', 'きゅうひき', false], ['10匹', 'じゅっぴき', true],
    ],
  },
  {
    title: '頭（とう）',
    target: 'おおきな恐竜・ゾウ',
    color: '#0284c7',
    bg: '#f0f9ff',
    items: [
      ['1頭', 'いっとう', true], ['2頭', 'にとう', false], ['3頭', 'さんとう', false],
      ['4頭', 'よんとう', false], ['5頭', 'ごとう', false], ['6頭', 'ろくとう', false],
      ['7頭', 'ななとう', false], ['8頭', 'はっとう', true], ['9頭', 'きゅうとう', false], ['10頭', 'じゅっとう', true],
    ],
  },
  {
    title: '個（こ）',
    target: '恐竜のたまご・まるい物',
    color: '#ea580c',
    bg: '#fff7ed',
    items: [
      ['1個', 'いっこ', true], ['2個', 'にこ', false], ['3個', 'さんこ', false],
      ['4個', 'よんこ', false], ['5個', 'ごこ', false], ['6個', 'ろっこ', true],
      ['7個', 'ななこ', false], ['8個', 'はっこ', true], ['9個', 'きゅうこ', false], ['10個', 'じゅっこ', true],
    ],
  },
  {
    title: '枚（まい）',
    target: 'はっぱ・うろこ・カード',
    color: '#15803d',
    bg: '#ecfdf5',
    items: [
      ['1枚', 'いちまい', false], ['2枚', 'にまい', false], ['3枚', 'さんまい', false],
      ['4枚', 'よんまい', false], ['5枚', 'ごまい', false], ['6枚', 'ろくまい', false],
      ['7枚', 'ななまい', false], ['8枚', 'はちまい', false], ['9枚', 'きゅうまい', false], ['10枚', 'じゅうまい', false],
    ],
  },
  {
    title: '本（ほん）',
    target: '恐竜の歯・ツメ・ツノ',
    color: '#7c3aed',
    bg: '#f5f3ff',
    items: [
      ['1本', 'いっぽん', true], ['2本', 'にほん', false], ['3本', 'さんぼん', true],
      ['4本', 'よんほん', false], ['5本', 'ごほん', false], ['6本', 'ろっぽん', true],
      ['7本', 'ななほん', false], ['8本', 'はっぽん', true], ['9本', 'きゅうほん', false], ['10本', 'じゅっぽん', true],
    ],
  },
  {
    title: '人（にん）',
    target: '恐竜はかせ・ひと',
    color: '#db2777',
    bg: '#fdf2f8',
    items: [
      ['1人', 'ひとり', true], ['2人', 'ふたり', true], ['3人', 'さんにん', false],
      ['4人', 'よにん', true], ['5人', 'ごにん', false], ['6人', 'ろくにん', false],
      ['7人', 'ななにん', false], ['8人', 'はちにん', false], ['9人', 'きゅうにん', false], ['10人', 'じゅうにん', false],
    ],
  },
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
  const GRID_W = W - PAD_X * 2;
  const GAP_X = 28;
  const GAP_Y = 28;
  const CARD_W = Math.floor((GRID_W - GAP_X * 2) / 3);
  const CARD_H = 820;
  const TOP_Y = 260;

  let cardsSvg = '';
  for (let i = 0; i < GROUPS.length; i++) {
    const g = GROUPS[i];
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = PAD_X + col * (CARD_W + GAP_X);
    const y = TOP_Y + row * (CARD_H + GAP_Y);

    let rowsSvg = '';
    for (let j = 0; j < g.items.length; j++) {
      const [kanji, read, special] = g.items[j];
      const ic = j < 5 ? 0 : 1;
      const ir = j % 5;
      const rx = x + 28 + ic * ((CARD_W - 72) / 2 + 16);
      const ry = y + 178 + ir * 120;
      const rw = (CARD_W - 72) / 2;

      rowsSvg += `
        <rect x="${rx}" y="${ry}" width="${rw}" height="104" rx="16" fill="${special ? '#fef3c7' : '#ffffff'}" stroke="${special ? '#f59e0b' : '#e2e8f0'}" stroke-width="${special ? 4 : 3}" />
        <text x="${rx + 26}" y="${ry + 66}" font-family="${FONT_JA}" font-size="36" font-weight="900" fill="${g.color}">${kanji}</text>
        <text x="${rx + 150}" y="${ry + 66}" font-family="${FONT_JA}" font-size="34" font-weight="900" fill="${special ? '#b45309' : '#1e293b'}">${read}</text>
      `;
    }

    cardsSvg += `
      <g>
        <rect x="${x}" y="${y}" width="${CARD_W}" height="${CARD_H}" rx="28" fill="${g.bg}" stroke="${g.color}" stroke-width="5" />
        <rect x="${x + 24}" y="${y + 24}" width="${CARD_W - 48}" height="126" rx="20" fill="${g.color}" />
        <text x="${x + 52}" y="${y + 88}" font-family="${FONT_JA}" font-size="48" font-weight="900" fill="#ffffff">${g.title}</text>
        <text x="${x + 54}" y="${y + 130}" font-family="${FONT_JA}" font-size="25" font-weight="700" fill="#ffffff" opacity="0.92">${g.target}</text>
        ${rowsSvg}
      </g>
    `;
  }

  const svg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="#fffbf2" />
      <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="32" fill="none" stroke="#16a34a" stroke-width="6" stroke-dasharray="18 12" opacity="0.55" />

      <!-- Header -->
      <rect x="${PAD_X}" y="58" width="${GRID_W}" height="148" rx="28" fill="#16a34a" />
      <text x="${PAD_X + 44}" y="136" font-family="${FONT_JA}" font-size="56" font-weight="900" fill="#ffffff">恐竜 かぞえかた表（匹・頭・個・枚・本・人）</text>
      <text x="${PAD_X + 46}" y="180" font-family="${FONT_JA}" font-size="26" font-weight="700" fill="#dcfce7">きいろい枠は 読みかたが かわる ポイントだよ！声にだして たのしく おぼえよう！</text>

      <rect x="${W - PAD_X - 420}" y="90" width="386" height="86" rx="20" fill="#ffffff" />
      <text x="${W - PAD_X - 227}" y="130" text-anchor="middle" font-family="${FONT_EN}" font-size="32" font-weight="900" fill="#15803d">DINO-PORTAL</text>
      <text x="${W - PAD_X - 227}" y="160" text-anchor="middle" font-family="${FONT_JA}" font-size="20" font-weight="700" fill="#475569">親子でまなぶ恐竜ラボ</text>

      ${cardsSvg}

      <!-- Footer -->
      <text x="${W / 2}" y="${H - 44}" text-anchor="middle" font-family="${FONT_JA}" font-size="23" font-weight="700" fill="#64748b">
        © DINO-PORTAL 親子でまなぶ恐竜ラボ（https://dino-portal.com/learn/counters/）｜ご家庭・保育園・幼稚園・学校での無料印刷OK
      </text>
    </svg>
  `);

  const jpegBuf = await sharp(svg).jpeg({ quality: 92, mozjpeg: true }).toBuffer();
  const pdfBuf = buildPdfFromJpeg(jpegBuf, W, H, PDF_PT_W, PDF_PT_H);
  const pdfOut = path.join(OUT_PDF_DIR, 'dino-counters-poster-a4.pdf');
  fs.writeFileSync(pdfOut, pdfBuf);

  const previewOut = path.join(OUT_IMG_DIR, 'dino-counters-poster-preview.webp');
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
