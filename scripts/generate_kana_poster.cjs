/**
 * 恐竜あいうえお表（A4ヨコ・ひらがな＆カタカナ全46文字）PDF ＆ Webプレビュー生成スクリプト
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

// 10 columns (わ〜あ from right to left, standard Japanese gojuon chart order!)
const COLS = [
  { color: '#ec4899', cells: [['わ', 'ワ', 'ワカヤマソウリュウ'], null, ['を', 'ヲ', 'かせきをほる'], null, ['ん', 'ン', 'イグアノドン']] },
  { color: '#8b5cf6', cells: [['ら', 'ラ', 'ランベオサウルス'], ['り', 'リ', 'リードシクティス'], ['る', 'ル', 'ルーフェンゴサウルス'], ['れ', 'レ', 'レガリケラトプス'], ['ろ', 'ロ', 'ロキケラトプス']] },
  { color: '#6366f1', cells: [['や', 'ヤ', 'ヤマトサウルス'], null, ['ゆ', 'ユ', 'ユティラヌス'], null, ['よ', 'ヨ', 'よくりゅう']] },
  { color: '#3b82f6', cells: [['ま', 'マ', 'マイアサウラ'], ['み', 'ミ', 'ミクロラプトル'], ['む', 'ム', 'ムッタブラサウルス'], ['め', 'メ', 'メデューサケラトプス'], ['も', 'モ', 'モササウルス']] },
  { color: '#0ea5e9', cells: [['は', 'ハ', 'ハドロサウルス'], ['ひ', 'ヒ', 'ヒラエオサウルス'], ['ふ', 'フ', 'フクイラプトル'], ['へ', 'ヘ', 'ヘレラサウルス'], ['ほ', 'ホ', 'ホマロケファレ']] },
  { color: '#14b8a6', cells: [['な', 'ナ', 'ナノティラヌス'], ['に', 'ニ', 'ニジェールサウルス'], ['ぬ', 'ヌ', 'ぬま'], ['ね', 'ネ', 'ネメグトサウルス'], ['の', 'ノ', 'ノアサウルス']] },
  { color: '#22c55e', cells: [['た', 'タ', 'タンバティタニス'], ['ち', 'チ', 'チャオヤンサウルス'], ['つ', 'ツ', 'つの'], ['て', 'テ', 'ティラノサウルス'], ['と', 'ト', 'トリケラトプス']] },
  { color: '#eab308', cells: [['さ', 'サ', 'ササヤマグノームス'], ['し', 'シ', 'シティパティ'], ['す', 'ス', 'ステゴサウルス'], ['せ', 'セ', 'セントロサウルス'], ['そ', 'ソ', 'ソルデス']] },
  { color: '#f97316', cells: [['か', 'カ', 'カルノタウルス'], ['き', 'キ', 'キロステノテス'], ['く', 'ク', 'クリオロフォサウルス'], ['け', 'ケ', 'ケツァルコアトルス'], ['こ', 'コ', 'コンプソグナトゥス']] },
  { color: '#ef4444', cells: [['あ', 'ア', 'アンキロサウルス'], ['い', 'イ', 'イグアノドン'], ['う', 'ウ', 'ウエルホサウルス'], ['え', 'エ', 'エドモントサウルス'], ['お', 'オ', 'オヴィラプトル']] },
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

  const PAD_X = 72;
  const GRID_W = W - PAD_X * 2;
  const TOP_Y = 246;
  const GAP_X = 16;
  const GAP_Y = 18;
  const CELL_W = Math.floor((GRID_W - GAP_X * 9) / 10);
  const CELL_H = 330;

  let cellsSvg = '';
  for (let c = 0; c < COLS.length; c++) {
    const col = COLS[c];
    for (let r = 0; r < 5; r++) {
      const cell = col.cells[r];
      if (!cell) continue;
      const [hira, kata, word] = cell;
      const x = PAD_X + c * (CELL_W + GAP_X);
      const y = TOP_Y + r * (CELL_H + GAP_Y);
      const wordSize = word.length > 8 ? 20 : 24;

      cellsSvg += `
        <g>
          <rect x="${x}" y="${y}" width="${CELL_W}" height="${CELL_H}" rx="22" fill="#ffffff" stroke="${col.color}" stroke-width="4" />
          <rect x="${x}" y="${y}" width="${CELL_W}" height="14" rx="7" fill="${col.color}" />
          <text x="${x + CELL_W / 2 - 28}" y="${y + 150}" text-anchor="middle" font-family="${FONT_JA}" font-size="108" font-weight="900" fill="${col.color}">${hira}</text>
          <text x="${x + CELL_W - 56}" y="${y + 102}" text-anchor="middle" font-family="${FONT_JA}" font-size="48" font-weight="800" fill="#64748b">${kata}</text>
          <rect x="${x + 14}" y="${y + CELL_H - 94}" width="${CELL_W - 28}" height="74" rx="14" fill="#f8fafc" />
          <text x="${x + CELL_W / 2}" y="${y + CELL_H - 48}" text-anchor="middle" font-family="${FONT_JA}" font-size="${wordSize}" font-weight="800" fill="#1e293b">${word}</text>
        </g>
      `;
    }
  }

  const svg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="#fffbf2" />
      <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="32" fill="none" stroke="#ef4444" stroke-width="6" stroke-dasharray="18 12" opacity="0.5" />

      <!-- Header -->
      <rect x="${PAD_X}" y="58" width="${GRID_W}" height="148" rx="28" fill="#ef4444" />
      <text x="${PAD_X + 44}" y="136" font-family="${FONT_JA}" font-size="58" font-weight="900" fill="#ffffff">恐竜あいうえお表（ひらがな・カタカナ）</text>
      <text x="${PAD_X + 46}" y="180" font-family="${FONT_JA}" font-size="26" font-weight="700" fill="#fee2e2">みぎから よんでみよう！だいすきな恐竜のなまえで「あ〜ん」を たのしく おぼえよう！</text>

      <rect x="${W - PAD_X - 420}" y="90" width="386" height="86" rx="20" fill="#ffffff" />
      <text x="${W - PAD_X - 227}" y="130" text-anchor="middle" font-family="${FONT_EN}" font-size="32" font-weight="900" fill="#dc2626">DINO-PORTAL</text>
      <text x="${W - PAD_X - 227}" y="160" text-anchor="middle" font-family="${FONT_JA}" font-size="20" font-weight="700" fill="#475569">親子でまなぶ恐竜ラボ</text>

      ${cellsSvg}

      <!-- Footer -->
      <text x="${W / 2}" y="${H - 44}" text-anchor="middle" font-family="${FONT_JA}" font-size="23" font-weight="700" fill="#64748b">
        © DINO-PORTAL 親子でまなぶ恐竜ラボ（https://dino-portal.com/learn/kana/）｜ご家庭・保育園・幼稚園・学校での無料印刷OK
      </text>
    </svg>
  `);

  const jpegBuf = await sharp(svg).jpeg({ quality: 92, mozjpeg: true }).toBuffer();
  const pdfBuf = buildPdfFromJpeg(jpegBuf, W, H, PDF_PT_W, PDF_PT_H);
  const pdfOut = path.join(OUT_PDF_DIR, 'dino-kana-poster-a4.pdf');
  fs.writeFileSync(pdfOut, pdfBuf);

  const previewOut = path.join(OUT_IMG_DIR, 'dino-kana-poster-preview.webp');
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
