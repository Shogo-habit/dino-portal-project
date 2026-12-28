/**
 * リアル対決アセット（*_battle.webp）専用 連続アルファマッティング＋RGBエッジデコンタミネーション処理スクリプト
 * Usage: node scripts/process_battle_asset.cjs <inputImagePath> <specimenId>
 */
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function processBattleAsset(inputPath, specimenId) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const w = info.width;
  const h = info.height;
  const n = w * h;
  const rgba = new Uint8ClampedArray(data);

  // 1. 外周からのBFSフラッドフィル＋脚間等の純白ポケット検出
  const isBg = new Uint8Array(n);
  const queue = new Int32Array(n);
  let qHead = 0, qTail = 0;

  const isNearWhite = (idx) => {
    const p = idx * 4;
    const r = rgba[p], g = rgba[p + 1], b = rgba[p + 2];
    const minC = Math.min(r, g, b);
    const maxC = Math.max(r, g, b);
    return minC >= 232 && (maxC - minC) <= 18;
  };

  for (let x = 0; x < w; x++) {
    const top = x;
    const bot = (h - 1) * w + x;
    if (isNearWhite(top) && !isBg[top]) { isBg[top] = 1; queue[qTail++] = top; }
    if (isNearWhite(bot) && !isBg[bot]) { isBg[bot] = 1; queue[qTail++] = bot; }
  }
  for (let y = 0; y < h; y++) {
    const left = y * w;
    const right = y * w + (w - 1);
    if (isNearWhite(left) && !isBg[left]) { isBg[left] = 1; queue[qTail++] = left; }
    if (isNearWhite(right) && !isBg[right]) { isBg[right] = 1; queue[qTail++] = right; }
  }

  while (qHead < qTail) {
    const cur = queue[qHead++];
    const cx = cur % w;
    const cy = (cur - cx) / w;
    if (cx > 0) { const nb = cur - 1; if (!isBg[nb] && isNearWhite(nb)) { isBg[nb] = 1; queue[qTail++] = nb; } }
    if (cx < w - 1) { const nb = cur + 1; if (!isBg[nb] && isNearWhite(nb)) { isBg[nb] = 1; queue[qTail++] = nb; } }
    if (cy > 0) { const nb = cur - w; if (!isBg[nb] && isNearWhite(nb)) { isBg[nb] = 1; queue[qTail++] = nb; } }
    if (cy < h - 1) { const nb = cur + w; if (!isBg[nb] && isNearWhite(nb)) { isBg[nb] = 1; queue[qTail++] = nb; } }
  }

  // 内部の閉じた純白ポケット（脚間・爪間など）も背景化
  for (let i = 0; i < n; i++) {
    if (!isBg[i]) {
      const p = i * 4;
      const r = rgba[p], g = rgba[p + 1], b = rgba[p + 2];
      if (Math.min(r, g, b) >= 244 && (Math.max(r, g, b) - Math.min(r, g, b)) <= 10) {
        isBg[i] = 1;
      }
    }
  }

  // 2. 連続アルファマッティング（背景隣接帯の半透明階調を白合成式から算出）
  const alpha = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    if (isBg[i]) {
      alpha[i] = 0;
    } else {
      const p = i * 4;
      const r = rgba[p], g = rgba[p + 1], b = rgba[p + 2];
      const minC = Math.min(r, g, b);
      const maxC = Math.max(r, g, b);
      // 非常に明るく彩度の低い境界ピクセルは連続値で半透明化
      if (minC >= 200 && (maxC - minC) <= 24) {
        alpha[i] = Math.max(0, Math.min(255, ((248 - minC) / 48) * 255));
      } else {
        alpha[i] = 255;
      }
    }
  }

  // アルファチャンネルのみ軽微な3x3ガウシアン平滑化（境界帯のみ）
  const smoothAlpha = new Float32Array(alpha);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      // 完全に内側（周囲すべて255）または完全に外側（周囲すべて0）はそのまま
      const a0 = alpha[i];
      if (a0 === 255 && alpha[i - 1] === 255 && alpha[i + 1] === 255 && alpha[i - w] === 255 && alpha[i + w] === 255) continue;
      if (a0 === 0 && alpha[i - 1] === 0 && alpha[i + 1] === 0 && alpha[i - w] === 0 && alpha[i + w] === 0) continue;
      const val =
        (alpha[i - w - 1] + 2 * alpha[i - w] + alpha[i - w + 1] +
         2 * alpha[i - 1] + 4 * alpha[i] + 2 * alpha[i + 1] +
         alpha[i + w - 1] + 2 * alpha[i + w] + alpha[i + w + 1]) / 16;
      smoothAlpha[i] = val;
    }
  }

  // 3. RGBエッジデコンタミネーション（半透明境界ピクセルへ内側の皮膚色を引き込み）
  for (let i = 0; i < n; i++) {
    const a = Math.round(smoothAlpha[i]);
    rgba[i * 4 + 3] = a;
  }

  const outRgba = new Uint8ClampedArray(rgba);
  for (let pass = 0; pass < 2; pass++) {
    const src = pass === 0 ? rgba : new Uint8ClampedArray(outRgba);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        const a = outRgba[i * 4 + 3];
        if (a > 0 && a < 252) {
          let sr = 0, sg = 0, sb = 0, weightSum = 0;
          for (let dy = -2; dy <= 2; dy++) {
            const ny = y + dy;
            if (ny < 0 || ny >= h) continue;
            for (let dx = -2; dx <= 2; dx++) {
              const nx = x + dx;
              if (nx < 0 || nx >= w) continue;
              const ni = ny * w + nx;
              const na = src[ni * 4 + 3];
              if (na >= 245) {
                const wt = na / (1 + dx * dx + dy * dy);
                sr += src[ni * 4] * wt;
                sg += src[ni * 4 + 1] * wt;
                sb += src[ni * 4 + 2] * wt;
                weightSum += wt;
              }
            }
          }
          if (weightSum > 0) {
            outRgba[i * 4] = Math.round(sr / weightSum);
            outRgba[i * 4 + 1] = Math.round(sg / weightSum);
            outRgba[i * 4 + 2] = Math.round(sb / weightSum);
          }
        }
      }
    }
  }

  // 4. 実体バウンディングボックスを検出してトリミング → 1024x1024正方形化（左右削らず上下に透明余白）
  let minX = w, maxX = -1, minY = h, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const a = outRgba[(y * w + x) * 4 + 3];
      if (a > 10) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const bw = maxX - minX + 1;
  const bh = maxY - minY + 1;
  const targetWidth = 980; // 左右に22pxずつの安全余白
  const scale = Math.min(targetWidth / bw, 940 / bh);
  const rw = Math.round(bw * scale);
  const rh = Math.round(bh * scale);
  const padLeft = Math.floor((1024 - rw) / 2);
  const padRight = 1024 - rw - padLeft;
  const padTop = Math.floor((1024 - rh) / 2);
  const padBottom = 1024 - rh - padTop;

  const croppedBuf = await sharp(Buffer.from(outRgba), { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: minX, top: minY, width: bw, height: bh })
    .resize(rw, rh, { kernel: sharp.kernel.lanczos3 })
    .extend({
      top: padTop,
      bottom: padBottom,
      left: padLeft,
      right: padRight,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .raw()
    .toBuffer();

  // 極小ダスト（alpha <= 5）のみ0に整理し、アンチエイリアス階調（6〜254）を保持
  const finalRaw = new Uint8ClampedArray(croppedBuf);
  let fMinY = 1024, fMaxY = -1;
  for (let y = 0; y < 1024; y++) {
    for (let x = 0; x < 1024; x++) {
      const idx = (y * 1024 + x) * 4;
      if (finalRaw[idx + 3] <= 5) {
        finalRaw[idx] = 0; finalRaw[idx + 1] = 0; finalRaw[idx + 2] = 0; finalRaw[idx + 3] = 0;
      } else {
        if (y < fMinY) fMinY = y;
        if (y > fMaxY) fMaxY = y;
      }
    }
  }

  const outPath = path.join('public/images/cyber', `${specimenId}_battle.webp`);
  await sharp(Buffer.from(finalRaw), { raw: { width: 1024, height: 1024, channels: 4 } })
    .webp({ lossless: true })
    .toFile(outPath);

  const drawnHeightPx = fMaxY - fMinY + 1;
  const bottomGap = 1023 - fMaxY;
  console.log(JSON.stringify({
    specimenId,
    outPath,
    drawnHeightPx,
    bottomGap,
    contentHeightPx: drawnHeightPx,
    aspectRatio: +(bw / bh).toFixed(2),
  }));
}

const [, , inputPath, specimenId] = process.argv;
if (!inputPath || !specimenId) {
  console.error('Usage: node scripts/process_battle_asset.cjs <inputImagePath> <specimenId>');
  process.exit(1);
}
processBattleAsset(inputPath, specimenId).catch((err) => {
  console.error(err);
  process.exit(1);
});
