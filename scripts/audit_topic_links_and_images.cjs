const fs = require('fs');
const path = require('path');

const topicsDir = path.join(__dirname, '../src/content/topics');
const dinosDir = path.join(__dirname, '../src/content/dinosaurs');
const publicDir = path.join(__dirname, '../public');

// 既存の恐竜ID一覧
const dinoIds = new Set(
  fs.readdirSync(dinosDir)
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace(/\.md$/, ''))
);

// 既存のトピックID一覧
const topicIds = new Set(
  fs.readdirSync(topicsDir)
    .filter(f => f.endsWith('.md'))
    .map(f => f.replace(/\.md$/, ''))
);

// 既知の静的ルート
const knownRoutes = new Set([
  '/',
  '/dictionary/',
  '/carnivores/',
  '/herbivores/',
  '/japan-dinosaurs/',
  '/japan-map/',
  '/size-comparison/',
  '/quiz/',
  '/period/triassic/',
  '/period/jurassic/',
  '/period/cretaceous/',
  '/topics/',
  '/about/',
  '/privacy/',
  '/terms/',
  '/contact/',
  '/sitemap.xml'
]);

function checkLinksAndImages(dir, type) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'));
  let totalIssues = 0;
  const reports = [];

  for (const file of files) {
    const filePath = path.join(dir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const fileIssues = [];

    // 1. frontmatter の image / cyberImage チェック
    const imgMatches = content.matchAll(/^(?:image|cyberImage):\s*['"]?([^'"\r\n]+)['"]?/gm);
    for (const m of imgMatches) {
      let imgPath = m[1].trim();
      // Tier 27 Part 1 等で画像生成待ちのプレースホルダー等はスキップできるが確認
      if (imgPath.startsWith('/')) imgPath = imgPath.slice(1);
      const fullImgPath = path.join(publicDir, imgPath);
      if (!fs.existsSync(fullImgPath)) {
        fileIssues.push(`Frontmatter image not found: ${m[1]}`);
      }
    }

    // 2. 本文中のMarkdown画像チェック
    const mdImgRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
    let m;
    while ((m = mdImgRegex.exec(content)) !== null) {
      let src = m[2].trim().split(' ')[0];
      if (src.startsWith('http://') || src.startsWith('https://')) continue;
      if (src.startsWith('/')) src = src.slice(1);
      const fullPath = path.join(publicDir, src);
      if (!fs.existsSync(fullPath)) {
        fileIssues.push(`Markdown image not found: ${m[2]}`);
      }
    }

    // 3. HTML img タグのチェック
    const htmlImgRegex = /<img[^>]+src=["']([^"']+)["']/g;
    while ((m = htmlImgRegex.exec(content)) !== null) {
      let src = m[1].trim();
      if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('//') || src.startsWith('data:')) continue;
      if (src.startsWith('/')) src = src.slice(1);
      const fullPath = path.join(publicDir, src);
      if (!fs.existsSync(fullPath)) {
        fileIssues.push(`HTML img tag src not found: ${m[1]}`);
      }
    }

    // 4. Markdownリンクのチェック
    const mdLinkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    while ((m = mdLinkRegex.exec(content)) !== null) {
      let href = m[2].trim().split(' ')[0];
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#') || href.startsWith('mailto:')) {
        continue;
      }
      const cleanHref = href.split('?')[0].split('#')[0];
      const dictMatch = cleanHref.match(/^\/dictionary\/([a-zA-Z0-9_\-]+)\/?$/);
      if (dictMatch) {
        const id = dictMatch[1];
        if (!dinoIds.has(id)) {
          fileIssues.push(`Broken dinosaur link: /dictionary/${id}/`);
        }
        continue;
      }
      const topMatch = cleanHref.match(/^\/topics\/([a-zA-Z0-9_\-]+)\/?$/);
      if (topMatch) {
        const id = topMatch[1];
        if (!topicIds.has(id)) {
          fileIssues.push(`Broken topic link: /topics/${id}/`);
        }
        continue;
      }
      let normalizedHref = cleanHref;
      if (!normalizedHref.endsWith('/') && !path.extname(normalizedHref)) {
        normalizedHref += '/';
      }
      if (!knownRoutes.has(normalizedHref)) {
        fileIssues.push(`Unknown internal route: ${href}`);
      }
    }

    // 5. HTML a タグのチェック
    const htmlLinkRegex = /<a[^>]+href=["']([^"']+)["']/g;
    while ((m = htmlLinkRegex.exec(content)) !== null) {
      let href = m[1].trim();
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#') || href.startsWith('mailto:')) {
        continue;
      }
      const cleanHref = href.split('?')[0].split('#')[0];
      const dictMatch = cleanHref.match(/^\/dictionary\/([a-zA-Z0-9_\-]+)\/?$/);
      if (dictMatch) {
        const id = dictMatch[1];
        if (!dinoIds.has(id)) {
          fileIssues.push(`Broken dinosaur link in HTML <a>: /dictionary/${id}/`);
        }
        continue;
      }
      const topMatch = cleanHref.match(/^\/topics\/([a-zA-Z0-9_\-]+)\/?$/);
      if (topMatch) {
        const id = topMatch[1];
        if (!topicIds.has(id)) {
          fileIssues.push(`Broken topic link in HTML <a>: /topics/${id}/`);
        }
        continue;
      }
    }

    if (fileIssues.length > 0) {
      totalIssues += fileIssues.length;
      reports.push({ file, issues: fileIssues });
    }
  }

  return { totalIssues, reports };
}

console.log('=== Checking Topics ===');
const topicsResult = checkLinksAndImages(topicsDir, 'topics');
console.log(`Found ${topicsResult.totalIssues} issues in topics.`);
for (const r of topicsResult.reports) {
  console.log(`\n📄 ${r.file}:`);
  for (const iss of r.issues) {
    console.log(`   ❌ ${iss}`);
  }
}

console.log('\n=== Checking Dinosaurs (links only) ===');
// 恐竜ファイルは Tier 27 Part 1 の画像保留分（リトロナクス等）があるため、リンク切れのみ厳密チェック
const dinoFiles = fs.readdirSync(dinosDir).filter(f => f.endsWith('.md'));
let dinoLinkIssues = 0;
for (const file of dinoFiles) {
  const content = fs.readFileSync(path.join(dinosDir, file), 'utf8');
  const mdLinkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let m;
  while ((m = mdLinkRegex.exec(content)) !== null) {
    let href = m[2].trim().split(' ')[0];
    if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) continue;
    const cleanHref = href.split('?')[0].split('#')[0];
    const dictMatch = cleanHref.match(/^\/dictionary\/([a-zA-Z0-9_\-]+)\/?$/);
    if (dictMatch && !dinoIds.has(dictMatch[1])) {
      console.log(`Broken dino link in ${file}: /dictionary/${dictMatch[1]}/`);
      dinoLinkIssues++;
    }
  }
}
console.log(`Dinosaur links audit complete! Found ${dinoLinkIssues} broken links.`);
