export interface JapanDinoPrefecture {
  id: string;
  prefecture: string;
  hiragana: string;
  region: string;
  dinoId: string;
  dinoName: string;
  museum: string;
  fact: string;
  color: string;
}

export const JAPAN_DINO_PREFECTURES: JapanDinoPrefecture[] = [
  {
    id: 'fukui',
    prefecture: '福井県',
    hiragana: 'ふくいけん',
    region: '中部',
    dinoId: 'fukuiraptor',
    dinoName: 'フクイラプトル',
    museum: '福井県立恐竜博物館（勝山市）',
    fact: '日本でいちばん多く恐竜化石が見つかる「恐竜王国」！世界三大恐竜博物館もあるよ。',
    color: '#16a34a',
  },
  {
    id: 'hokkaido',
    prefecture: '北海道',
    hiragana: 'ほっかいどう',
    region: '北海道',
    dinoId: 'kamuysaurus',
    dinoName: 'カムイサウルス（むかわ竜）',
    museum: 'むかわ町穂別博物館',
    fact: 'むかわ町で全身の8割以上がつながった日本最大級の恐竜「カムイサウルス」が見つかったよ！',
    color: '#0284c7',
  },
  {
    id: 'hyogo',
    prefecture: '兵庫県',
    hiragana: 'ひょうごけん',
    region: '近畿',
    dinoId: 'tambatitan',
    dinoName: 'タンバティタニス（丹波竜）',
    museum: '丹波竜化石工房 ちーたんの館',
    fact: '丹波市で巨大な草食恐竜「丹波竜」や、2024年命名の小さな角竜ササヤマグノームスが見つかったよ！',
    color: '#ea580c',
  },
  {
    id: 'fukushima',
    prefecture: '福島県',
    hiragana: 'ふくしまけん',
    region: '東北',
    dinoId: 'futabasaurus',
    dinoName: 'フタバサウルス（フタバスズキリュウ）',
    museum: 'いわき市石炭・化石館 ほるる',
    fact: '高校生が発見した有名な首長竜「フタバスズキリュウ」のふるさとだよ！',
    color: '#0ea5e9',
  },
  {
    id: 'wakayama',
    prefecture: '和歌山県',
    hiragana: 'わかやまけん',
    region: '近畿',
    dinoId: 'wakayama-soryu',
    dinoName: 'ワカヤマソウリュウ',
    museum: '和歌山県立自然博物館',
    fact: '有田川町でアジア初となる巨大な海の王者モササウルス類の「ワカヤマソウリュウ」が見つかったよ！',
    color: '#6366f1',
  },
  {
    id: 'awaji',
    prefecture: '兵庫県（淡路島）',
    hiragana: 'ひょうごけん あわじしま',
    region: '近畿',
    dinoId: 'yamatosaurus',
    dinoName: 'ヤマトサウルス',
    museum: '兵庫県立人と自然の博物館',
    fact: '淡路島の海の地層から、日本最古級のハドロサウルス類「ヤマトサウルス」が見つかったよ！',
    color: '#d97706',
  },
  {
    id: 'tamba-small',
    prefecture: '兵庫県（丹波篠山）',
    hiragana: 'ひょうごけん たんばささやま',
    region: '近畿',
    dinoId: 'sasayamagnomus',
    dinoName: 'ササヤマグノームス',
    museum: '太古の生きもの館',
    fact: '2024年に新種発表された、全長約80cmのかわいい小型角竜だよ！',
    color: '#db2777',
  },
  {
    id: 'fukui-herb',
    prefecture: '福井県（勝山市）',
    hiragana: 'ふくいけん かつやまし',
    region: '中部',
    dinoId: 'fukuisaurus',
    dinoName: 'フクイサウルス',
    museum: 'かつやまディノパーク',
    fact: 'フクイラプトルと同じ地層から見つかった、日本を代表する植物食恐竜だよ！',
    color: '#15803d',
  },
];
