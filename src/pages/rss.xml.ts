import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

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

export const GET: APIRoute = async () => {
  const topics = await getCollection('topics');
  const sorted = topics.slice().sort((a, b) => {
    const da = a.data.updatedDate || a.data.date;
    const db = b.data.updatedDate || b.data.date;
    return db.localeCompare(da);
  });

  const site = 'https://dino-portal.com';
  const itemsXml = sorted.map(t => {
    const url = `${site}/topics/${t.id}/`;
    const pubDate = toRfc2822(t.data.updatedDate || t.data.date);
    return `    <item>
      <title>${escapeXml(t.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(t.data.summary)}</description>
    </item>`;
  }).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>恐竜図鑑 DINO-PORTAL｜最新学説・特集記事フィード</title>
    <link>${site}/</link>
    <description>一次学術文献と最新古生物学に基づく390種以上のデジタル恐竜図鑑と特集記事アーカイブ。</description>
    <language>ja</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${site}/rss.xml" rel="self" type="application/rss+xml" />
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
