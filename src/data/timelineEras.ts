export type MajorPeriod = 'triassic' | 'jurassic' | 'cretaceous';

export interface TimelineSpeciesItem {
  /** src/content/dinosaurs/[id].md のID */
  id: string;
  /** この時代における象徴的な役割・見どころ（短い一言） */
  highlight: string;
}

export interface ExtinctionDivider {
  id: string;
  title: string;
  mya: string;
  subtitle: string;
  description: string;
  accentColor: string;
}

export interface TimelineEra {
  id: string;
  majorPeriod: MajorPeriod;
  majorPeriodLabel: string;
  subPeriodLabel: string;
  fullLabel: string;
  myaRange: string;
  myaStart: number;
  myaEnd: number;
  tagline: string;
  summary: string;
  accentColor: string;
  bgGlowPrimary: string;
  bgGlowSecondary: string;
  periodGuideUrl?: string;
  periodGuideLabel?: string;
  extinctionAfter?: ExtinctionDivider;
  species: TimelineSpeciesItem[];
}

/**
 * 中生代・恐竜時代1.8億年の進化タイムライン定義
 * ※ species 配列に恐竜IDを追加・並び替えするだけでタイムラインに即時反映されます。
 */
export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'triassic-early',
    majorPeriod: 'triassic',
    majorPeriodLabel: '三畳紀',
    subPeriodLabel: '前期',
    fullLabel: '三畳紀 前期',
    myaRange: '約2億5200万〜2億4700万年前',
    myaStart: 252,
    myaEnd: 247,
    tagline: '史上最大の大量絶滅からの再生・恐竜誕生前夜',
    summary:
      'ペルム紀末の大絶滅で地球生命の9割以上が失われた直後の荒涼とした世界。超大陸パンゲアの沿岸では、いち早く海へ戻った原始的な海生爬虫類たちが新たな生態系を築き始めました。',
    accentColor: '#e07a5f',
    bgGlowPrimary: 'rgba(224, 122, 95, 0.22)',
    bgGlowSecondary: 'rgba(61, 64, 91, 0.25)',
    species: [
      { id: 'utatsusaurus', highlight: '宮城で発見された世界最古級の魚竜' },
    ],
  },
  {
    id: 'triassic-middle',
    majorPeriod: 'triassic',
    majorPeriodLabel: '三畳紀',
    subPeriodLabel: '中期',
    fullLabel: '三畳紀 中期',
    myaRange: '約2億4700万〜2億3700万年前',
    myaStart: 247,
    myaEnd: 237,
    tagline: '二足歩行の萌芽と海へ進出した爬虫類たち',
    summary:
      '乾燥した内陸では恐竜の祖先に近い軽快な主竜類が現れ、一方で浅い海では細長い首やヒレを持つ多様な海生爬虫類が急速に繁栄しました。',
    accentColor: '#f29e4c',
    bgGlowPrimary: 'rgba(242, 158, 76, 0.22)',
    bgGlowSecondary: 'rgba(130, 62, 36, 0.24)',
    species: [
      { id: 'euparkeria', highlight: '恐竜の祖先に近い軽快な二足歩行爬虫類' },
      { id: 'tanystropheus', highlight: '体長の大半が首という奇抜な沿岸爬虫類' },
      { id: 'nothosaurus', highlight: '三畳紀の海を泳いだ初期海生爬虫類' },
      { id: 'cymbospondylus', highlight: '全長10mに達した初期の巨大魚竜' },
    ],
  },
  {
    id: 'triassic-late',
    majorPeriod: 'triassic',
    majorPeriodLabel: '三畳紀',
    subPeriodLabel: '後期',
    fullLabel: '三畳紀 後期',
    myaRange: '約2億3700万〜2億100万年前',
    myaStart: 237,
    myaEnd: 201,
    tagline: '恐竜の誕生と初期放散',
    summary:
      'ついに最初の恐竜たちが南米などで誕生。まだ巨大ワニ類（偽鰐類）が陸の覇権を握る中、俊敏な初期獣脚類や大型化を始めた古竜脚類、そして空へ羽ばたく最古の翼竜が姿を現しました。',
    accentColor: '#f5b700',
    bgGlowPrimary: 'rgba(245, 183, 0, 0.22)',
    bgGlowSecondary: 'rgba(166, 77, 23, 0.24)',
    periodGuideUrl: '/period/triassic/',
    periodGuideLabel: '三畳紀の古生物をすべて見る',
    extinctionAfter: {
      id: 'tj-extinction',
      title: 'T-J大量絶滅',
      mya: '約2億100万年前',
      subtitle: '超大陸パンゲア分裂と巨大火山噴火',
      description:
        '激しい火山活動に伴う気候変動で、陸のライバルだった大型偽鰐類の多くが絶滅。空いた生態系を生き延びた恐竜たちが一気に支配し、「恐竜の時代」が本格的に幕を開けます。',
      accentColor: '#ff5e3a',
    },
    species: [
      { id: 'eoraptor', highlight: '最古級の原始的恐竜・進化の原点' },
      { id: 'herrerasaurus', highlight: '初期生態系に現れた大型肉食恐竜' },
      { id: 'coelophysis', highlight: '軽快な体躯で群れ狩りした初期獣脚類' },
      { id: 'plateosaurus', highlight: '大型化への第一歩を踏み出した古竜脚類' },
      { id: 'eudimorphodon', highlight: '空へ進出した最初期の翼竜' },
      { id: 'postosuchus', highlight: '恐竜の台頭を阻んだ三畳紀の陸上王者' },
    ],
  },
  {
    id: 'jurassic-early',
    majorPeriod: 'jurassic',
    majorPeriodLabel: 'ジュラ紀',
    subPeriodLabel: '前期',
    fullLabel: 'ジュラ紀 前期',
    myaRange: '約2億100万〜1億7400万年前',
    myaStart: 201,
    myaEnd: 174,
    tagline: '大量絶滅を越えた恐竜たちの台頭',
    summary:
      'ライバルが去った地球で、恐竜たちは世界各地へ爆発的に広がりました。頭部にトサカを持つ大型肉食恐竜や初期の鎧恐竜が現れ、海では首長竜が覇権を握り始めます。',
    accentColor: '#34d399',
    bgGlowPrimary: 'rgba(52, 211, 153, 0.22)',
    bgGlowSecondary: 'rgba(6, 78, 59, 0.28)',
    species: [
      { id: 'dilophosaurus', highlight: '2枚のトサカを持つジュラ紀初期の大型捕食者' },
      { id: 'cryolophosaurus', highlight: '南極大陸に君臨した冠トサカの肉食恐竜' },
      { id: 'scelidosaurus', highlight: '剣竜・鎧竜の祖先にあたる初期装盾類' },
      { id: 'plesiosaurus', highlight: 'ジュラ紀の海を象徴する首長竜の代表格' },
      { id: 'dimorphodon', highlight: '大きな頭部と鋭い歯を持つ初期翼竜' },
    ],
  },
  {
    id: 'jurassic-middle',
    majorPeriod: 'jurassic',
    majorPeriodLabel: 'ジュラ紀',
    subPeriodLabel: '中期',
    fullLabel: 'ジュラ紀 中期',
    myaRange: '約1億7400万〜1億6300万年前',
    myaStart: 174,
    myaEnd: 163,
    tagline: '大型化の幕開けと最古の剣竜・鎧竜',
    summary:
      '温暖湿潤な気候と豊かなシダ・針葉樹の森に支えられ、全長20mを超える超長頸の竜脚類や、背中に板やトゲをまとった初期の剣竜・鎧竜が次々と進化しました。',
    accentColor: '#10b981',
    bgGlowPrimary: 'rgba(16, 185, 129, 0.22)',
    bgGlowSecondary: 'rgba(15, 118, 110, 0.26)',
    species: [
      { id: 'megalosaurus', highlight: '世界で初めて科学命名された歴史的肉食恐竜' },
      { id: 'huayangosaurus', highlight: '最初期の姿をとどめる原始的な剣竜' },
      { id: 'shunosaurus', highlight: '尾の先に骨の棍棒を備えた異色の竜脚類' },
      { id: 'spicomellus', highlight: '肋骨にトゲが癒合した世界最古級の鎧竜' },
      { id: 'omeisaurus', highlight: '超長頸化が進んだ東アジアの巨大竜脚類' },
    ],
  },
  {
    id: 'jurassic-late',
    majorPeriod: 'jurassic',
    majorPeriodLabel: 'ジュラ紀',
    subPeriodLabel: '後期',
    fullLabel: 'ジュラ紀 後期',
    myaRange: '約1億6300万〜1億4500万年前',
    myaStart: 163,
    myaEnd: 145,
    tagline: '恐竜の黄金時代・超巨大竜脚類と鳥類の誕生',
    summary:
      'ブラキオサウルスやディプロドクスといった史上屈指の巨大竜脚類と、それを狩るアロサウルスが織りなす恐竜の黄金期。さらに羽毛と翼を持つ始祖鳥が、鳥類への進化の扉を開きました。',
    accentColor: '#06d6a0',
    bgGlowPrimary: 'rgba(6, 214, 160, 0.22)',
    bgGlowSecondary: 'rgba(14, 116, 144, 0.28)',
    periodGuideUrl: '/period/jurassic/',
    periodGuideLabel: 'ジュラ紀の恐竜をすべて見る',
    species: [
      { id: 'allosaurus', highlight: 'ジュラ紀後期の生態系を制した頂点捕食者' },
      { id: 'stegosaurus', highlight: '背中の骨板と尾のスパイクを誇る象徴的剣竜' },
      { id: 'brachiosaurus', highlight: '高所の梢へ首を伸ばした超高層竜脚類' },
      { id: 'diplodocus', highlight: '全長27mの鞭状尾を持つ超長ボディ竜脚類' },
      { id: 'archaeopteryx', highlight: '恐竜と鳥類をつなぐ進化史上の奇跡' },
      { id: 'liopleurodon', highlight: 'ジュラ紀の海を支配した巨大プリオサウルス類' },
    ],
  },
  {
    id: 'cretaceous-early',
    majorPeriod: 'cretaceous',
    majorPeriodLabel: '白亜紀',
    subPeriodLabel: '前期',
    fullLabel: '白亜紀 前期',
    myaRange: '約1億4500万〜1億1000万年前',
    myaStart: 145,
    myaEnd: 110,
    tagline: '羽毛恐竜・鳥脚類・日本恐竜の躍進',
    summary:
      '大陸分裂が進み、各地で独自の恐竜相が花開いた時代。被子植物（花）の出現とともに鳥脚類が栄え、羽毛を持つ小型肉食恐竜や、日本を代表するフクイラプトルもこの時代に活躍しました。',
    accentColor: '#38bdf8',
    bgGlowPrimary: 'rgba(56, 189, 248, 0.22)',
    bgGlowSecondary: 'rgba(30, 58, 138, 0.28)',
    species: [
      { id: 'iguanodon', highlight: '親指のスパイクを持つ白亜紀前期の代表鳥脚類' },
      { id: 'baryonyx', highlight: 'ワニ状の顎で魚を捕らえたスピノサウルス科' },
      { id: 'deinonychus', highlight: '恐竜温血説の引き金となった俊敏なラプトル' },
      { id: 'amargasaurus', highlight: '首に2列のトゲを並べた南米の個性派竜脚類' },
      { id: 'fukuiraptor', highlight: '日本・福井の地層から蘇った肉食恐竜の代表' },
      { id: 'microraptor', highlight: '4枚の翼で森を滑空した小型羽毛恐竜' },
    ],
  },
  {
    id: 'cretaceous-middle',
    majorPeriod: 'cretaceous',
    majorPeriodLabel: '白亜紀',
    subPeriodLabel: '中期（約1億年前）',
    fullLabel: '白亜紀 中期（約1億年前）',
    myaRange: '約1億1000万〜9300万年前',
    myaStart: 110,
    myaEnd: 93,
    tagline: '地球史上最大の巨獣たちが激突した時代',
    summary:
      '南半球ゴンドワナ大陸を中心に、地球史上最大級のティタノサウルス類と、それを襲う超大型カルカロドントサウルス科や水陸両用のスピノサウルスが覇権を競い合った巨獣の時代です。',
    accentColor: '#00f2ff',
    bgGlowPrimary: 'rgba(0, 242, 255, 0.22)',
    bgGlowSecondary: 'rgba(49, 46, 129, 0.30)',
    species: [
      { id: 'patagotitan', highlight: '全長37m級・史上最大クラスのティタノサウルス類' },
      { id: 'spinosaurus', highlight: '巨大な帆とヒレ尾を持つ水陸両用の最大級獣脚類' },
      { id: 'giganotosaurus', highlight: 'ティラノサウルスに匹敵する南米の超大型捕食者' },
      { id: 'argentinosaurus', highlight: '南米の大地を揺るがした伝説の超巨大竜脚類' },
      { id: 'carcharodontosaurus', highlight: 'サメのような鋸歯を持つアフリカの巨大肉食恐竜' },
    ],
  },
  {
    id: 'cretaceous-late',
    majorPeriod: 'cretaceous',
    majorPeriodLabel: '白亜紀',
    subPeriodLabel: '後期',
    fullLabel: '白亜紀 後期',
    myaRange: '約9300万〜6600万年前',
    myaStart: 93,
    myaEnd: 66,
    tagline: '多様性の頂点とK-Pg大量絶滅',
    summary:
      'ティラノサウルス、トリケラトプス、アンキロサウルス、モササウルス、ケツァルコアトルス——陸・海・空のすべてで進化が極限に達した中生代のクライマックス。日本のカムイサウルスもこの時代の終盤に生きました。',
    accentColor: '#f43f5e',
    bgGlowPrimary: 'rgba(244, 63, 94, 0.22)',
    bgGlowSecondary: 'rgba(88, 28, 135, 0.28)',
    periodGuideUrl: '/period/cretaceous/',
    periodGuideLabel: '白亜紀の恐竜をすべて見る',
    extinctionAfter: {
      id: 'kpg-extinction',
      title: 'K-Pg大量絶滅と鳥類への継承',
      mya: '約6600万年前',
      subtitle: 'チクシュルーブ小惑星衝突・中生代の終焉',
      description:
        '直径約10kmの小惑星がメキシコ・ユカタン半島へ衝突。非鳥類型恐竜、翼竜、海生爬虫類は姿を消しましたが、羽毛を持つ小型獣脚類の一系統が「鳥類」として生き残り、現在も私たちの空を飛び続けています。',
      accentColor: '#ff3366',
    },
    species: [
      { id: 'tyrannosaurus', highlight: '史上最強の咬合力を誇る白亜紀末期の絶対王者' },
      { id: 'triceratops', highlight: '3本角と巨大フリルを備えた究極の角竜' },
      { id: 'ankylosaurus', highlight: '全身装甲と尾のハンマーを持つ究極の鎧竜' },
      { id: 'velociraptor', highlight: '高い知能と鋭い鉤爪を持つ羽毛のハンター' },
      { id: 'parasaurolophus', highlight: '長いトサカで鳴き声を響かせたハドロサウルス類' },
      { id: 'mosasaurus', highlight: '白亜紀末期の海を完全支配した頂点海生爬虫類' },
      { id: 'quetzalcoatlus', highlight: '翼開長11m・地球史上最大の空飛ぶ翼竜' },
      { id: 'kamuysaurus', highlight: '北海道むかわ町で発見された日本の象徴的恐竜' },
    ],
  },
];
