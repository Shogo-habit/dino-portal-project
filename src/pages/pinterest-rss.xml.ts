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

function toRfc2822(dotDate: string): string {
  const iso = dotDate.replace(/\./g, '-') + 'T09:00:00+09:00';
  const d = new Date(iso);
  return isNaN(d.getTime()) ? new Date().toUTCString() : d.toUTCString();
}

function getMimeType(imagePath: string): string {
  const lower = imagePath.toLowerCase();
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  return 'image/webp';
}

export const GET: APIRoute = async () => {
  const topics = await getCollection('topics');
  const sorted = topics.slice().sort((a, b) => {
    const da = a.data.updatedDate || a.data.date;
    const db = b.data.updatedDate || b.data.date;
    return db.localeCompare(da);
  });

  const site = 'https://dino-portal.com';

  const featuredPages = [
    {
      path: '/phylogeny/',
      title: '古生物・恐竜 5億年の大系統図｜カンブリア紀から鳥類までの進化ツリー | DINO-PORTAL',
      summary: 'アノマロカリスやディメトロドンから恐竜・翼竜・海生爬虫類・現代の鳥類まで、5億年の進化の枝分かれをインタラクティブに辿れる完全系統図アーカイブ。',
      verticalRel: 'images/pinterest/features/phylogeny.jpg',
      fallbackRel: 'images/topics/dinosaurs-evolved-into-birds.webp',
      date: '2027.01.02',
    },
    {
      path: '/posters/',
      title: '【無料印刷】恐竜1:1サイズ比較ポスターPDF 全5枚セット｜子ども部屋・自由研究に最適 | DINO-PORTAL',
      summary: '人気恐竜・超巨大種・日本の恐竜・恐竜博2027注目種・海と空の怪物を人間(1.7m)と同一縮尺で比較できる無料A4・A3印刷ポスターPDF。登録不要で今すぐダウンロード！',
      verticalRel: 'images/pinterest/features/posters.jpg',
      fallbackRel: 'images/posters/popular-dinosaurs-scale-poster.webp',
      date: '2027.01.02',
    },
    {
      path: '/size-comparison/',
      title: '【400種×1:1実寸】恐竜サイズ比較シミュレータ｜自分の身長とティラノサウルスを比較！ | DINO-PORTAL',
      summary: '全400種の透過骨格＆リアル対決画像で恐竜の大きさを1:1実寸比較！お子さまの身長入力や比較カード画像保存にも対応した国内最大級の体験型シミュレータ。',
      verticalRel: 'images/pinterest/features/size-comparison.jpg',
      fallbackRel: 'images/topics/dinosaur-size-ranking/dinosaur_size_ranking.webp',
      date: '2027.01.02',
    },
  ];

  const featureItemsXml = featuredPages.map(fp => {
    const url = `${site}${fp.path}`;
    const hasVertical = fs.existsSync(path.join(process.cwd(), 'public', fp.verticalRel));
    const chosenImg = hasVertical ? fp.verticalRel : fp.fallbackRel;
    const imgUrl = `${site}/${chosenImg}`;
    const mime = getMimeType(chosenImg);
    const pubDate = toRfc2822(fp.date);
    return `    <item>
      <title>${escapeXml(fp.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(`${fp.summary} #恐竜 #恐竜図鑑 #古生物 #自由研究 #DINOPORTAL`)}</description>
      <enclosure url="${escapeXml(imgUrl)}" type="${mime}" length="0" />
      <media:content url="${escapeXml(imgUrl)}" medium="image" type="${mime}" />
    </item>`;
  }).join('\n');

  const itemsXml = [featureItemsXml, ...sorted.map(t => {
    const url = `${site}/topics/${t.id}/`;
    const verticalRel = `images/pinterest/topics/${t.id}.jpg`;
    const hasVertical = fs.existsSync(path.join(process.cwd(), 'public', verticalRel));
    const chosenImg = hasVertical ? verticalRel : t.data.image.replace(/^\/+/, '');
    const imgUrl = `${site}/${chosenImg}`;
    const mime = getMimeType(chosenImg);
    const pubDate = toRfc2822(t.data.updatedDate || t.data.date);
    return `    <item>
      <title>${escapeXml(t.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(`${t.data.summary} #恐竜 #恐竜図鑑 #古生物 #DINOPORTAL`)}</description>
      <enclosure url="${escapeXml(imgUrl)}" type="${mime}" length="0" />
      <media:content url="${escapeXml(imgUrl)}" medium="image" type="${mime}" />
    </item>`;
  })].join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>恐竜図鑑 DINO-PORTAL｜特集記事・最新学説＆ランキング</title>
    <link>${site}/topics/</link>
    <description>最新古生物学と一次学術論文に基づく恐竜特集記事・ランキング・博物館ガイド。</description>
    <language>ja</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${site}/pinterest-rss.xml" rel="self" type="application/rss+xml" />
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
