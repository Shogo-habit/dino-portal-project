export interface TimeAxisNode {
  id: string;
  label: string;
  sublabel: string;
  icon: string;
  color: string;
  bg: string;
  explanation: string;
  example: string;
}

export interface WeekdayDino {
  index: number; // 0 = Sunday .. 6 = Saturday
  shortJa: string;
  ja: string;
  hiragana: string;
  en: string;
  enKana: string;
  kanjiHint: string;
  dinoId: string;
  dinoName: string;
  dinoImage: string;
  color: string;
}

export interface WeatherItem {
  id: string;
  icon: string;
  ja: string;
  en: string;
  dinoMessage: string;
}

export const TIME_AXIS_NODES: TimeAxisNode[] = [
  {
    id: 'ancient',
    label: 'おおむかし',
    sublabel: '約6,600万年以上まえ',
    icon: '🦕',
    color: '#15803d',
    bg: '#dcfce7',
    explanation: '人間がまだうまれていなかった、とってもとっても古いじだい！ティラノサウルスやトリケラトプスが地球をあるいていたよ。',
    example: '「おおむかし、地球には大きな恐竜がすんでいたよ！」',
  },
  {
    id: 'past',
    label: 'むかし',
    sublabel: 'ずっとまえ',
    icon: '🕰️',
    color: '#b45309',
    bg: '#fef3c7',
    explanation: 'お父さん・お母さんやおじいちゃん・おばあちゃんが子どもだったころや、自分が赤ちゃんだったころのことだよ。',
    example: '「むかし、ぼくは まだあかちゃんだったよ！」',
  },
  {
    id: 'day-before-yesterday',
    label: 'おととい',
    sublabel: '2日まえ',
    icon: '⏪',
    color: '#475569',
    bg: '#f1f5f9',
    explanation: '「きのう」の、もうひとつまえの日のことだよ！',
    example: '「おとといは こうえんで あそんだよ！」',
  },
  {
    id: 'yesterday',
    label: 'きのう',
    sublabel: '1日まえ',
    icon: '◀️',
    color: '#0369a1',
    bg: '#e0f2fe',
    explanation: '「きょう」のすぐまえの、1日まえのことだよ。きのうの夜にねて、朝おきたら「きょう」になるよ！',
    example: '「きのうの よるごはんは カレーだったよ！」',
  },
  {
    id: 'today',
    label: 'きょう（いま）',
    sublabel: 'この1日',
    icon: '⭐',
    color: '#dc2626',
    bg: '#fee2e2',
    explanation: 'まさに「いま」すごしている、この1日のことだよ！',
    example: '「きょうは 恐竜ラボで べんきょうしているよ！」',
  },
  {
    id: 'tomorrow',
    label: 'あした',
    sublabel: '1日あと',
    icon: '▶️',
    color: '#ea580c',
    bg: '#ffedd5',
    explanation: 'きょうの夜にねて、つぎの朝におきたらやってくる1日のことだよ！',
    example: '「あしたは なにをして あそぼうかな？」',
  },
  {
    id: 'day-after-tomorrow',
    label: 'あさって',
    sublabel: '2日あと',
    icon: '⏩',
    color: '#7c3aed',
    bg: '#ede9fe',
    explanation: '「あした」の、もうひとつさきの日のことだよ！',
    example: '「あさっては みんなで おでかけだ！」',
  },
  {
    id: 'future',
    label: 'みらい',
    sublabel: 'これからさき',
    icon: '🚀',
    color: '#2563eb',
    bg: '#dbeafe',
    explanation: 'きみが大きくなって大人になったころや、これからさきにやってくる新しいじだいのことだよ！',
    example: '「みらいには 恐竜はかせに なりたいな！」',
  },
];

export const WEEKDAY_DINOS: WeekdayDino[] = [
  {
    index: 0,
    shortJa: '日',
    ja: '日曜日',
    hiragana: 'にちようび',
    en: 'Sunday',
    enKana: 'サンデー',
    kanjiHint: 'おひさま（太陽）の日',
    dinoId: 'tyrannosaurus',
    dinoName: 'ティラノサウルス',
    dinoImage: '/images/dinosaurs/tyrannosaurus/main.webp',
    color: '#ef4444',
  },
  {
    index: 1,
    shortJa: '月',
    ja: '月曜日',
    hiragana: 'げつようび',
    en: 'Monday',
    enKana: 'マンデー',
    kanjiHint: 'おつきさま（月）の日',
    dinoId: 'brachiosaurus',
    dinoName: 'ブラキオサウルス',
    dinoImage: '/images/dinosaurs/brachiosaurus/main.webp',
    color: '#f59e0b',
  },
  {
    index: 2,
    shortJa: '火',
    ja: '火曜日',
    hiragana: 'かようび',
    en: 'Tuesday',
    enKana: 'チューズデー',
    kanjiHint: 'メラメラ「ひ」の日',
    dinoId: 'triceratops',
    dinoName: 'トリケラトプス',
    dinoImage: '/images/dinosaurs/triceratops/main.webp',
    color: '#f97316',
  },
  {
    index: 3,
    shortJa: '水',
    ja: '水曜日',
    hiragana: 'すいようび',
    en: 'Wednesday',
    enKana: 'ウェンズデー',
    kanjiHint: 'ジャブジャブ「みず」の日',
    dinoId: 'spinosaurus',
    dinoName: 'スピノサウルス',
    dinoImage: '/images/dinosaurs/spinosaurus/main.webp',
    color: '#0ea5e9',
  },
  {
    index: 4,
    shortJa: '木',
    ja: '木曜日',
    hiragana: 'もくようび',
    en: 'Thursday',
    enKana: 'サーズデー',
    kanjiHint: 'みどりの「き」の日',
    dinoId: 'stegosaurus',
    dinoName: 'ステゴサウルス',
    dinoImage: '/images/dinosaurs/stegosaurus/main.webp',
    color: '#16a34a',
  },
  {
    index: 5,
    shortJa: '金',
    ja: '金曜日',
    hiragana: 'きんようび',
    en: 'Friday',
    enKana: 'フライデー',
    kanjiHint: 'キラキラ「きん」の日',
    dinoId: 'ankylosaurus',
    dinoName: 'アンキロサウルス',
    dinoImage: '/images/dinosaurs/ankylosaurus/main.webp',
    color: '#eab308',
  },
  {
    index: 6,
    shortJa: '土',
    ja: '土曜日',
    hiragana: 'どようび',
    en: 'Saturday',
    enKana: 'サタデー',
    kanjiHint: 'だいちの「つち」の日',
    dinoId: 'velociraptor',
    dinoName: 'ヴェロキラプトル',
    dinoImage: '/images/dinosaurs/velociraptor/main.webp',
    color: '#6366f1',
  },
];

export const WEATHER_ITEMS: WeatherItem[] = [
  { id: 'sunny', icon: '☀️', ja: 'はれ', en: 'Sunny', dinoMessage: 'おひさまピカピカ！恐竜たちも元気におさんぽ日和だよ！' },
  { id: 'cloudy', icon: '☁️', ja: 'くもり', en: 'Cloudy', dinoMessage: 'くもがいっぱい！すずしくて探検しやすいね！' },
  { id: 'rainy', icon: '☔', ja: 'あめ', en: 'Rainy', dinoMessage: 'しとしと雨の日！おうちで恐竜図鑑やクイズであそぼう！' },
  { id: 'snowy', icon: '⛄', ja: 'ゆき', en: 'Snowy', dinoMessage: 'さむい雪の日！フサフサ羽毛のユティラヌスは大よろこび！' },
  { id: 'thunder', icon: '⚡', ja: 'かみなり', en: 'Thunder', dinoMessage: 'ゴロゴロかみなり！おうちの中で安全にすごそうね！' },
];
