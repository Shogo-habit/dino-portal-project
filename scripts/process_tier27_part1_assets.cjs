const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { execSync } = require('child_process');

const dinos = [
  {
    id: 'aquilops',
    name: 'アキロプス',
    realLength: 0.6,
    realHeight: 0.25,
    zoom: 1.3
  },
  {
    id: 'lythronax',
    name: 'リトロナクス',
    realLength: 8.0,
    realHeight: 2.4,
    zoom: 1.15
  },
  {
    id: 'talarurus',
    name: 'タラルルス',
    realLength: 5.0,
    realHeight: 1.6,
    zoom: 1.15
  },
  {
    id: 'buitreraptor',
    name: 'ブイトレラプトル',
    realLength: 1.5,
    realHeight: 0.6,
    zoom: 1.2
  },
  {
    id: 'tupuxuara',
    name: 'トゥプクスアラ',
    realLength: 2.5,
    realHeight: 2.2,
    zoom: 1.15
  }
];

const imagesPngDir = path.resolve('images_png');
const cyberPngDir = path.resolve('images_png/cyber');
const publicImagesDir = path.resolve('public/images');
const publicCyberDir = path.resolve('public/images/cyber');
const boundsPath = path.resolve('src/data/cyberDrawnBounds.json');

let boundsData = {};
if (fs.existsSync(boundsPath)) {
  boundsData = JSON.parse(fs.readFileSync(boundsPath, 'utf8'));
}

async function processMainImage(dino) {
  // Check possible inputs
  const extensions = ['.png', '.webp', '.jpg', '.jpeg'];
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
  const extensions = ['.png', '.webp', '.jpg', '.jpeg'];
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
  
  // Update markdown file
  const mdPath = path.resolve(`src/content/dinosaurs/${dino.id}.md`);
  if (fs.existsSync(mdPath)) {
    let md = fs.readFileSync(mdPath, 'utf8');
    md = md.replace(/bottomGap:\s*\d+/, `bottomGap: ${scan.bottomGap}`);
    md = md.replace(/contentHeightPx:\s*\d+/, `contentHeightPx: ${calibratedHeight}`);
    fs.writeFileSync(mdPath, md, 'utf8');
    console.log(`📝 Updated ${dino.id}.md (contentHeightPx: ${calibratedHeight}, bottomGap: ${scan.bottomGap})`);
  }

  // Update bounds
  boundsData[dino.id] = {
    top: scan.topGap || (1024 - scan.contentHeightPx - scan.bottomGap),
    bottom: 1024 - scan.bottomGap,
    left: scan.leftGap,
    right: 1024 - (scan.leftGap + scan.contentWidthPx),
    drawnHeight: scan.contentHeightPx,
    drawnWidth: scan.contentWidthPx
  };

  console.log(`✅ [Cyber] Processed: ${dino.id}.webp (drawnHeight: ${scan.contentHeightPx})`);
  return true;
}

async function main() {
  console.log("=== Processing Tier 27 Part 1 Assets ===");
  for (const dino of dinos) {
    await processMainImage(dino);
    await processCyberImage(dino);
  }
  fs.writeFileSync(boundsPath, JSON.stringify(boundsData, null, 2), 'utf8');
  console.log("💾 Updated cyberDrawnBounds.json");
}

main().catch(console.error);
