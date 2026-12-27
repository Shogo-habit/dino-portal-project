import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import fs from 'node:fs';
import path from 'node:path';

function getPageLastmod(url) {
  try {
    const pathname = new URL(url).pathname;
    const dinoMatch = pathname.match(/^\/dictionary\/([^/]+)\/$/);
    if (dinoMatch) {
      const p = path.join(process.cwd(), 'src/content/dinosaurs', `${dinoMatch[1]}.md`);
      if (fs.existsSync(p)) return fs.statSync(p).mtime.toISOString();
    }
    const topicMatch = pathname.match(/^\/topics\/([^/]+)\/$/);
    if (topicMatch) {
      const p = path.join(process.cwd(), 'src/content/topics', `${topicMatch[1]}.md`);
      if (fs.existsSync(p)) return fs.statSync(p).mtime.toISOString();
    }
  } catch (_) {}
  return new Date().toISOString();
}

// https://astro.build/config
export default defineConfig({
  site: 'https://dino-portal.com',
  trailingSlash: 'always',
  redirects: {
    '/dictionary/kamuyasaurus': '/dictionary/kamuysaurus/',
    '/dictionary/tambatitanis': '/dictionary/tambatitan/',
    '/topics/popular-dinosaur-ranking': '/topics/popular-dinosaur-ranking-kids/',
  },
  integrations: [sitemap({
    filter: (page) => 
      page !== 'https://dino-portal.com/my-collection/' && 
      page !== 'https://dino-portal.com/my-collection' &&
      !page.includes('/admin/') &&
      !page.includes('/size-comparison/test'),
    serialize(item) {
      item.lastmod = getPageLastmod(item.url);
      return item;
    },
  }), mdx()],
});