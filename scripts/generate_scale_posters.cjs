/**
 * 1:1 実寸サイズ比較ポスターPDF（リアルフルカラー版）＆ Webプレビュー画像 自動生成スクリプト
 * AI画像生成クオータ消費ゼロ（既存のリアル対決透過WebP＋sharp＋ピュアPDF 1.4エンコーダ）
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const ROOT = process.cwd();
const OUT_PDF_DIR = path.join(ROOT, 'public/downloads/posters');
const OUT_IMG_DIR = path.join(ROOT, 'public/images/posters');
const CYBER_DIR = path.join(ROOT, 'public/images/cyber');

fs.mkdirSync(OUT_PDF_DIR, { recursive: true });
fs.mkdirSync(OUT_IMG_DIR, { recursive: true });

// A3/A4 横（√2 : 1）高精細キャンバス
const W = 2970;
const H = 2100;

// A3 横ポイント寸法 (420mm x 297mm)
const PDF_PT_W = 1190.55;
const PDF_PT_H = 841.89;

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * 透過WebPから実体ピクセルのバウンディングボックスを厳密走査し、
 * フルカラーのままトリミングして返す（flipX=true で左右反転）
 */
async function prepareRealAsset(filePath, flipX = false) {
  let img = sharp(filePath).ensureAlpha();
  if (flipX) img = img.flop();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });

  // 左右（顔・尾先）は2px以上、上下（接地ライン）は3px以上を実体として抽出（細い頭部や尾先を絶対に削らない）
  const rowCounts = new Int32Array(info.height);
  const colCounts = new Int32Array(info.width);
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] > 32) {
        rowCounts[y]++;
        colCounts[x]++;
      }
    }
  }
  let minY = 0, maxY = info.height - 1, minX = 0, maxX = info.width - 1;
  while (minY < info.height && rowCounts[minY] < 3) minY++;
  while (maxY > minY && rowCounts[maxY] < 3) maxY--;
  while (minX < info.width && colCounts[minX] < 2) minX++;
  while (maxX > minX && colCounts[maxX] < 2) maxX--;
  const cropW = Math.max(1, maxX - minX + 1);
  const cropH = Math.max(1, maxY - minY + 1);

  let pipeline = sharp(filePath).ensureAlpha();
  if (flipX) pipeline = pipeline.flop();
  const buffer = await pipeline
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .png()
    .toBuffer();

  return {
    buffer,
    width: cropW,
    height: cropH,
    aspect: cropW / cropH,
  };
}

/**
 * JPEGバッファを厳密な PDF 1.4 バイナリへラップする（外部依存ゼロ）
 */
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

  const streamText = `q\n${pageW.toFixed(2)} 0 0 ${pageH.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
  addObj(`<< /Length ${Buffer.byteLength(streamText, 'ascii')} >>\nstream\n${streamText}endstream`);

  const chunks = [Buffer.from('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n', 'binary')];
  const offsets = [0];
  let currentOffset = chunks[0].length;

  for (let i = 0; i < objects.length; i++) {
    offsets.push(currentOffset);
    const num = i + 1;
    const head = Buffer.from(`${num} 0 obj\n`, 'ascii');
    const body = Buffer.isBuffer(objects[i]) ? objects[i] : Buffer.from(objects[i], 'ascii');
    const tail = Buffer.from('\nendobj\n', 'ascii');
    const part = Buffer.concat([head, body, tail]);
    chunks.push(part);
    currentOffset += part.length;
  }

  const xrefOffset = currentOffset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  const trailer =
    `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\n` +
    `startxref\n${xrefOffset}\n%%EOF\n`;

  chunks.push(Buffer.from(xref + trailer, 'ascii'));
  return Buffer.concat(chunks);
}

async function renderPoster(config) {
  const { slug, title, subtitle, badge, accentColor, rows } = config;
  const composites = [];
  const labelSvgParts = [];

  const headerH = 220;
  const footerH = 110;
  const marginX = 95;
  const contentW = W - marginX * 2;
  const usableH = H - headerH - footerH - 40;
  const rowCount = rows.length;
  const rowGap = 42;
  const rowH = Math.floor((usableH - rowGap * (rowCount - 1)) / rowCount);

  const gridLines = [];

  for (let r = 0; r < rowCount; r++) {
    const row = rows[r];
    const rowTop = headerH + 26 + r * (rowH + rowGap);
    const groundY = rowTop + rowH - 86;
    const pxPerM = row.pxPerMeter;

    gridLines.push(`
      <rect x="${marginX}" y="${rowTop}" width="${contentW}" height="${rowH}" rx="18"
        fill="#ffffff" stroke="#c8d8e6" stroke-width="2.5"/>
    `);

    const totalMetersX = Math.floor((contentW - 60) / pxPerM);
    const gridStartX = marginX + 36;
    const gridTopY = rowTop + 56;

    gridLines.push(`
      <rect x="${marginX + 24}" y="${rowTop + 14}" width="12" height="28" rx="3" fill="${accentColor}"/>
      <text x="${marginX + 46}" y="${rowTop + 36}" font-size="25" font-weight="700"
        fill="#0c2842" font-family="'Hiragino Sans', 'Hiragino Kaku Gothic ProN', sans-serif">${esc(row.rowTitle)}</text>
      <text x="${marginX + contentW - 28}" y="${rowTop + 35}" text-anchor="end" font-size="20" font-weight="600"
        fill="#4b6882" font-family="'Hiragino Sans', sans-serif">縮尺：1マス = ${row.gridStepM}m（人間 1.7m 基準）</text>
    `);

    for (let m = 0; m <= totalMetersX; m += row.gridStepM) {
      const gx = Math.round(gridStartX + m * pxPerM);
      if (gx > marginX + contentW - 24) break;
      const isMajor = m % (row.gridStepM * 5) === 0;
      gridLines.push(`
        <line x1="${gx}" y1="${gridTopY}" x2="${gx}" y2="${groundY}"
          stroke="${isMajor ? '#cbdce9' : '#e6eff6'}" stroke-width="${isMajor ? 1.8 : 1}"/>
      `);
      if (m % (row.gridStepM * 2) === 0 || m === 0) {
        gridLines.push(`
          <text x="${gx}" y="${groundY + 24}" text-anchor="middle" font-size="16"
            fill="#6c8499" font-family="Menlo, Monaco, monospace">${m}m</text>
        `);
      }
    }

    const maxHeightM = Math.floor((groundY - gridTopY) / pxPerM);
    for (let hm = row.gridStepM; hm <= maxHeightM; hm += row.gridStepM) {
      const gy = Math.round(groundY - hm * pxPerM);
      gridLines.push(`
        <line x1="${gridStartX}" y1="${gy}" x2="${marginX + contentW - 28}" y2="${gy}"
          stroke="#e6eff6" stroke-width="1"/>
        <text x="${gridStartX - 8}" y="${gy + 5}" text-anchor="end" font-size="15"
          fill="#7a93a8" font-family="Menlo, Monaco, monospace">${hm}m</text>
      `);
    }

    gridLines.push(`
      <line x1="${gridStartX}" y1="${groundY}" x2="${marginX + contentW - 28}" y2="${groundY}"
        stroke="#0c2842" stroke-width="3"/>
    `);

    let cursorX = gridStartX + 26;
    const itemGapPx = row.itemGapPx || 44;

    for (const item of row.items) {
      const assetPath = path.join(CYBER_DIR, item.file);
      const asset = await prepareRealAsset(assetPath, Boolean(item.flipX));

      let drawW, drawH;
      if (item.scaleBy === 'height') {
        drawH = Math.max(16, Math.round(item.meters * pxPerM));
        drawW = Math.max(10, Math.round(drawH * asset.aspect));
      } else {
        drawW = Math.max(24, Math.round(item.meters * pxPerM));
        drawH = Math.max(16, Math.round(drawW / asset.aspect));
      }

      const maxAllowH = groundY - gridTopY - 12;
      if (drawH > maxAllowH) {
        const ratio = maxAllowH / drawH;
        drawH = maxAllowH;
        drawW = Math.round(drawW * ratio);
      }

      const resized = await sharp(asset.buffer)
        .resize(drawW, drawH, { fit: 'fill' })
        .png()
        .toBuffer();

      const left = Math.round(cursorX);
      const top = Math.round(groundY - drawH);

      composites.push({ input: resized, left, top });

      const centerX = Math.round(left + drawW / 2);
      const nameColor = item.isReference ? '#c82848' : '#0b253c';
      const subColor = item.isReference ? '#c82848' : '#3e5e78';

      const labelY = groundY + 48;
      labelSvgParts.push(`
        <text x="${centerX}" y="${labelY}" text-anchor="middle" font-size="${item.smallLabel ? 19 : 22}" font-weight="700"
          fill="${nameColor}" font-family="'Hiragino Sans', 'Hiragino Kaku Gothic ProN', sans-serif">${esc(item.label)}</text>
        <text x="${centerX}" y="${labelY + 24}" text-anchor="middle" font-size="17" font-weight="600"
          fill="${subColor}" font-family="Menlo, 'Hiragino Sans', sans-serif">${esc(item.spec)}</text>
      `);

      cursorX += Math.max(drawW, item.minSlotW || 130) + itemGapPx;
    }
  }

  const baseSvg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${W}" height="${H}" fill="#f4f8fc"/>
      <rect x="0" y="0" width="${W}" height="${headerH}" fill="#081c30"/>
      <rect x="0" y="${headerH - 8}" width="${W}" height="8" fill="${accentColor}"/>

      <rect x="${marginX}" y="34" width="460" height="38" rx="19" fill="${accentColor}" fill-opacity="0.18" stroke="${accentColor}" stroke-width="2"/>
      <text x="${marginX + 230}" y="60" text-anchor="middle" font-size="20" font-weight="700"
        fill="${accentColor}" font-family="'Hiragino Sans', sans-serif">${esc(badge)}</text>

      <text x="${marginX}" y="132" font-size="52" font-weight="800"
        fill="#ffffff" font-family="'Hiragino Sans', 'Hiragino Kaku Gothic ProN', sans-serif">${esc(title)}</text>
      <text x="${marginX}" y="180" font-size="24" font-weight="500"
        fill="#b8d4e8" font-family="'Hiragino Sans', sans-serif">${esc(subtitle)}</text>

      <rect x="${W - marginX - 420}" y="42" width="420" height="132" rx="12" fill="#0f2c47" stroke="#234d73" stroke-width="2"/>
      <text x="${W - marginX - 210}" y="82" text-anchor="middle" font-size="24" font-weight="800"
        fill="#ffffff" font-family="'Hiragino Sans', sans-serif">恐竜アーカイブ図鑑</text>
      <text x="${W - marginX - 210}" y="116" text-anchor="middle" font-size="20" font-weight="600"
        fill="${accentColor}" font-family="Menlo, Monaco, monospace">https://dino-portal.com</text>
      <text x="${W - marginX - 210}" y="148" text-anchor="middle" font-size="17"
        fill="#9cb8cf" font-family="'Hiragino Sans', sans-serif">全400種・最新古生物学準拠 1:1 実寸比較</text>

      ${gridLines.join('\n')}

      <line x1="${marginX}" y1="${H - footerH + 12}" x2="${W - marginX}" y2="${H - footerH + 12}" stroke="#c2d5e5" stroke-width="2"/>
      <text x="${marginX}" y="${H - 54}" font-size="20" font-weight="600"
        fill="#24425c" font-family="'Hiragino Sans', sans-serif">
        ※ご家庭での学習・学校の授業・夏休みや冬休みの自由研究・図書館での掲示に無料で印刷してご活用いただけます（商用再配布禁止）
      </text>
      <text x="${marginX}" y="${H - 22}" font-size="18"
        fill="#5c7992" font-family="'Hiragino Sans', sans-serif">
        制作・監修：恐竜アーカイブ図鑑（dino-portal.com）｜サイズ比較シミュレータで400種すべての実寸比較を体験できます
      </text>
      <text x="${W - marginX}" y="${H - 36}" text-anchor="end" font-size="18" font-weight="700"
        fill="#0c2842" font-family="Menlo, Monaco, monospace">A4・A3 横印刷対応・リアル復元版（2026年12月）</text>
    </svg>
  `);

  const labelOverlaySvg = Buffer.from(`
    <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      ${labelSvgParts.join('\n')}
    </svg>
  `);

  const fullPngBuf = await sharp(baseSvg)
    .composite([...composites, { input: labelOverlaySvg, left: 0, top: 0 }])
    .png()
    .toBuffer();

  const jpegBuf = await sharp(fullPngBuf).jpeg({ quality: 92, chromaSubsampling: '4:4:4' }).toBuffer();
  const pdfBuf = buildPdfFromJpeg(jpegBuf, W, H, PDF_PT_W, PDF_PT_H);

  const pdfPath = path.join(OUT_PDF_DIR, `${slug}.pdf`);
  fs.writeFileSync(pdfPath, pdfBuf);

  const webpPath = path.join(OUT_IMG_DIR, `${slug}.webp`);
  await sharp(fullPngBuf)
    .resize(1400, 990)
    .webp({ quality: 86 })
    .toFile(webpPath);

  console.log(`Generated ${slug}: PDF ${(pdfBuf.length / 1024).toFixed(0)} KB, WebP ${(fs.statSync(webpPath).size / 1024).toFixed(0)} KB`);
}

async function main() {
  // 第1弾：人気恐竜・古生物 1:1 実寸サイズ比較ポスター（リアルフルカラー版・全頭向き統一）
  const posters = [
    {
      slug: 'popular-dinosaurs-scale-poster',
      badge: '無料ダウンロード教材 第1弾（リアル復元版）',
      title: '人気恐竜・古生物 1:1 実寸サイズ比較ポスター',
      subtitle: 'ティラノサウルス・スピノサウルス・ブラキオサウルスなど人気8種と人間（1.7m）を同一縮尺で徹底比較',
      accentColor: '#00a8c6',
      rows: [
        {
          rowTitle: '上段：超大型・大型スター古生物（縮尺：1m = 35px）',
          pxPerMeter: 35,
          gridStepM: 5,
          itemGapPx: 36,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 72, flipX: true },
            { id: 'brachiosaurus', file: 'brachiosaurus_battle.webp', label: 'ブラキオサウルス', spec: '全長 25.0m', meters: 25.0, flipX: true },
            { id: 'mosasaurus', file: 'mosasaurus_battle.webp', label: 'モササウルス', spec: '全長 17.0m', meters: 17.0, flipX: true },
            { id: 'spinosaurus', file: 'spinosaurus_battle.webp', label: 'スピノサウルス', spec: '全長 15.0m', meters: 15.0, flipX: true },
            { id: 'tyrannosaurus', file: 'tyrannosaurus_battle.webp', label: 'ティラノサウルス', spec: '全長 12.0m', meters: 12.0, flipX: true },
          ],
        },
        {
          rowTitle: '下段：鎧・角・剣・小型ハンター恐竜（縮尺：1m = 78px）',
          pxPerMeter: 78,
          gridStepM: 2,
          itemGapPx: 50,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 90, flipX: true },
            { id: 'triceratops', file: 'triceratops_battle.webp', label: 'トリケラトプス', spec: '全長 9.0m', meters: 9.0, flipX: true },
            { id: 'stegosaurus', file: 'stegosaurus_battle.webp', label: 'ステゴサウルス', spec: '全長 9.0m', meters: 9.0, flipX: true },
            { id: 'ankylosaurus', file: 'ankylosaurus_battle.webp', label: 'アンキロサウルス', spec: '全長 7.0m', meters: 7.0, flipX: true },
            { id: 'velociraptor', file: 'velociraptor_battle.webp', label: 'ヴェロキラプトル', spec: '全長 2.0m', meters: 2.0, minSlotW: 190, flipX: true },
          ],
        },
      ],
    },
    {
      slug: 'giant-dinosaurs-vs-modern-poster',
      badge: '無料ダウンロード教材 第2弾（リアル復元版）',
      title: '超巨大恐竜 vs 現代の巨大生物 1:1 実寸比較ポスター',
      subtitle: '世界最長級スーパーサウルス（39m）・アルゼンチノサウルス（35m）とシロナガスクジラ（30m）・ゾウ・乗用車を比較',
      accentColor: '#0f9d7a',
      rows: [
        {
          rowTitle: '上段：地球史上最大の超巨大竜脚類（縮尺：1m = 32px）',
          pxPerMeter: 32,
          gridStepM: 5,
          itemGapPx: 52,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 72, flipX: true },
            { id: 'supersaurus', file: 'supersaurus_battle.webp', label: 'スーパーサウルス', spec: '全長 39.0m（世界最長級）', meters: 39.0, flipX: true },
            { id: 'argentinosaurus', file: 'argentinosaurus_battle.webp', label: 'アルゼンチノサウルス', spec: '全長 35.0m（史上最大級）', meters: 35.0, flipX: true },
          ],
        },
        {
          rowTitle: '下段：現代の王者たち＆肉食王者との比較（縮尺：1m = 44px）',
          pxPerMeter: 44,
          gridStepM: 5,
          itemGapPx: 44,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 70, flipX: true },
            { id: 'car', file: 'car_real.webp', label: '乗用車', spec: '全長 4.5m', meters: 4.5, isReference: true, flipX: false },
            { id: 'elephant', file: 'elephant_real.webp', label: 'アフリカゾウ', spec: '体高 3.2m', meters: 3.2, scaleBy: 'height', isReference: true, minSlotW: 190, flipX: false },
            { id: 'tyrannosaurus', file: 'tyrannosaurus_battle.webp', label: 'ティラノサウルス', spec: '全長 12.0m', meters: 12.0, flipX: true },
            { id: 'whale', file: 'whale_real.webp', label: 'シロナガスクジラ', spec: '全長 30.0m（現生最大）', meters: 30.0, isReference: true, flipX: false },
          ],
        },
      ],
    },
    {
      slug: 'japan-dinosaurs-scale-poster',
      badge: '無料ダウンロード教材 第3弾（リアル復元版）',
      title: '日本の恐竜・古生物 1:1 実寸サイズ比較ポスター',
      subtitle: '兵庫・福井・北海道・福島で発見された日本を代表する8種と人間（1.7m）を同一縮尺・フルカラーで完全比較',
      accentColor: '#d97706',
      rows: [
        {
          rowTitle: '上段：日本の大型恐竜＆首長竜（縮尺：1m = 56px）',
          pxPerMeter: 56,
          gridStepM: 2,
          itemGapPx: 42,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 78, flipX: true },
            { id: 'tambatitan', file: 'tambatitan_battle.webp', label: 'タンバティタニス', spec: '全長 15.0m（兵庫県）', meters: 15.0, flipX: true },
            { id: 'fukuititan', file: 'fukuititan_battle.webp', label: 'フクイティタン', spec: '全長 10.0m（福井県）', meters: 10.0, flipX: true },
            { id: 'kamuysaurus', file: 'kamuysaurus_battle.webp', label: 'カムイサウルス', spec: '全長 8.0m（北海道）', meters: 8.0, flipX: true },
            { id: 'futabasaurus', file: 'futabasaurus_battle.webp', label: 'フタバサウルス', spec: '全長 7.0m（福島県）', meters: 7.0, flipX: true },
          ],
        },
        {
          rowTitle: '下段：福井の代表種＆2026年新種ヨロイ竜（縮尺：1m = 132px）',
          pxPerMeter: 132,
          gridStepM: 1,
          itemGapPx: 54,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 100, flipX: true },
            { id: 'nipponopelta', file: 'nipponopelta_battle.webp', label: 'ニッポノペルタ', spec: '全長 5.0m（北海道・2026年命名）', meters: 5.0, flipX: true },
            { id: 'fukuisaurus', file: 'fukuisaurus_battle.webp', label: 'フクイサウルス', spec: '全長 4.7m（福井県）', meters: 4.7, flipX: true },
            { id: 'fukuiraptor', file: 'fukuiraptor_battle.webp', label: 'フクイラプトル', spec: '全長 4.2m（福井県）', meters: 4.2, flipX: true },
            { id: 'fukuivenator', file: 'fukuivenator_battle.webp', label: 'フクイベナトル', spec: '全長 2.5m（福井県）', meters: 2.5, flipX: true },
          ],
        },
      ],
    },
    {
      slug: 'dino-expo-2027-scale-poster',
      badge: '無料ダウンロード教材 第4弾（恐竜博2027予習版）',
      title: '恐竜博2027 注目標本 1:1 実寸予習ポスター',
      subtitle: '日本初公開のポポサウルス・コステンスクス・ムニャマワムトゥカやマジュンガサウルス・T-REXを人間（1.7m）と比較',
      accentColor: '#7c3aed',
      rows: [
        {
          rowTitle: '上段：白亜紀の王者＆ゴンドワナ大陸の大型種（縮尺：1m = 72px）',
          pxPerMeter: 72,
          gridStepM: 2,
          itemGapPx: 48,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 84, flipX: true },
            { id: 'tyrannosaurus', file: 'tyrannosaurus_battle.webp', label: 'ティラノサウルス', spec: '全長 12.0m（白亜紀末）', meters: 12.0, flipX: true },
            { id: 'mnyamawamtuka', file: 'mnyamawamtuka_battle.webp', label: 'ムニャマワムトゥカ', spec: '全長 7.6m（初来日）', meters: 7.6, flipX: true },
            { id: 'majungasaurus', file: 'majungasaurus_battle.webp', label: 'マジュンガサウルス', spec: '全長 7.0m（マダガスカル）', meters: 7.0, flipX: true },
          ],
        },
        {
          rowTitle: '下段：日本初公開の偽鰐類・陸棲ワニ形類＆三畳紀恐竜（縮尺：1m = 165px）',
          pxPerMeter: 165,
          gridStepM: 1,
          itemGapPx: 60,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 110, flipX: true },
            { id: 'poposaurus', file: 'poposaurus_battle.webp', label: 'ポポサウルス', spec: '全長 4.5m（日本初公開）', meters: 4.5, flipX: true },
            { id: 'kostensuchus', file: 'kostensuchus_battle.webp', label: 'コステンスクス', spec: '全長 3.5m（日本初公開）', meters: 3.5, flipX: true },
            { id: 'coelophysis', file: 'coelophysis_battle.webp', label: 'コエロフィシス', spec: '全長 3.0m（三畳紀恐竜）', meters: 3.0, flipX: true },
          ],
        },
      ],
    },
    {
      slug: 'marine-and-pterosaurs-scale-poster',
      badge: '無料ダウンロード教材 第5弾（海＆空の古生物版）',
      title: '海の怪物＆空の翼竜 1:1 実寸サイズ比較ポスター',
      subtitle: 'モササウルス・メガロドン・エラスモサウルス・ケツァルコアトルス・プテラノドンなど海と空の覇者8種を人間（1.7m）と比較',
      accentColor: '#0284c7',
      rows: [
        {
          rowTitle: '上段：古代の海を支配した超巨大モンスター（縮尺：1m = 42px）',
          pxPerMeter: 42,
          gridStepM: 5,
          itemGapPx: 38,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 74, flipX: true },
            { id: 'mosasaurus', file: 'mosasaurus_battle.webp', label: 'モササウルス', spec: '全長 17.0m', meters: 17.0, flipX: true },
            { id: 'megalodon', file: 'megalodon_battle.webp', label: 'メガロドン', spec: '全長 16.0m', meters: 16.0, flipX: true },
            { id: 'elasmosaurus', file: 'elasmosaurus_battle.webp', label: 'エラスモサウルス', spec: '全長 14.0m', meters: 14.0, flipX: true },
            { id: 'kronosaurus', file: 'kronosaurus_battle.webp', label: 'クロノサウルス', spec: '全長 10.0m', meters: 10.0, flipX: true },
          ],
        },
        {
          rowTitle: '下段：大空の翼竜＆古代ウミガメ・首長竜（縮尺：1m = 78px）',
          pxPerMeter: 78,
          gridStepM: 2,
          itemGapPx: 46,
          items: [
            { id: 'human', file: 'dino_papa_real.webp', label: 'DINOパパ', spec: '身長 1.7m', meters: 1.7, scaleBy: 'height', isReference: true, minSlotW: 90, flipX: true },
            { id: 'quetzalcoatlus', file: 'quetzalcoatlus_battle.webp', label: 'ケツァルコアトルス', spec: '翼開長 11.0m', meters: 11.0, flipX: true },
            { id: 'pteranodon', file: 'pteranodon_battle.webp', label: 'プテラノドン', spec: '翼開長 7.0m', meters: 7.0, flipX: true },
            { id: 'archelon', file: 'archelon_battle.webp', label: 'アーケロン', spec: '全長 4.5m', meters: 4.5, flipX: true },
            { id: 'plesiosaurus', file: 'plesiosaurus_battle.webp', label: 'プレシオサウルス', spec: '全長 3.5m', meters: 3.5, flipX: true },
          ],
        },
      ],
    },
  ];

  for (const poster of posters) {
    await renderPoster(poster);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
