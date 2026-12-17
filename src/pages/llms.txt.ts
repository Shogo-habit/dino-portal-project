import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const [dinosaurs, topics] = await Promise.all([
    getCollection('dinosaurs'),
    getCollection('topics'),
  ]);

  const sortedTopics = topics.slice().sort((a, b) => {
    const da = a.data.updatedDate || a.data.date;
    const db = b.data.updatedDate || b.data.date;
    return db.localeCompare(da);
  });

  const site = 'https://dino-portal.com';

  const lines: string[] = [
    '# 恐竜図鑑 DINO-PORTAL (Dino-Portal Lab)',
    '',
    `> 一次学術論文（Nature, Science, Cretaceous Research, PeerJ, PLOS ONE 等）と公的博物館データに基づき、${dinosaurs.length}種以上の恐竜・古生物を1:1実寸サイズ比較と最新学説で網羅する日本最大級の次世代デジタル恐竜図鑑。`,
    '',
    '## サイト概要・編集方針',
    `- [トップページ](${site}/): ${dinosaurs.length}種以上の恐竜・古生物アーカイブ入口`,
    `- [恐竜図鑑一覧](${site}/dictionary/): 五十音・時代・食性・分類群別検索`,
    `- [運営者情報・編集方針・訂正ポリシー](${site}/about/): 一次文献に基づく検証体制と訂正方針`,
    `- [RSSフィード](${site}/rss.xml): 特集記事の最新更新フィード`,
    '',
    '## 主要ピラーページ（時代別・生態別・系統別）',
    `- [三畳紀の古生物完全ガイド](${site}/period/triassic/)`,
    `- [ジュラ紀の恐竜完全ガイド](${site}/period/jurassic/)`,
    `- [白亜紀の恐竜完全ガイド](${site}/period/cretaceous/)`,
    `- [最強の肉食恐竜図鑑](${site}/carnivores/)`,
    `- [巨大草食恐竜図鑑](${site}/herbivores/)`,
    `- [中生代の海生爬虫類図鑑](${site}/marine-reptiles/)`,
    `- [中生代の翼竜図鑑](${site}/pterosaurs/)`,
    `- [日本の恐竜完全名鑑](${site}/japan-dinosaurs/)`,
    `- [日本の恐竜・古生物 発掘年表＆都道府県別データベース](${site}/japan-dinosaurs/timeline/)`,
    `- [獣脚類図鑑](${site}/group/theropods/)`,
    `- [竜脚類図鑑](${site}/group/sauropods/)`,
    `- [角竜類図鑑](${site}/group/ceratopsians/)`,
    `- [鳥脚類図鑑](${site}/group/ornithopods/)`,
    `- [鎧竜類図鑑](${site}/group/ankylosaurs/)`,
    `- [剣竜類図鑑](${site}/group/stegosaurs/)`,
    '',
    '## インタラクティブ機能・無料教材',
    `- [恐竜時代1.8億年の進化タイムライン](${site}/timeline/): 三畳紀・ジュラ紀・白亜紀の前期・中期・後期（全9区分・代表46種）をスクロールで旅する中生代パノラマ年表`,
    `- [実寸サイズ比較シミュレータ](${site}/size-comparison/): 人間・現代動物・旅客機・恐竜同士の1:1実寸比較`,
    `- [恐竜1:1実寸対決アーカイブ](${site}/vs/): ティラノサウルス vs スピノサウルス等人気24カードの1:1実寸リアル比較＆最新学説検証`,
    `- [無料1:1サイズ比較ポスターPDF](${site}/posters/): A4・A3印刷対応の人気種・超巨大種・日本の恐竜サイズ比較ポスター3枚セット（自由研究・子ども部屋向け）`,
    `- [世界恐竜発見マップ](${site}/world-map/): 世界各国の化石産地マップ`,
    `- [日本恐竜発掘マップ](${site}/japan-map/): 日本国内の恐竜産地マップ`,
    `- [恐竜博士クイズ](${site}/quiz/): 初級〜博士号・恐竜学検定モード`,
    '',
    `## 特集・解説記事（全${sortedTopics.length}本）`,
    ...sortedTopics.map(t => `- [${t.data.title}](${site}/topics/${t.id}/): ${t.data.summary}`),
    '',
    `## 個別図鑑標本（全${dinosaurs.length}種収録）`,
    `すべての個別標本ページは \`${site}/dictionary/{id}/\` で公開されており、学名・生息年代・全長・体重・一次参考文献・人間との1:1骨格実寸比較図を収録しています。`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
