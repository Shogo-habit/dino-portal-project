import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import fs from 'node:fs';
import path from 'node:path';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getMimeType(imagePath: string): string {
  const lower = imagePath.toLowerCase();
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  return 'image/webp';
}

const FEATURED_ORDER = [
  'tyrannosaurus', 'triceratops', 'spinosaurus', 'velociraptor', 'brachiosaurus',
  'stegosaurus', 'ankylosaurus', 'mosasaurus', 'pteranodon', 'quetzalcoatlus',
  'argentinosaurus', 'patagotitan', 'giganotosaurus', 'allosaurus', 'carnotaurus',
  'parasaurolophus', 'pachycephalosaurus', 'therizinosaurus', 'deinocheirus', 'baryonyx',
  'fukuiraptor', 'kamuysaurus', 'tambatitan', 'sasayamagnomus', 'wakayama-soryu',
  'dilophosaurus', 'yutyrannus', 'borealopelta', 'plesiosaurus', 'elasmosaurus',
];

export const GET: APIRoute = async () => {
  const dinosaurs = await getCollection('dinosaurs');
  const orderMap = new Map(FEATURED_ORDER.map((id, idx) => [id, idx]));

  const sorted = dinosaurs.slice().sort((a, b) => {
    const oa = orderMap.has(a.id) ? orderMap.get(a.id)! : 9999;
    const ob = orderMap.has(b.id) ? orderMap.get(b.id)! : 9999;
    if (oa !== ob) return oa - ob;
    return a.data.kana.localeCompare(b.data.kana, 'ja');
  });

  const site = 'https://dino-portal.com';
  // Pinterest RSS ingests up to ~200 newest items smoothly; prioritize top 100 specimens
  const feedItems = sorted.slice(0, 100);
  const now = Date.now();

  const itemsXml = feedItems.map((entry, idx) => {
    const d = entry.data;
    const url = `${site}/dictionary/${entry.id}/`;
    const verticalRel = `images/pinterest/dinosaurs/${entry.id}.jpg`;
    const hasVertical = fs.existsSync(path.join(process.cwd(), 'public', verticalRel));
    const chosenImg = hasVertical ? verticalRel : d.image.replace(/^\/+/, '');
    const imgUrl = `${site}/${chosenImg}`;
    const mime = getMimeType(chosenImg);
    const pubDate = new Date(now - idx * 3600 * 1000).toUTCString();
    const title = `【恐竜図鑑】${d.name}（${d.scientificName}）｜${d.era}・全長${d.length}`;
    const desc = `${d.description} 生息時代：${d.era}／分類：${d.group}／食性：${d.diet}／全長：${d.length}。人間との1:1実寸サイズ比較も公開中！ #恐竜 #恐竜図鑑 #${d.name} #古生物`;
    return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(desc)}</description>
      <enclosure url="${escapeXml(imgUrl)}" type="${mime}" length="0" />
      <media:content url="${escapeXml(imgUrl)}" medium="image" type="${mime}" />
    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>恐竜図鑑 DINO-PORTAL｜古生物・恐竜標本アーカイブ</title>
    <link>${site}/dictionary/</link>
    <description>385種以上の恐竜・翼竜・海生爬虫類を1:1実寸サイズ比較と最新学説で網羅する次世代恐竜図鑑。</description>
    <language>ja</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${site}/pinterest-dinosaurs.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
