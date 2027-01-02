const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const ROOT = process.cwd();
const OUT_TOPICS = path.join(ROOT, 'public/images/pinterest/topics');
const OUT_DINOS = path.join(ROOT, 'public/images/pinterest/dinosaurs');
const OUT_FEATURES = path.join(ROOT, 'public/images/pinterest/features');

fs.mkdirSync(OUT_TOPICS, { recursive: true });
fs.mkdirSync(OUT_DINOS, { recursive: true });
fs.mkdirSync(OUT_FEATURES, { recursive: true });

const FEATURED_PAGES = [
  {
    id: 'phylogeny',
    category: 'theory',
    title: '古生物・恐竜 5億年の大系統図｜カンブリア紀から鳥類までの進化ツリー',
    summary: 'アノマロカリスやディメトロドンから恐竜・翼竜・海生爬虫類・現代の鳥類まで、5億年の進化の枝分かれをインタラクティブに辿れる完全系統図アーカイブ。',
    image: 'images/topics/dinosaurs-evolved-into-birds.webp',
  },
  {
    id: 'posters',
    category: 'museum_goods',
    title: '【無料印刷】恐竜1:1サイズ比較ポスターPDF 全5枚セット｜A4・A3対応',
    summary: '人気恐竜・超巨大種・日本の恐竜・恐竜博2027注目種・海と空の怪物を人間(1.7m)と同一縮尺で比較できる無料印刷ポスターPDF！子ども部屋や自由研究に最適。',
    image: 'images/posters/popular-dinosaurs-scale-poster.webp',
  },
  {
    id: 'size-comparison',
    category: 'ranking',
    title: '【400種×1:1実寸】恐竜サイズ比較シミュレータ｜自分の身長と並べて比較！',
    summary: '全400種の骨格＆リアル対決画像で恐竜の大きさを1:1実寸比較！お子さまの身長入力や比較カード画像保存にも対応した国内最大級の体験型シミュレータ。',
    image: 'images/topics/dinosaur-size-ranking/dinosaur_size_ranking.webp',
  },
];

const FEATURED_DINOS = [
  'tyrannosaurus', 'triceratops', 'spinosaurus', 'velociraptor', 'brachiosaurus',
  'stegosaurus', 'ankylosaurus', 'mosasaurus', 'pteranodon', 'quetzalcoatlus',
  'argentinosaurus', 'patagotitan', 'giganotosaurus', 'allosaurus', 'carnotaurus',
  'parasaurolophus', 'pachycephalosaurus', 'therizinosaurus', 'deinocheirus', 'baryonyx',
  'fukuiraptor', 'kamuysaurus', 'tambatitan', 'sasayamagnomus', 'wakayama-soryu',
  'dilophosaurus', 'yutyrannus', 'borealopelta', 'plesiosaurus', 'elasmosaurus',
];

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseFrontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return {};
  const fm = {};
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*"(.*)"\s*$/);
    if (kv) fm[kv[1]] = kv[2];
  }
  return fm;
}

function wrapJapanese(text, maxChars, maxLines) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  const lines = [];
  let current = '';
  for (const ch of clean) {
    current += ch;
    if (current.length >= maxChars) {
      lines.push(current);
      current = '';
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && clean.length > lines.join('').length) {
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, Math.max(1, maxChars - 1)) + '…';
  }
  return lines;
}

function getAccentForDino(group, diet) {
  const g = group || '';
  const d = diet || '';
  if (g.includes('翼竜')) return { color: '#c084fc', label: '中生代の翼竜' };
  if (g.includes('魚竜') || g.includes('首長竜') || g.includes('海棲') || g.includes('海生')) return { color: '#38bdf8', label: '海生爬虫類' };
  if (d.includes('肉食') || d.includes('魚食')) return { color: '#ff4d6d', label: `${g.split('（')[0]}・肉食` };
  if (d.includes('草食') || d.includes('植物食')) return { color: '#00ffaa', label: `${g.split('（')[0]}・植物食` };
  return { color: '#ffd166', label: g.split('（')[0] || '古生物' };
}

function getCategoryLabel(cat) {
  if (cat === 'ranking') return { color: '#ffd166', label: '恐竜ランキング・比較' };
  if (cat === 'museum_goods') return { color: '#00ffaa', label: '博物館・図鑑・グッズ' };
  if (cat === 'theory') return { color: '#00f2ff', label: '最新古生物学・学説' };
  if (cat === 'basics') return { color: '#38bdf8', label: '恐竜の基礎知識' };
  return { color: '#c084fc', label: '恐竜徹底解説ガイド' };
}

async function generateDinoPin(id, fm) {
  const srcImg = path.join(ROOT, 'public', (fm.image || '').replace(/^\/+/, ''));
  if (!fs.existsSync(srcImg)) return false;

  const W = 1000, H = 1500;
  const accent = getAccentForDino(fm.group, fm.diet);
  const nameFontSize = (fm.name || '').length > 10 ? 52 : (fm.name || '').length > 8 ? 58 : 66;
  const lenText = (fm.length || '不明').replace(/（.*?）/g, '').slice(0, 12);
  const eraText = (fm.era || '中生代').replace(/（.*?）/g, '').slice(0, 10);
  const weightText = (fm.weight || '不明').replace(/（.*?）/g, '').slice(0, 11);

  const imgBuf = await sharp(srcImg)
    .resize(900, 880, { fit: 'contain', background: { r: 4, g: 12, b: 22, alpha: 1 } })
    .toBuffer();

  const svg = Buffer.from(`
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#030a14"/>
        <stop offset="100%" stop-color="#071829"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg)"/>
    <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="20" fill="none" stroke="#00f2ff" stroke-opacity="0.45" stroke-width="3"/>

    <rect x="64" y="64" width="320" height="46" rx="8" fill="#00f2ff" fill-opacity="0.14" stroke="#00f2ff" stroke-width="2"/>
    <text x="224" y="95" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="22" font-weight="bold" fill="#00f2ff">恐竜図鑑 DINO-PORTAL</text>

    <rect x="650" y="64" width="286" height="46" rx="8" fill="${accent.color}" fill-opacity="0.16" stroke="${accent.color}" stroke-width="2"/>
    <text x="793" y="95" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="21" font-weight="bold" fill="${accent.color}">${esc(accent.label.slice(0, 12))}</text>

    <text x="500" y="1092" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="${nameFontSize}" font-weight="900" fill="#ffffff">${esc(fm.name)}</text>
    <text x="500" y="1146" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="28" font-style="italic" fill="#00f2ff">${esc((fm.scientificName || '').slice(0, 38))}</text>

    <rect x="64" y="1186" width="276" height="118" rx="12" fill="#0a2033" stroke="#00f2ff" stroke-opacity="0.35" stroke-width="2"/>
    <text x="202" y="1228" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="22" fill="#89b8c7">全長</text>
    <text x="202" y="1278" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="30" font-weight="bold" fill="#ffffff">${esc(lenText)}</text>

    <rect x="362" y="1186" width="276" height="118" rx="12" fill="#0a2033" stroke="#00f2ff" stroke-opacity="0.35" stroke-width="2"/>
    <text x="500" y="1228" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="22" fill="#89b8c7">生息時代</text>
    <text x="500" y="1278" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="28" font-weight="bold" fill="#ffffff">${esc(eraText)}</text>

    <rect x="660" y="1186" width="276" height="118" rx="12" fill="#0a2033" stroke="#00f2ff" stroke-opacity="0.35" stroke-width="2"/>
    <text x="798" y="1228" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="22" fill="#89b8c7">推定体重</text>
    <text x="798" y="1278" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="28" font-weight="bold" fill="#ffffff">${esc(weightText)}</text>

    <rect x="64" y="1346" width="872" height="82" rx="14" fill="#00f2ff"/>
    <text x="500" y="1399" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="29" font-weight="900" fill="#030a14">人間(170cm)との1:1実寸サイズ比較を見る ➔</text>
  </svg>`);

  await sharp(svg)
    .composite([{ input: imgBuf, top: 132, left: 50 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT_DINOS, `${id}.jpg`));
  return true;
}

async function generateTopicPin(id, fm, outDir = OUT_TOPICS) {
  const srcImg = path.join(ROOT, 'public', (fm.image || '').replace(/^\/+/, ''));
  if (!fs.existsSync(srcImg)) return false;

  const W = 1000, H = 1500;
  const cat = getCategoryLabel(fm.category);
  const titleLines = wrapJapanese(fm.title, 15, 3);
  const summaryLines = wrapJapanese(fm.summary, 24, 4);

  const imgBuf = await sharp(srcImg)
    .resize(900, 540, { fit: 'cover' })
    .toBuffer();

  const titleSvg = titleLines.map((line, i) =>
    `<text x="500" y="${202 + i * 68}" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="48" font-weight="900" fill="${i === 0 ? cat.color : '#ffffff'}">${esc(line)}</text>`
  ).join('\n');

  const summarySvg = summaryLines.map((line, i) =>
    `<text x="104" y="${1078 + i * 54}" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="30" fill="#eaf7fa">${esc(line)}</text>`
  ).join('\n');

  const svg = Buffer.from(`
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#050d1a"/>
        <stop offset="100%" stop-color="#0c1f35"/>
      </linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#bg2)"/>
    <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="20" fill="none" stroke="${cat.color}" stroke-opacity="0.55" stroke-width="3"/>

    <rect x="64" y="64" width="330" height="46" rx="8" fill="${cat.color}" fill-opacity="0.16" stroke="${cat.color}" stroke-width="2"/>
    <text x="229" y="95" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="22" font-weight="bold" fill="${cat.color}">${esc(cat.label)}</text>

    <text x="936" y="95" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="22" font-weight="bold" fill="#89b8c7">DINO-PORTAL</text>

    ${titleSvg}

    <rect x="64" y="1010" width="872" height="295" rx="14" fill="#071829" stroke="#00f2ff" stroke-opacity="0.3" stroke-width="2"/>
    ${summarySvg}

    <rect x="64" y="1346" width="872" height="82" rx="14" fill="${cat.color}"/>
    <text x="500" y="1399" text-anchor="middle" font-family="Hiragino Kaku Gothic ProN, Hiragino Sans, sans-serif" font-size="29" font-weight="900" fill="#050d1a">DINO-PORTAL で詳しい解説を読む ➔</text>
  </svg>`);

  await sharp(svg)
    .composite([{ input: imgBuf, top: 425, left: 50 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(outDir, `${id}.jpg`));
  return true;
}

async function main() {
  // 0. Featured interactive pages
  let featureCount = 0;
  for (const fp of FEATURED_PAGES) {
    if (await generateTopicPin(fp.id, fp, OUT_FEATURES)) featureCount++;
  }

  // 1. All topics
  const topicFiles = fs.readdirSync(path.join(ROOT, 'src/content/topics'))
    .filter(f => f.endsWith('.md') && !f.startsWith('_'));
  let topicCount = 0;
  for (const f of topicFiles) {
    const id = f.replace(/\.md$/, '');
    const fm = parseFrontmatter(fs.readFileSync(path.join(ROOT, 'src/content/topics', f), 'utf8'));
    if (await generateTopicPin(id, fm)) topicCount++;
  }

  // 2. Top 100 dinosaurs (matching pinterest-dinosaurs.xml order)
  const dinoFiles = fs.readdirSync(path.join(ROOT, 'src/content/dinosaurs'))
    .filter(f => f.endsWith('.md'));
  const orderMap = new Map(FEATURED_DINOS.map((id, idx) => [id, idx]));
  const dinoEntries = dinoFiles.map(f => {
    const id = f.replace(/\.md$/, '');
    const fm = parseFrontmatter(fs.readFileSync(path.join(ROOT, 'src/content/dinosaurs', f), 'utf8'));
    return { id, fm };
  }).sort((a, b) => {
    const oa = orderMap.has(a.id) ? orderMap.get(a.id) : 9999;
    const ob = orderMap.has(b.id) ? orderMap.get(b.id) : 9999;
    if (oa !== ob) return oa - ob;
    return (a.fm.kana || '').localeCompare(b.fm.kana || '', 'ja');
  }).slice(0, 100);

  let dinoCount = 0;
  for (const item of dinoEntries) {
    if (await generateDinoPin(item.id, item.fm)) dinoCount++;
  }

  console.log(`Generated Pinterest vertical pins: ${featureCount} features + ${topicCount} topics + ${dinoCount} dinosaurs`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
