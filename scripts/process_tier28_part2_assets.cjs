const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { execSync } = require('child_process');

const dinos = [
  {
    id: 'lokiceratops',
    name: 'ロキケラトプス',
    realLength: 6.7,
    realHeight: 2.4,
    zoom: 1.15
  },
  {
    id: 'spicomellus',
    name: 'スピコメルス',
    realLength: 3.5,
    realHeight: 1.1,
    zoom: 1.15
  },
  {
    id: 'duonychus',
    name: 'ドゥオニクス',
    realLength: 3.0,
    realHeight: 2.2,
    zoom: 1.15
  },
  {
    id: 'khankhuuluu',
    name: 'カンクウルウ',
    realLength: 4.5,
    realHeight: 1.6,
    zoom: 1.15
  },
  {
    id: 'joaquinraptor',
    name: 'ホアキンラプトル',
    realLength: 7.0,
    realHeight: 2.2,
    zoom: 1.15
  }
];

const imagesPngDir = path.resolve('images_png');
const cyberPngDir = path.resolve('images_png/cyber');
const publicImagesDir = path.resolve('public/images');
const publicCyberDir = path.resolve('public/images/cyber');

async function processMainImage(dino) {
  const extensions = ['.jpeg', '.jpg', '.png', '.webp'];
  let inputPath = null;
  for (const ext of extensions) {
    const p = path.join(imagesPngDir, `${dino.id}${ext}`);
    if (fs.existsSync(p)) {
      inputPath = p;
      break;
    }
  }

  if (!inputPath) {
    console.log(`ℹ️ [Main] No input found for ${dino.id} in images_png/`);
    return false;
  }

  const outputPath = path.join(publicImagesDir, `${dino.id}.webp`);
  await sharp(inputPath)
    .resize(1024, 1024, { fit: 'cover' })
    .webp({ quality: 90 })
    .toFile(outputPath);
  console.log(`✅ [Main] Processed: ${dino.id}.webp`);
  return true;
}

async function processCyberImage(dino) {
  const extensions = ['.jpeg', '.jpg', '.png', '.webp'];
  let inputPath = null;
  for (const ext of extensions) {
    const p1 = path.join(cyberPngDir, `${dino.id}${ext}`);
    const p2 = path.join(imagesPngDir, `${dino.id}_cyber${ext}`);
    if (fs.existsSync(p1)) {
      inputPath = p1;
      break;
    } else if (fs.existsSync(p2)) {
      inputPath = p2;
      break;
    }
  }

  if (!inputPath) {
    console.log(`ℹ️ [Cyber] No input found for ${dino.id} in images_png/cyber/`);
    return false;
  }

  const outputPath = path.join(publicCyberDir, `${dino.id}.webp`);
  const resultJson = execSync(`node "scripts/process_cyber_asset.cjs" "${inputPath}" "${outputPath}"`, { encoding: 'utf8' });
  const scan = JSON.parse(resultJson);

  const calibratedHeight = Math.round(dino.realHeight * scan.contentWidthPx / dino.realLength);
  const ratio = (scan.contentWidthPx / scan.contentHeightPx).toFixed(2);
  const targetRatio = (dino.realLength / dino.realHeight).toFixed(2);

  const mdPath = path.resolve(`src/content/dinosaurs/${dino.id}.md`);
  if (fs.existsSync(mdPath)) {
    let md = fs.readFileSync(mdPath, 'utf8');
    md = md.replace(/bottomGap:\s*\d+/, `bottomGap: ${scan.bottomGap}`);
    md = md.replace(/contentHeightPx:\s*\d+/, `contentHeightPx: ${calibratedHeight}`);
    fs.writeFileSync(mdPath, md, 'utf8');
    console.log(`📝 Updated ${dino.id}.md (contentHeightPx: ${calibratedHeight}, drawnHeight: ${scan.contentHeightPx}, bottomGap: ${scan.bottomGap}, L:H=${ratio} vs target ${targetRatio})`);
  }

  console.log(`✅ [Cyber] Processed: ${dino.id}.webp (drawnHeight: ${scan.contentHeightPx}, drawnWidth: ${scan.contentWidthPx})`);
  return true;
}

async function main() {
  console.log('=== Processing Tier 28 Part 2 Assets ===');
  for (const dino of dinos) {
    await processMainImage(dino);
    await processCyberImage(dino);
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
