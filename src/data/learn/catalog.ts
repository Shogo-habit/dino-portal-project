export type LearnCategoryId = 'words' | 'math' | 'time' | 'map' | 'print';

export interface LearnCategory {
  id: LearnCategoryId;
  label: string;
  icon: string;
  iconImage: string;
  color: string;
  softBg: string;
  description: string;
}

export interface LearnModuleItem {
  id: string;
  category: LearnCategoryId;
  title: string;
  subtitle: string;
  ageRange: string;
  href?: string;
  status: 'live' | 'coming_soon';
  icon: string;
  iconImage: string;
  highlights: string[];
}

export const LEARN_CATEGORIES: LearnCategory[] = [
  {
    id: 'words',
    label: 'ことば・えいご',
    icon: '🔤',
    iconImage: '/images/learn/icons/abc.webp',
    color: '#15803d',
    softBg: '#dcfce7',
    description: 'ABC・あいうえお・かぞえかた・いろやかたちを恐竜でたのしく覚えよう！',
  },
  {
    id: 'math',
    label: 'かず・さんすう',
    icon: '🔢',
    iconImage: '/images/learn/icons/numbers.webp',
    color: '#c2410c',
    softBg: '#ffedd5',
    description: '日英のかず・桁のしくみ・たしざんひきざん・大きさくらべにチャレンジ！',
  },
  {
    id: 'time',
    label: 'じかん・くらし',
    icon: '⏰',
    iconImage: '/images/learn/icons/clock.webp',
    color: '#0369a1',
    softBg: '#e0f2fe',
    description: 'とけいの読み方・曜日・カレンダー・きのう/きょう/あした・季節を学ぼう！',
  },
  {
    id: 'map',
    label: 'ちず・せかい',
    icon: '🌍',
    iconImage: '/images/learn/icons/world.webp',
    color: '#6d28d9',
    softBg: '#ede9fe',
    description: '恐竜が見つかった世界の国や、日本の都道府県を地図とクイズで探検しよう！',
  },
  {
    id: 'print',
    label: 'かみでまなぶ',
    icon: '🖨️',
    iconImage: '/images/learn/icons/print.webp',
    color: '#b45309',
    softBg: '#fef3c7',
    description: 'おうちでA4印刷できる無料ポスターやワークシートをまとめてダウンロード！',
  },
];

export const LEARN_MODULES: LearnModuleItem[] = [
  // 1. ことば・えいご
  {
    id: 'abc',
    category: 'words',
    title: '恐竜ABC（アルファベット図鑑）',
    subtitle: 'AからZまで26頭の恐竜でアルファベットと英語の発音をたのしく学ぼう！',
    ageRange: '3〜8さい',
    href: '/learn/abc/',
    status: 'live',
    icon: '🔤',
    iconImage: '/images/learn/icons/abc.webp',
    highlights: ['英語音声よみあげ', '4たくミニクイズ', '無料A4ポスターPDF'],
  },
  {
    id: 'kana',
    category: 'words',
    title: '恐竜あいうえお表',
    subtitle: 'ひらがな・カタカナ全46文字を400種の恐竜イラストといっしょに覚えよう！無料A4表付き。',
    ageRange: '3〜6さい',
    href: '/learn/kana/',
    status: 'live',
    icon: 'あ',
    iconImage: '/images/learn/icons/kana.webp',
    highlights: ['ひらがな・カタカナ', '音声よみあげ＆クイズ', '無料A4あいうえお表'],
  },
  {
    id: 'counters',
    category: 'words',
    title: '恐竜のかぞえかた（助数詞）',
    subtitle: '1ぴき・2ひき・3びき、1ぽん・3ぼん、ひとり・ふたり…日本語のかぞえかたを恐竜モチーフで体験！',
    ageRange: '4〜8さい',
    href: '/learn/counters/',
    status: 'live',
    icon: '🥚',
    iconImage: '/images/learn/icons/counters.webp',
    highlights: ['匹・頭・個・枚・本・人', '濁音の変化がわかる', '無料A4かぞえかた表'],
  },
  {
    id: 'words-basics',
    category: 'words',
    title: 'いろ・かたち・はんたいことば',
    subtitle: 'おおきい⇔ちいさい、ながい⇔みじかい、色や体のパーツを日英でまなぼう！',
    ageRange: '2〜6さい',
    href: '/learn/words/',
    status: 'live',
    icon: '🎨',
    iconImage: '/images/learn/icons/words.webp',
    highlights: ['日英バイリンガル', 'はんたいことば', 'からだのパーツ'],
  },

  // 2. かず・さんすう
  {
    id: 'numbers',
    category: 'math',
    title: 'かずと桁（日英 1〜100）',
    subtitle: '恐竜のたまご10個パックで「10のまとまり」と日本語・英語の数をマスター！無料A4かず表付き。',
    ageRange: '3〜7さい',
    href: '/learn/numbers/',
    status: 'live',
    icon: '🥚',
    iconImage: '/images/learn/icons/numbers.webp',
    highlights: ['たまご10こパック視覚化', '日英よみあげ＆クイズ', '無料A4かず表(1〜100)'],
  },
  {
    id: 'math',
    category: 'math',
    title: '恐竜けいさん（たしざん・ひきざん・かけざん・おかね）',
    subtitle: '恐竜のストーリー問題やショップごっこで四則演算とお金の計算をたのしく練習！',
    ageRange: '5〜8さい',
    href: '/learn/math/',
    status: 'live',
    icon: '➕',
    iconImage: '/images/learn/icons/math.webp',
    highlights: ['たしざん・ひきざん', 'かけざん入門', 'おかねごっこ'],
  },
  {
    id: 'size',
    category: 'math',
    title: 'どっちがおおきい？（キッズ版サイズ比較）',
    subtitle: '恐竜とバス・小学生をならべて「おおきい・ちいさい」「ながい・みじかい」を体感！',
    ageRange: '3〜7さい',
    href: '/learn/size/',
    status: 'live',
    icon: '📏',
    iconImage: '/images/learn/icons/size.webp',
    highlights: ['本館400種データ連動', '2たくバトルクイズ', 'メートル入門'],
  },

  // 3. じかん・くらし
  {
    id: 'clock',
    category: 'time',
    title: 'とけいのよみかた',
    subtitle: '針を指でうごかして「いま なんじ？」を学ぼう！ティラノサウルスの1日・4たくクイズ・A4プリント付き。',
    ageRange: '4〜8さい',
    href: '/learn/clock/',
    status: 'live',
    icon: '⏰',
    iconImage: '/images/learn/icons/clock.webp',
    highlights: ['動かせるSVG時計', 'レベル別4たくクイズ', '無料A4練習プリント'],
  },
  {
    id: 'time',
    category: 'time',
    title: 'じかんの感覚・ようび・カレンダー',
    subtitle: '「きのう・きょう・あした」「おおむかし・みらい」、日英の曜日やカレンダー・天気を毎朝楽しく学ぼう！',
    ageRange: '4〜8さい',
    href: '/learn/time/',
    status: 'live',
    icon: '📅',
    iconImage: '/images/learn/icons/calendar.webp',
    highlights: ['きょうの恐竜ボード', 'おおむかし〜みらい', '無料A4ようび＆じかん表'],
  },

  // 4. ちず・せかい
  {
    id: 'world',
    category: 'map',
    title: '恐竜で覚える世界の国・大陸',
    subtitle: 'モンゴル・アルゼンチン・カナダなど、国旗と代表恐竜をセットで楽しく覚えよう！無料A4ポスター付き。',
    ageRange: '5〜8さい',
    href: '/learn/world/',
    status: 'live',
    icon: '🌍',
    iconImage: '/images/learn/icons/world.webp',
    highlights: ['7大陸・12の国', '英語音声＆4たくクイズ', '無料A4せかい恐竜ポスター'],
  },
  {
    id: 'japan',
    category: 'map',
    title: '恐竜で覚える日本の都道府県',
    subtitle: '福井・北海道・兵庫など化石が見つかった都道府県と、全国のおすすめ恐竜博物館！',
    ageRange: '5〜8さい',
    href: '/learn/japan/',
    status: 'live',
    icon: '🗾',
    iconImage: '/images/learn/icons/japan.webp',
    highlights: ['発掘県4たくクイズ', '日本の恐竜図鑑連動', '博物館ガイド'],
  },

  // 5. かみでまなぶ
  {
    id: 'print-all',
    category: 'print',
    title: '無料A4プリント・ポスターPDFまとめ（全7種）',
    subtitle: 'ABC表・あいうえお表・とけいプリント・ようび表・1〜100かず表・かぞえかた表・せかいの国表を一括DL！',
    ageRange: '全年齢',
    href: '/learn/print/',
    status: 'live',
    icon: '🖨️',
    iconImage: '/images/learn/icons/print.webp',
    highlights: ['全7種のA4無料PDF', '登録不要で即DL', 'おうち印刷対応'],
  },
  {
    id: 'print-abc',
    category: 'print',
    title: '無料A4ポスター：恐竜ABCアルファベット表',
    subtitle: 'おうちの壁やトイレに貼って覚えられる！フルカラー高画質のA4印刷PDF。',
    ageRange: '3〜8さい',
    href: '/learn/abc/#poster-download',
    status: 'live',
    icon: '🖨️',
    iconImage: '/images/learn/icons/abc.webp',
    highlights: ['A4サイズ無料PDF', 'A〜Z全26頭収録', '登録不要で即DL'],
  },
  {
    id: 'print-clock',
    category: 'print',
    title: '無料A4プリント：恐竜とけい れんしゅうプリント',
    subtitle: '赤と青のカラー時計で「ちょうど・はん・5分きざみ」の8問をえんぴつで練習！こたえ付き。',
    ageRange: '4〜8さい',
    href: '/learn/clock/#clock-poster',
    status: 'live',
    icon: '⏰',
    iconImage: '/images/learn/icons/clock.webp',
    highlights: ['A4サイズ無料PDF', '8問＋こたえ付き', '登録不要で即DL'],
  },
  {
    id: 'print-time',
    category: 'print',
    title: '無料A4ポスター：恐竜 ようび＆じかん表',
    subtitle: '7つの曜日（日英＋恐竜）と「おおむかし〜きのう・きょう・あした〜みらい」を1枚に図解！',
    ageRange: '4〜8さい',
    href: '/learn/time/#time-poster',
    status: 'live',
    icon: '📅',
    iconImage: '/images/learn/icons/calendar.webp',
    highlights: ['A4サイズ無料PDF', '日英の曜日＋時間軸', '登録不要で即DL'],
  },
  {
    id: 'print-numbers',
    category: 'print',
    title: '無料A4ポスター：恐竜かず表 1〜100（日英）',
    subtitle: '10のまとまりで色分けされた1〜100かず表＋英語の数ガイド付きフルカラーポスター！',
    ageRange: '3〜7さい',
    href: '/learn/numbers/#numbers-poster',
    status: 'live',
    icon: '🔢',
    iconImage: '/images/learn/icons/numbers.webp',
    highlights: ['A4サイズ無料PDF', '10のまとまり色分け', '英語ガイド付き'],
  },
  {
    id: 'print-counters',
    category: 'print',
    title: '無料A4ポスター：恐竜 かぞえかた表（助数詞）',
    subtitle: '匹・頭・個・枚・本・人の1〜10を1枚に収録！読み方が変わるポイントを黄色枠で強調。',
    ageRange: '4〜8さい',
    href: '/learn/counters/#counters-poster',
    status: 'live',
    icon: '🦖',
    iconImage: '/images/learn/icons/counters.webp',
    highlights: ['A4サイズ無料PDF', '6単位の1〜10網羅', '変化ポイント色分け'],
  },
  {
    id: 'print-world',
    category: 'print',
    title: '無料A4ポスター：せかいの国×代表恐竜マップ表',
    subtitle: '7大陸12か国の国名（日英）と代表恐竜イラストを1枚にまとめたフルカラーポスター！',
    ageRange: '5〜8さい',
    href: '/learn/world/#world-poster',
    status: 'live',
    icon: '🌍',
    iconImage: '/images/learn/icons/world.webp',
    highlights: ['A4サイズ無料PDF', '7大陸12か国収録', '登録不要で即DL'],
  },
  {
    id: 'print-scale',
    category: 'print',
    title: '無料ポスター：恐竜1:1実寸サイズ比較表',
    subtitle: '人気恐竜8種や日本の恐竜を実寸比率で並べた大迫力ポスター（本館配布ページへ）。',
    ageRange: '全年齢',
    href: '/posters/',
    status: 'live',
    icon: '📐',
    iconImage: '/images/learn/icons/size.webp',
    highlights: ['本館人気ポスター3種', 'A3/A4印刷対応', '自由研究にも'],
  },
];
