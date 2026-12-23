/**
 * 4x4 イラストアイコンシートを16個の背景透過WebPアイコンへ自動分割するスクリプト
 * 外周フラッドフィル＋連続アルファマッティングにより、時計盤面や本のページ等の内側白色を保持しつつ
 * 外側の白背景のみを完全に透明化（Alpha=0）する。
 */
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const SRC = '/Users/kosako/.gemini/antigravity/brain/610a4555-a25d-47d5-9b02-2cc6358e6759/dino_learning_icons_4x4_sheet_1797939693157.jpg';
const OUT_DIR = path.join(process.cwd(), 'public/images/learn/icons');
fs.mkdirSync(OUT_DIR, { recursive: true });

const NAMES = [
  'abc', 'kana', 'counters', 'words',
  'numbers', 'math', 'size', 'clock',
  'calendar', 'world', 'japan', 'print',
  'sound', 'quiz', 'parents', 'lab-logo',
];

async function sliceAndMatte(srcPath) {
  const meta = await sharp(srcPath).metadata();
  const cellW = Math.floor(meta.width / 4);
  const cellH = Math.floor(meta.height / 4);

  for (let i = 0; i < 16; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const left = col * cellW;
    const top = row * cellH;

    const { data, info } = await sharp(srcPath)
      .extract({ left, top, width: cellW, height: cellH })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const w = info.width;
    const h = info.height;
    const visited = new Uint8Array(w * h);
    const isBg = new Uint8Array(w * h);

    // Flood-fill from all 4 borders for near-white background pixels
    const queue = new Int32Array(w * h);
    let head = 0;
    let tail = 0;

    const isWhiteBg = (idx) => {
      const p = idx * 4;
      const r = data[p], g = data[p + 1], b = data[p + 2];
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      return minC >= 232 && (maxC - minC) <= 22;
    };

    const enqueue = (x, y) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      if (!isWhiteBg(idx)) return;
      visited[idx] = 1;
      isBg[idx] = 1;
      queue[tail++] = idx;
    };

    for (let x = 0; x < w; x++) {
      enqueue(x, 0);
      enqueue(x, h - 1);
    }
    for (let y = 0; y < h; y++) {
      enqueue(0, y);
      enqueue(w - 1, y);
    }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) enqueue(x - 1, y);
      if (x < w - 1) enqueue(x + 1, y);
      if (y > 0) enqueue(x, y - 1);
      if (y < h - 1) enqueue(x, y + 1);
    }

    // Set exterior background alpha = 0, and softly feather 1px boundary pixels
    for (let idx = 0; idx < w * h; idx++) {
      const p = idx * 4;
      if (isBg[idx]) {
        data[p + 3] = 0;
      } else {
        // Check if adjacent to bg for soft anti-aliasing
        const x = idx % w;
        const y = (idx - x) / w;
        const nearBg =
          (x > 0 && isBg[idx - 1]) ||
          (x < w - 1 && isBg[idx + 1]) ||
          (y > 0 && isBg[idx - w]) ||
          (y < h - 1 && isBg[idx + w]);
        if (nearBg) {
          const r = data[p], g = data[p + 1], b = data[p + 2];
          const lum = (r + g + b) / 3;
          if (lum > 215) {
            const alpha = Math.max(0, Math.min(255, Math.round(((248 - lum) / 33) * 255)));
            data[p + 3] = alpha;
          }
        }
      }
    }

    // Find tight bounding box of non-transparent pixels
    let minX = w, minY = h, maxX = 0, maxY = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (data[(y * w + x) * 4 + 3] > 20) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    const pad = 6;
    minX = Math.max(0, minX - pad);
    minY = Math.max(0, minY - pad);
    maxX = Math.min(w - 1, maxX + pad);
    maxY = Math.min(h - 1, maxY + pad);
    const cropW = Math.max(1, maxX - minX + 1);
    const cropH = Math.max(1, maxY - minY + 1);

    const outPath = path.join(OUT_DIR, `${NAMES[i]}.webp`);
    await sharp(data, { raw: { width: w, height: h, channels: 4 } })
      .extract({ left: minX, top: minY, width: cropW, height: cropH })
      .resize(160, 160, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ lossless: false, quality: 92, alphaQuality: 100 })
      .toFile(outPath);

    console.log(`Saved ${NAMES[i]}.webp (${cropW}x${cropH} -> 160x160)`);
  }
}

sliceAndMatte(SRC).catch((err) => {
  console.error(err);
  process.exit(1);
});
