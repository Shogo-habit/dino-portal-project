export interface CounterReading {
  num: number;
  kanji: string;
  reading: string;
  isSpecial?: boolean;
}

export interface CounterGroup {
  id: string;
  unit: string;
  unitKana: string;
  title: string;
  targetItem: string;
  icon: string;
  iconImage: string;
  color: string;
  softBg: string;
  ruleTip: string;
  readings: CounterReading[];
}

export const COUNTER_GROUPS: CounterGroup[] = [
  {
    id: 'hiki',
    unit: '匹',
    unitKana: 'ひき',
    title: 'ひき（匹）',
    targetItem: 'ちいさな恐竜・どうぶつ',
    icon: '🦖',
    iconImage: '/images/learn/icons/cnt-hiki.webp',
    color: '#16a34a',
    softBg: '#dcfce7',
    ruleTip: '1・6・8・10は「ぴき」、3は「びき」に かわるよ！',
    readings: [
      { num: 1, kanji: '1匹', reading: 'いっぴき', isSpecial: true },
      { num: 2, kanji: '2匹', reading: 'にひき' },
      { num: 3, kanji: '3匹', reading: 'さんびき', isSpecial: true },
      { num: 4, kanji: '4匹', reading: 'よんひき' },
      { num: 5, kanji: '5匹', reading: 'ごひき' },
      { num: 6, kanji: '6匹', reading: 'ろっぴき', isSpecial: true },
      { num: 7, kanji: '7匹', reading: 'ななひき' },
      { num: 8, kanji: '8匹', reading: 'はっぴき', isSpecial: true },
      { num: 9, kanji: '9匹', reading: 'きゅうひき' },
      { num: 10, kanji: '10匹', reading: 'じゅっぴき', isSpecial: true },
    ],
  },
  {
    id: 'tou',
    unit: '頭',
    unitKana: 'とう',
    title: 'とう（頭）',
    targetItem: 'おおきな恐竜（ティラノ・ブラキオなど）',
    icon: '🦕',
    iconImage: '/images/learn/icons/cnt-tou.webp',
    color: '#0284c7',
    softBg: '#e0f2fe',
    ruleTip: '人間より おおきな 恐竜や ゾウは「とう」で かぞえるよ！',
    readings: [
      { num: 1, kanji: '1頭', reading: 'いっとう', isSpecial: true },
      { num: 2, kanji: '2頭', reading: 'にとう' },
      { num: 3, kanji: '3頭', reading: 'さんとう' },
      { num: 4, kanji: '4頭', reading: 'よんとう' },
      { num: 5, kanji: '5頭', reading: 'ごとう' },
      { num: 6, kanji: '6頭', reading: 'ろくとう' },
      { num: 7, kanji: '7頭', reading: 'ななとう' },
      { num: 8, kanji: '8頭', reading: 'はっとう', isSpecial: true },
      { num: 9, kanji: '9頭', reading: 'きゅうとう' },
      { num: 10, kanji: '10頭', reading: 'じゅっとう', isSpecial: true },
    ],
  },
  {
    id: 'ko',
    unit: '個',
    unitKana: 'こ',
    title: 'こ（個）',
    targetItem: '恐竜の たまご・まるい 石',
    icon: '🥚',
    iconImage: '/images/learn/icons/cnt-ko.webp',
    color: '#ea580c',
    softBg: '#ffedd5',
    ruleTip: '1・6・8・10は ちいさい「っ」が はいるよ！',
    readings: [
      { num: 1, kanji: '1個', reading: 'いっこ', isSpecial: true },
      { num: 2, kanji: '2個', reading: 'にこ' },
      { num: 3, kanji: '3個', reading: 'さんこ' },
      { num: 4, kanji: '4個', reading: 'よんこ' },
      { num: 5, kanji: '5個', reading: 'ごこ' },
      { num: 6, kanji: '6個', reading: 'ろっこ', isSpecial: true },
      { num: 7, kanji: '7個', reading: 'ななこ' },
      { num: 8, kanji: '8個', reading: 'はっこ', isSpecial: true },
      { num: 9, kanji: '9個', reading: 'きゅうこ' },
      { num: 10, kanji: '10個', reading: 'じゅっこ', isSpecial: true },
    ],
  },
  {
    id: 'mai',
    unit: '枚',
    unitKana: 'まい',
    title: 'まい（枚）',
    targetItem: 'はっぱ・うろこ・恐竜カード',
    icon: '🍃',
    iconImage: '/images/learn/icons/cnt-mai.webp',
    color: '#15803d',
    softBg: '#ecfdf5',
    ruleTip: 'うすくて ひらたい ものは ぜんぶ「まい」！読みかたが かわらないよ！',
    readings: [
      { num: 1, kanji: '1枚', reading: 'いちまい' },
      { num: 2, kanji: '2枚', reading: 'にまい' },
      { num: 3, kanji: '3枚', reading: 'さんまい' },
      { num: 4, kanji: '4枚', reading: 'よんまい' },
      { num: 5, kanji: '5枚', reading: 'ごまい' },
      { num: 6, kanji: '6枚', reading: 'ろくまい' },
      { num: 7, kanji: '7枚', reading: 'ななまい' },
      { num: 8, kanji: '8枚', reading: 'はちまい' },
      { num: 9, kanji: '9枚', reading: 'きゅうまい' },
      { num: 10, kanji: '10枚', reading: 'じゅうまい' },
    ],
  },
  {
    id: 'hon',
    unit: '本',
    unitKana: 'ほん',
    title: 'ほん（本）',
    targetItem: '恐竜の 歯・ツメ・ツノ・ホネ',
    icon: '🦷',
    iconImage: '/images/learn/icons/cnt-hon.webp',
    color: '#7c3aed',
    softBg: '#ede9fe',
    ruleTip: 'ほそながい ものは「ほん」！1・6・8・10は「ぽん」、3は「ぼん」！',
    readings: [
      { num: 1, kanji: '1本', reading: 'いっぽん', isSpecial: true },
      { num: 2, kanji: '2本', reading: 'にほん' },
      { num: 3, kanji: '3本', reading: 'さんぼん', isSpecial: true },
      { num: 4, kanji: '4本', reading: 'よんほん' },
      { num: 5, kanji: '5本', reading: 'ごほん' },
      { num: 6, kanji: '6本', reading: 'ろっぽん', isSpecial: true },
      { num: 7, kanji: '7本', reading: 'ななほん' },
      { num: 8, kanji: '8本', reading: 'はっぽん', isSpecial: true },
      { num: 9, kanji: '9本', reading: 'きゅうほん' },
      { num: 10, kanji: '10本', reading: 'じゅっぽん', isSpecial: true },
    ],
  },
  {
    id: 'nin',
    unit: '人',
    unitKana: 'にん',
    title: 'にん（人）',
    targetItem: '恐竜はかせ・おともだち・かぞく',
    icon: '🧑‍🔬',
    iconImage: '/images/learn/icons/cnt-nin.webp',
    color: '#db2777',
    softBg: '#fce7f3',
    ruleTip: '1人は「ひとり」、2人は「ふたり」、4人は「よにん」になるよ！',
    readings: [
      { num: 1, kanji: '1人', reading: 'ひとり', isSpecial: true },
      { num: 2, kanji: '2人', reading: 'ふたり', isSpecial: true },
      { num: 3, kanji: '3人', reading: 'さんにん' },
      { num: 4, kanji: '4人', reading: 'よにん', isSpecial: true },
      { num: 5, kanji: '5人', reading: 'ごにん' },
      { num: 6, kanji: '6人', reading: 'ろくにん' },
      { num: 7, kanji: '7人', reading: 'ななにん（しちにん）' },
      { num: 8, kanji: '8人', reading: 'はちにん' },
      { num: 9, kanji: '9人', reading: 'きゅうにん' },
      { num: 10, kanji: '10人', reading: 'じゅうにん' },
    ],
  },
];
