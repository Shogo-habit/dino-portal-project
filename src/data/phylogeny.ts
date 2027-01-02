export interface PhylogenyNode {
  id: string;
  parentId: string | null;
  /** オルニトスケリダ仮説（Baron et al., 2017）切替時の親ノードID */
  ornithoscelidaParentId?: string | null;
  name: string;
  scientificName: string;
  /** 出現・分岐年代（百万年前） */
  startMya: number;
  /** 絶滅年代（百万年前、0は現生系統へ継続） */
  endMya: number;
  extantNote?: string;
  color: string;
  /** この分岐点で獲得した共有派生形質 */
  synapomorphy: string;
  summary: string;
  /** ノードに表示する代表種のID */
  representativeId?: string;
  /** 関連する既存ピラーページURL */
  pillarUrl?: string;
  /** 葉ノード（恐竜を直接格納する末端・主要クレード）かどうか */
  isLeafGroup?: boolean;
  /** オルニトスケリダ仮説でのみ表示するノードか */
  onlyInOrnithoscelida?: boolean;
  /** 伝統的仮説でのみ表示するノードか */
  onlyInTraditional?: boolean;
}

export const GEOLOGICAL_ERAS = [
  { id: 'cambrian', name: 'カンブリア紀〜デボン紀', startMya: 540, endMya: 359, color: 'rgba(139, 92, 246, 0.14)' },
  { id: 'permian', name: '石炭紀・ペルム紀', startMya: 359, endMya: 252, color: 'rgba(234, 88, 12, 0.14)' },
  { id: 'triassic', name: '三畳紀', startMya: 252, endMya: 201, color: 'rgba(245, 158, 11, 0.14)' },
  { id: 'jurassic', name: 'ジュラ紀', startMya: 201, endMya: 145, color: 'rgba(16, 185, 129, 0.14)' },
  { id: 'cretaceous', name: '白亜紀', startMya: 145, endMya: 66, color: 'rgba(6, 182, 212, 0.14)' },
  { id: 'cenozoic', name: '新生代〜現在', startMya: 66, endMya: 0, color: 'rgba(59, 130, 246, 0.14)' },
] as const;

export const MASS_EXTINCTIONS = [
  { id: 'pt', name: 'P-T大量絶滅', mya: 252, desc: '地球史上最大規模の絶滅（海洋生物の約96%が絶滅）。単弓類の支配が終わり、双弓類・恐竜の時代へ。' },
  { id: 'tj', name: 'T-J大量絶滅', mya: 201, desc: '偽鰐類（ワニの仲間）の大半が絶滅し、恐竜が陸上の絶対的支配者となる決定的な転換点。' },
  { id: 'kpg', name: 'K-Pg大量絶滅', mya: 66, desc: '小惑星衝突により非鳥類型恐竜・翼竜・モササウルス類・首長竜が絶滅。鳥類・哺乳類・ワニ類が生存。' },
] as const;

export const PHYLOGENY_NODES: PhylogenyNode[] = [
  {
    id: 'bilateria',
    parentId: null,
    name: '左右相称動物',
    scientificName: 'Bilateria',
    startMya: 540,
    endMya: 0,
    extantNote: '現生生物へ継続',
    color: '#94a3b8',
    synapomorphy: '左右対称のボディプラン・前後軸と神経系の集中化',
    summary: 'カンブリア爆発で一気に多様化した、前と後ろ・右と左の区別を持つ動物群。節足動物から脊椎動物（恐竜・人類）まで、ほぼすべての大型古生物の出発点です。',
  },
  {
    id: 'panarthropoda',
    parentId: 'bilateria',
    name: '汎節足動物',
    scientificName: 'Panarthropoda',
    startMya: 530,
    endMya: 0,
    extantNote: '現生：昆虫・甲殻類へ継続',
    color: '#a855f7',
    synapomorphy: '体節構造と付属肢・外骨格（キチン質）の獲得',
    summary: 'カンブリア紀の海で最初の頂点捕食者となったアノマロカリスや、奇妙な5つ目のオパビニア、棘を持つハルキゲニアなどを含む初期の無脊椎動物系統です。',
    representativeId: 'anomalocaris',
    isLeafGroup: true,
  },
  {
    id: 'gnathostomata',
    parentId: 'bilateria',
    name: '有顎脊椎動物',
    scientificName: 'Gnathostomata',
    startMya: 440,
    endMya: 0,
    extantNote: '現生：魚類・四肢動物へ継続',
    color: '#38bdf8',
    synapomorphy: '上下に噛み合う「顎（あご）」と対鰭（胸びれ・腹びれ）の獲得',
    summary: '脊椎（背骨）に加え、獲物を強力に噛み砕く「顎」を獲得した系統。ここから海の巨大捕食魚や、のちに陸へ上がる四肢動物がすべて分岐しました。',
  },
  {
    id: 'placodermi',
    parentId: 'gnathostomata',
    name: '板皮類',
    scientificName: 'Placodermi',
    startMya: 430,
    endMya: 359,
    color: '#6366f1',
    synapomorphy: '頭部と胸部を覆う強固な骨質の装甲板とハサミ状の顎板',
    summary: 'デボン紀の海を支配した装甲魚類。全長6〜8m級のダンクレオステウスは、当時の地球上で最強クラスの咬合力を誇りました。',
    representativeId: 'dunkleosteus',
    isLeafGroup: true,
  },
  {
    id: 'chondrichthyes',
    parentId: 'gnathostomata',
    name: '軟骨魚類',
    scientificName: 'Chondrichthyes',
    startMya: 420,
    endMya: 0,
    extantNote: '現生：サメ・エイ類へ継続',
    color: '#0ea5e9',
    synapomorphy: '軽量な軟骨骨格と何度でも生え替わる歯の列',
    summary: '4億年以上にわたって海の頂点捕食者であり続けるサメ・エイの系統。新生代には史上最大級の捕食魚メガロドンを生み出しました。',
    representativeId: 'megalodon',
    isLeafGroup: true,
  },
  {
    id: 'actinopterygii',
    parentId: 'gnathostomata',
    name: '条鰭類（硬骨魚類）',
    scientificName: 'Actinopterygii',
    startMya: 420,
    endMya: 0,
    extantNote: '現生：魚類の99%へ継続',
    color: '#06b6d4',
    synapomorphy: '硬骨骨格と扇状の鰭条（きじょう）・浮き袋の獲得',
    summary: '現代の魚類の大部分を占める硬骨魚類の系統。ジュラ紀には体長16m超の史上最大の硬骨魚類リードシクティスがプランクトンを食べて繁栄しました。',
    representativeId: 'leedsichthys',
    isLeafGroup: true,
  },
  {
    id: 'tetrapoda',
    parentId: 'gnathostomata',
    name: '四肢動物',
    scientificName: 'Tetrapoda',
    startMya: 375,
    endMya: 0,
    extantNote: '現生：両生類・爬虫類・鳥類・哺乳類',
    color: '#2dd4bf',
    synapomorphy: 'ヒレから進化した4本の脚（指を持つ四肢）と肺呼吸による陸上進出',
    summary: 'デボン紀後期に水中から陸上へ進出した脊椎動物。ここから両生類・哺乳類（単弓類）・爬虫類および恐竜（双弓類）のすべてが枝分かれしました。',
  },
  {
    id: 'basal_tetrapoda',
    parentId: 'tetrapoda',
    name: '初期四肢動物・両生類',
    scientificName: 'Basal Tetrapoda',
    startMya: 365,
    endMya: 0,
    extantNote: '現生：両生類へ継続',
    color: '#14b8a6',
    synapomorphy: '頑丈な頭蓋骨と水陸両用の四肢構造',
    summary: '陸上進出の黎明期を支えた初期四肢動物（ステゴセファリア等）。水辺の生態系で大型化し、陸上の食物連鎖の礎を築きました。',
    representativeId: 'stegocephalia',
    isLeafGroup: true,
  },
  {
    id: 'synapsida',
    parentId: 'tetrapoda',
    name: '単弓類（哺乳類の系統）',
    scientificName: 'Synapsida',
    startMya: 315,
    endMya: 0,
    extantNote: '現生：哺乳類・人類へ継続',
    color: '#f97316',
    synapomorphy: '頭骨の目の後ろに開いた1対の側頭窓（咬筋の強化）',
    summary: '恐竜とよく混同されますが、爬虫類ではなく「哺乳類の祖先系統」。ペルム紀にはディメトロドンやイノストランケビアが陸上の覇者として君臨しました。',
  },
  {
    id: 'pelycosauria',
    parentId: 'synapsida',
    name: '盤竜類',
    scientificName: 'Basal Synapsida',
    startMya: 305,
    endMya: 260,
    color: '#fb923c',
    synapomorphy: '背中の巨大な神経棘（帆）と犬歯状に分化した異歯性',
    summary: 'ペルム紀前期の陸上生態系を支配した初期単弓類。巨大な背びれを持つディメトロドンや草食のエダフォサウルスが代表です。',
    representativeId: 'dimetrodon',
    isLeafGroup: true,
  },
  {
    id: 'therapsida',
    parentId: 'synapsida',
    name: '獣弓類',
    scientificName: 'Therapsida',
    startMya: 275,
    endMya: 0,
    extantNote: '現生：哺乳類へ継続',
    color: '#ea580c',
    synapomorphy: '体幹の下へ近づいた四肢と高度な代謝・哺乳類的歯列',
    summary: '盤竜類から進化し、より哺乳類に近い特徴を獲得したグループ。サーベル歯を持つイノストランケビアや、三畳紀まで生き延びた巨大草食のプラケリアスが含まれます。',
    representativeId: 'inostrancevia',
    isLeafGroup: true,
  },
  {
    id: 'diapsida',
    parentId: 'tetrapoda',
    name: '双弓類（爬虫類・恐竜・鳥類）',
    scientificName: 'Diapsida',
    startMya: 300,
    endMya: 0,
    extantNote: '現生：トカゲ・ワニ・カメ・鳥類',
    color: '#22c55e',
    synapomorphy: '頭骨の目の後ろに上下2対の側頭窓（軽量化と咬合力強化）',
    summary: '中生代の陸・海・空を完全に制覇した一大系統。モササウルス、首長竜、魚竜、カメ、ワニ、翼竜、そしてすべての恐竜と鳥類がこの枝に含まれます。',
  },
  {
    id: 'pantestudines',
    parentId: 'diapsida',
    name: 'カメ類',
    scientificName: 'Pantestudines',
    startMya: 240,
    endMya: 0,
    extantNote: '現生：カメ類へ継続',
    color: '#84cc16',
    synapomorphy: '肋骨と脊椎が融合した甲羅（背甲・腹甲）とクチバシ',
    summary: '三畳紀のオドントケリスやプロガノケリスから甲羅を進化させ、白亜紀の海では全長4.5m級の史上最大ウミガメ・アーケロンが泳ぎ回りました。',
    representativeId: 'archelon',
    isLeafGroup: true,
  },
  {
    id: 'ichthyosauromorpha',
    parentId: 'diapsida',
    name: '魚竜類',
    scientificName: 'Ichthyosauromorpha',
    startMya: 250,
    endMya: 90,
    color: '#0284c7',
    synapomorphy: 'イルカ型の流線型ボディ・背びれ・三日月型の尾びれ・胎生',
    summary: '恐竜ではない海生爬虫類。日本のウタツサウルスなど三畳紀前期に出現し、巨大な眼球を持つオフタルモサウルスや体長20m超のショニサウルスへ進化しました。',
    representativeId: 'ichthyosaurus',
    pillarUrl: '/marine-reptiles/',
    isLeafGroup: true,
  },
  {
    id: 'sauropterygia',
    parentId: 'diapsida',
    name: '鰭竜類（首長竜・板歯類）',
    scientificName: 'Sauropterygia',
    startMya: 247,
    endMya: 66,
    color: '#06b6d4',
    synapomorphy: '4枚の巨大なヒレ（鰭脚）による水中飛翔遊泳',
    summary: '恐竜ではない海生爬虫類。貝を噛み砕くプラコドゥス、初期のノトサウルスから、フタバサウルスやエラスモサウルス等の首長竜、巨大プリオサウルス類（クロノサウルス等）へ大繁栄しました。',
    representativeId: 'futabasaurus',
    pillarUrl: '/marine-reptiles/',
    isLeafGroup: true,
  },
  {
    id: 'lepidosauromorpha',
    parentId: 'diapsida',
    name: '鱗竜形類（モササウルス・ヘビ）',
    scientificName: 'Lepidosauromorpha',
    startMya: 240,
    endMya: 0,
    extantNote: '現生：トカゲ・ヘビ類へ継続',
    color: '#10b981',
    synapomorphy: '重なり合うウロコと可動性の高い顎関節（二段顎）',
    summary: '現生のトカゲやヘビの仲間。白亜紀後期にはオオトカゲの近縁が海へ進出し、海の絶対王者モササウルス類へ進化。新生代には全長13m級の巨大ヘビ・ティタノボアが現れました。',
    representativeId: 'mosasaurus',
    pillarUrl: '/marine-reptiles/',
    isLeafGroup: true,
  },
  {
    id: 'archosauromorpha',
    parentId: 'diapsida',
    name: '主竜形類',
    scientificName: 'Archosauromorpha',
    startMya: 255,
    endMya: 0,
    extantNote: '現生：ワニ類・鳥類へ継続',
    color: '#eab308',
    synapomorphy: '眼窩の前方に開く「前眼窩窓」と槽生歯（歯槽に収まる歯）',
    summary: 'ペルム紀末の大量絶滅を乗り越え、中生代の陸と空の主役となった支配的爬虫類グループ。ワニの系統（偽鰐類）と、翼竜・恐竜の系統（鳥頸類）に分岐します。',
  },
  {
    id: 'basal_archosauromorpha',
    parentId: 'archosauromorpha',
    name: '初期主竜形類',
    scientificName: 'Basal Archosauromorpha',
    startMya: 252,
    endMya: 201,
    color: '#ca8a04',
    synapomorphy: '多様な生態ニッチへの適応（超長頸・角・二足走行の萌芽）',
    summary: '三畳紀に実験的な進化を遂げた初期の仲間。極端に長い首のタニストロフェウスや、恐竜の祖先に近い軽快なユーパルケリアが含まれます。',
    representativeId: 'tanystropheus',
    isLeafGroup: true,
  },
  {
    id: 'pseudosuchia',
    parentId: 'archosauromorpha',
    name: '偽鰐類（ワニの系統）',
    scientificName: 'Pseudosuchia',
    startMya: 250,
    endMya: 0,
    extantNote: '現生：ワニ類へ継続',
    color: '#d97706',
    synapomorphy: 'クルロタルシ型足首関節と頑強な皮骨装甲',
    summary: '三畳紀の陸上では恐竜以上の支配者だった系統。二足歩行のポポサウルス、頂点捕食者ポストスクス、白亜紀の恐竜ハンター・デイノスクスやコステンスクスが属します。',
    representativeId: 'deinosuchus',
    isLeafGroup: true,
  },
  {
    id: 'avemetatarsalia',
    parentId: 'archosauromorpha',
    name: '鳥頸類',
    scientificName: 'Avemetatarsalia',
    startMya: 245,
    endMya: 0,
    extantNote: '現生：鳥類へ継続',
    color: '#f59e0b',
    synapomorphy: '蝶番型の足首関節・S字状の首・高い代謝と繊維状外皮（羽毛の起源）',
    summary: '軽快な運動能力と高い代謝を獲得し、空を制した「翼竜」と陸を制した「恐竜（および鳥類）」を生み出した革命的な系統です。',
  },
  {
    id: 'pterosauria',
    parentId: 'avemetatarsalia',
    name: '翼竜類',
    scientificName: 'Pterosauria',
    startMya: 228,
    endMya: 66,
    color: '#38bdf8',
    synapomorphy: '極端に伸びた第4指（薬指）が支える皮膜の翼と中空骨',
    summary: '脊椎動物として史上初めて動力飛行を獲得した空の支配者。恐竜の最も近い親戚ですが恐竜ではありません。プテラノドンや史上最大の飛行生物ケツァルコアトルスが含まれます。',
    representativeId: 'pteranodon',
    pillarUrl: '/pterosaurs/',
    isLeafGroup: true,
  },
  {
    id: 'dinosauromorpha',
    parentId: 'avemetatarsalia',
    name: '初期恐竜形類',
    scientificName: 'Basal Dinosauromorpha',
    startMya: 242,
    endMya: 201,
    color: '#fbbf24',
    synapomorphy: '長い後肢と直立歩行への移行・恐竜直前の骨格特徴',
    summary: '恐竜の直前に分岐した姉妹グループ。クチバシを持つ植物食のシレサウルスは、恐竜の起源と鳥盤類の謎を解く鍵として注目されています。',
    representativeId: 'silesaurus',
    isLeafGroup: true,
  },
  {
    id: 'dinosauria',
    parentId: 'avemetatarsalia',
    name: '恐竜類',
    scientificName: 'Dinosauria',
    startMya: 233,
    endMya: 0,
    extantNote: '現生：鳥類として約1万種が生存',
    color: '#00f0ff',
    synapomorphy: '完全に貫通した寛骨臼（股関節）による完全直立歩行',
    summary: '三畳紀後期に誕生し、約1億6500万年にわたり地球の陸上生態系を支配。伝統的には骨盤の形で「竜盤類」と「鳥盤類」に分かれますが、最新のオルニトスケリダ仮説も議論されています。',
    representativeId: 'eoraptor',
  },
  {
    id: 'saurischia',
    parentId: 'dinosauria',
    name: '竜盤類',
    scientificName: 'Saurischia',
    startMya: 233,
    endMya: 0,
    extantNote: '現生：鳥類へ継続',
    color: '#ff4d6d',
    synapomorphy: 'トカゲ型骨盤（恥骨が前下方を向く）・含気骨と気嚢呼吸',
    summary: '伝統的分類における二大系統の一つ。二足歩行の「獣脚類（および鳥類）」と、超巨大植物食の「竜脚形類」を含みます。',
    onlyInTraditional: true,
  },
  {
    id: 'ornithoscelida',
    parentId: 'dinosauria',
    ornithoscelidaParentId: 'dinosauria',
    name: 'オルニトスケリダ類',
    scientificName: 'Ornithoscelida',
    startMya: 233,
    endMya: 0,
    extantNote: '現生：鳥類へ継続',
    color: '#f43f5e',
    synapomorphy: '2017年バロンらの最新仮説：獣脚類と鳥盤類に共通する21の骨格形質',
    summary: '130年続いた伝統的分類に一石を投じた最新系統仮説。羽毛の起源や二足歩行の特徴から、獣脚類は竜脚類よりも鳥盤類に近縁であると提唱されています。',
    onlyInOrnithoscelida: true,
  },
  {
    id: 'sauropodomorpha',
    parentId: 'saurischia',
    ornithoscelidaParentId: 'dinosauria',
    name: '竜脚形類',
    scientificName: 'Sauropodomorpha',
    startMya: 231,
    endMya: 66,
    color: '#00ffaa',
    synapomorphy: '小型の頭部・長い首・葉状の歯と巨大な親指の鉤爪',
    summary: '三畳紀の初期二足歩行種から進化し、地球史上最大の陸上動物「竜脚類」を生み出した超巨大植物食グループです。',
    pillarUrl: '/group/sauropods/',
  },
  {
    id: 'basal_sauropodomorpha',
    parentId: 'sauropodomorpha',
    name: '初期竜脚形類',
    scientificName: 'Basal Sauropodomorpha',
    startMya: 231,
    endMya: 185,
    color: '#34d399',
    synapomorphy: '二足・四足兼用の体型と植物食への初期適応',
    summary: 'かつて「原竜脚類」と呼ばれた三畳紀〜ジュラ紀前期の草食恐竜。プラテオサウルスやユンナノサウルスなど、巨大化への足がかりを築いた祖先群です。',
    representativeId: 'plateosaurus',
    pillarUrl: '/group/sauropods/',
    isLeafGroup: true,
  },
  {
    id: 'sauropoda',
    parentId: 'sauropodomorpha',
    name: '竜脚類',
    scientificName: 'Sauropoda',
    startMya: 205,
    endMya: 66,
    color: '#00ffaa',
    synapomorphy: '柱状の四足歩行・含気化した超長頸・丸呑み消化による極限の巨大化',
    summary: 'アルゼンチノサウルス、パタゴティタン、ブラキオサウルス、ディプロドクスなど、全長30m・体重70トン超に達した史上最大の陸上動物群です。',
    representativeId: 'argentinosaurus',
    pillarUrl: '/group/sauropods/',
    isLeafGroup: true,
  },
  {
    id: 'theropoda',
    parentId: 'saurischia',
    ornithoscelidaParentId: 'ornithoscelida',
    name: '獣脚類',
    scientificName: 'Theropoda',
    startMya: 231,
    endMya: 0,
    extantNote: '現生：鳥類へ継続',
    color: '#ff4d6d',
    synapomorphy: '完全二足歩行・中空骨・鋭い3本指の鉤爪と高い運動能力',
    summary: '中生代の頂点捕食者から、植物食・魚食の異端児、そして現代の「鳥類」までを生み出した最も多様な恐竜系統です。',
    pillarUrl: '/group/theropods/',
  },
  {
    id: 'basal_theropoda',
    parentId: 'theropoda',
    name: '初期獣脚類・ケラトサウルス類',
    scientificName: 'Basal Theropoda / Ceratosauria',
    startMya: 231,
    endMya: 66,
    color: '#fb7185',
    synapomorphy: '軽量な骨格（初期群）と短い吻部・角・極小前肢（アベリサウルス類）',
    summary: 'コエロフィシスやディロフォサウルスなど初期のハンターから、ジュラ紀のケラトサウルス、白亜紀南半球の王者カルノタウルスやマジュンガサウルスまでを含みます。',
    representativeId: 'carnotaurus',
    pillarUrl: '/group/theropods/',
    isLeafGroup: true,
  },
  {
    id: 'megalosauroidea',
    parentId: 'theropoda',
    name: 'メガロサウルス上科（スピノサウルス類）',
    scientificName: 'Megalosauroidea',
    startMya: 175,
    endMya: 93,
    color: '#f43f5e',
    synapomorphy: '頑強な前肢の大きな鉤爪とワニ型の長い吻部（スピノサウルス科）',
    summary: '世界で最初に命名されたメガロサウルスや、半水生・魚食へと劇的な進化を遂げたスピノサウルス、バリオニクス、スコミムスなどが属します。',
    representativeId: 'spinosaurus',
    pillarUrl: '/group/theropods/',
    isLeafGroup: true,
  },
  {
    id: 'allosauroidea',
    parentId: 'theropoda',
    name: 'アロサウルス上科',
    scientificName: 'Allosauroidea',
    startMya: 170,
    endMya: 90,
    color: '#e11d48',
    synapomorphy: '目の上のトサカ状突起と、肉を切り裂くナイフ状の扁平な歯',
    summary: 'ジュラ紀の王者アロサウルス科から、白亜紀に超巨体へ進化したカルカロドントサウルス類・メガラプトル類までを含む大型肉食獣脚類の系統です。',
    pillarUrl: '/group/theropods/',
  },
  {
    id: 'allosauridae',
    parentId: 'allosauroidea',
    name: 'アロサウルス科',
    scientificName: 'Allosauridae / Metriacanthosauridae',
    startMya: 170,
    endMya: 145,
    color: '#fb7185',
    synapomorphy: '軽量な頭骨・目の上の角状突起・強力な3本指の前肢',
    summary: 'ジュラ紀後期に北米やアジアの生態系頂点に君臨した大型肉食恐竜。アロサウルス、サウロファガナクス、ヤンチュアノサウルスなどが属します。',
    representativeId: 'allosaurus',
    pillarUrl: '/group/theropods/',
    isLeafGroup: true,
  },
  {
    id: 'carcharodontosauria',
    parentId: 'allosauroidea',
    name: 'カルカロドントサウルス類',
    scientificName: 'Carcharodontosauria',
    startMya: 135,
    endMya: 90,
    color: '#e11d48',
    synapomorphy: 'サメの歯に似た鋸歯状の巨大な歯と、竜脚類を狩る超大型化',
    summary: '白亜紀前期〜後期に南半球やアフリカでティラノサウルス級へ巨大化した系統。ギガノトサウルス、カルカロドントサウルス、日本のフクイラプトル近縁群を含みます。',
    representativeId: 'giganotosaurus',
    pillarUrl: '/group/theropods/',
    isLeafGroup: true,
  },
  {
    id: 'coelurosauria',
    parentId: 'theropoda',
    name: 'コエルロサウルス類',
    scientificName: 'Coelurosauria',
    startMya: 168,
    endMya: 0,
    extantNote: '現生：鳥類へ継続',
    color: '#ff2a5f',
    synapomorphy: '大型化した脳・原始的な羽毛の獲得・細長い後肢',
    summary: '獣脚類の中で最も高度な知能と羽毛を発達させたグループ。ティラノサウルス類、ダチョウ恐竜、ラプトル類、そして鳥類がここから枝分かれします。',
  },
  {
    id: 'tyrannosauroidea',
    parentId: 'coelurosauria',
    name: 'ティラノサウルス上科',
    scientificName: 'Tyrannosauroidea',
    startMya: 167,
    endMya: 66,
    color: '#ff3366',
    synapomorphy: '骨ごと砕くバナナ型の極太歯・立体視できる両眼・極限の咬合力',
    summary: 'ジュラ紀の小型羽毛恐竜から進化し、白亜紀末に地上最強クラスの捕食者ティラノサウルスやタルボサウルスへと到達した王者の系統です。',
    representativeId: 'tyrannosaurus',
    pillarUrl: '/group/theropods/',
    isLeafGroup: true,
  },
  {
    id: 'ornithomimosauria',
    parentId: 'coelurosauria',
    name: 'オルニトミモサウルス類',
    scientificName: 'Ornithomimosauria',
    startMya: 140,
    endMya: 66,
    color: '#ec4899',
    synapomorphy: '歯を失ったクチバシ・ダチョウ型の俊足・雑食〜植物食への転換',
    summary: '「鳥もどき」の異名を持つ俊足グループ。時速60km超のガリミムスや、巨大なコブと2.4mの腕を持つ異形の巨獣デイノケイルスが含まれます。',
    representativeId: 'deinocheirus',
    pillarUrl: '/group/theropods/',
    isLeafGroup: true,
  },
  {
    id: 'maniraptora',
    parentId: 'coelurosauria',
    name: 'マニラプトル類（ラプトル・テリジノ等）',
    scientificName: 'Maniraptora',
    startMya: 165,
    endMya: 66,
    color: '#d946ef',
    synapomorphy: '手首を折りたためる半月状手根骨・複雑な正羽（羽毛）の獲得',
    summary: '鳥類に最も近い非鳥類恐竜たち。ヴェロキラプトルやデイノニクスなどの俊敏な狩人、巨大な鎌爪の植物食テリジノサウルス、子育て上手なオヴィラプトル類が属します。',
    representativeId: 'velociraptor',
    pillarUrl: '/group/theropods/',
    isLeafGroup: true,
  },
  {
    id: 'avialae',
    parentId: 'coelurosauria',
    name: '鳥類（現生恐竜）',
    scientificName: 'Avialae / Aves',
    startMya: 150,
    endMya: 0,
    extantNote: '現生：約1万種の鳥類へ継続',
    color: '#f0abfc',
    synapomorphy: '非対称の風切羽・短縮した尾端骨・動力飛行能力の獲得',
    summary: 'ジュラ紀の始祖鳥（アーケオプテリクス）や日本のフクイプテリクスを経て、K-Pg大量絶滅を生き延びた「恐竜の直系」。現在も空と大地で繁栄しています。',
    representativeId: 'archaeopteryx',
    isLeafGroup: true,
  },
  {
    id: 'ornithischia',
    parentId: 'dinosauria',
    ornithoscelidaParentId: 'ornithoscelida',
    name: '鳥盤類',
    scientificName: 'Ornithischia',
    startMya: 205,
    endMya: 66,
    color: '#3b82f6',
    synapomorphy: '鳥型骨盤（恥骨が後方を向き大きな腸を収容）・下顎先端の前歯骨（クチバシ）',
    summary: '植物食に特化して驚異的な防御武装と咀嚼能力を進化させた一大グループ。剣竜・鎧竜・鳥脚類・堅頭竜・角竜の5大系統へ大放散しました。',
    pillarUrl: '/herbivores/',
  },
  {
    id: 'basal_ornithischia',
    parentId: 'ornithischia',
    name: '初期鳥盤類',
    scientificName: 'Basal Ornithischia',
    startMya: 205,
    endMya: 145,
    color: '#60a5fa',
    synapomorphy: '小型二足歩行・犬歯状の牙（ヘテロドントサウルス科）と植物食への適応',
    summary: 'ジュラ紀前期に現れた鳥盤類の原点。軽快なレソトサウルスや、植物食ながら鋭い牙と剛毛を持っていたヘテロドントサウルスが含まれます。',
    representativeId: 'heterodontosaurus',
    pillarUrl: '/herbivores/',
    isLeafGroup: true,
  },
  {
    id: 'thyreophora',
    parentId: 'ornithischia',
    name: '装盾類（装甲恐竜）',
    scientificName: 'Thyreophora',
    startMya: 195,
    endMya: 66,
    color: '#2563eb',
    synapomorphy: '体表を覆う骨質の装甲板（皮骨板）・四足歩行への二次的移行',
    summary: '「盾を背負う者」の名を持つ防御特化グループ。背中に板と尾の棘を持つ「剣竜類」と、全身を戦車のように装甲化した「鎧竜類」に分かれます。',
  },
  {
    id: 'stegosauria',
    parentId: 'thyreophora',
    name: '剣竜類',
    scientificName: 'Stegosauria',
    startMya: 170,
    endMya: 130,
    color: '#38bdf8',
    synapomorphy: '背中の2列の骨板（プレート）と尾端の4本スパイク（サゴマイザー）',
    summary: 'ジュラ紀後期に大繁栄した装甲恐竜。ステゴサウルスや肩から長い棘が突き出るケントロサウルスが代表です。',
    representativeId: 'stegosaurus',
    pillarUrl: '/group/stegosaurs/',
    isLeafGroup: true,
  },
  {
    id: 'ankylosauria',
    parentId: 'thyreophora',
    name: '鎧竜類',
    scientificName: 'Ankylosauria',
    startMya: 165,
    endMya: 66,
    color: '#818cf8',
    synapomorphy: '全身を覆う密な皮骨装甲・頭骨の装甲化・尾の骨製ハンマー（アンキロサウルス科）',
    summary: '白亜紀の肉食恐竜に対抗して究極の防御力を獲得した「生ける戦車」。アンキロサウルスやミイラ化石で有名なボレアロペルタが含まれます。',
    representativeId: 'ankylosaurus',
    pillarUrl: '/group/ankylosaurs/',
    isLeafGroup: true,
  },
  {
    id: 'neornithischia',
    parentId: 'ornithischia',
    name: '新鳥盤類',
    scientificName: 'Neornithischia',
    startMya: 175,
    endMya: 66,
    color: '#06b6d4',
    synapomorphy: '頬の構造と効率的な咀嚼システム（デンタルバッテリーへの布石）',
    summary: '白亜紀の植物食恐竜の主力を占めた進化グループ。ハドロサウルス類を含む「鳥脚類」と、角やドームを持つ「周飾頭類」に分岐します。',
  },
  {
    id: 'ornithopoda',
    parentId: 'neornithischia',
    name: '鳥脚類',
    scientificName: 'Ornithopoda',
    startMya: 165,
    endMya: 66,
    color: '#22d3ee',
    synapomorphy: '数百本の歯が並ぶデンタルバッテリー・中空トサカによる共鳴発声',
    summary: 'イグアノドンから進化し、白亜紀後期にパラサウロロフス、エドモントサウルス、日本のカムイサウルスなど大群で暮らすハドロサウルス類へ大繁栄しました。',
    representativeId: 'parasaurolophus',
    pillarUrl: '/group/ornithopods/',
    isLeafGroup: true,
  },
  {
    id: 'marginocephalia',
    parentId: 'neornithischia',
    name: '周飾頭類',
    scientificName: 'Marginocephalia',
    startMya: 160,
    endMya: 66,
    color: '#6366f1',
    synapomorphy: '頭骨後縁に張り出す骨質の縁飾り（シェルフ・フリル）',
    summary: '頭の後ろに特徴的な骨の張り出しを持つグループ。分厚い頭蓋ドームを発達させた「堅頭竜類」と、角とフリルを進化させた「角竜類」に分かれます。',
  },
  {
    id: 'pachycephalosauria',
    parentId: 'marginocephalia',
    name: '堅頭竜類',
    scientificName: 'Pachycephalosauria',
    startMya: 115,
    endMya: 66,
    color: '#a78bfa',
    synapomorphy: '厚さ最大25cmに達するドーム状の極厚頭蓋骨',
    summary: '白亜紀後期の二足歩行植物食恐竜。パキケファロサウルスやスティギモロクなど、仲間同士の力比べやディスプレイに使われた頑丈な頭が特徴です。',
    representativeId: 'pachycephalosaurus',
    pillarUrl: '/group/pachycephalosaurs/',
    isLeafGroup: true,
  },
  {
    id: 'ceratopsia',
    parentId: 'marginocephalia',
    name: '角竜類',
    scientificName: 'Ceratopsia',
    startMya: 160,
    endMya: 66,
    color: '#4f46e5',
    synapomorphy: '上顎先端の吻骨（オウム型クチバシ）・巨大なフリルと顔面の角',
    summary: '小型二足歩行のプシッタコサウルスから進化し、白亜紀末にトリケラトプスやスティラコサウルス、ロキケラトプスなど多彩な角とフリルを咲かせました。',
    representativeId: 'triceratops',
    pillarUrl: '/group/ceratopsians/',
    isLeafGroup: true,
  },
];

// IDベースの精密マッピング（group文字列だけでは細分化しきれない種を正確に分類）
const EXPLICIT_CLADE_MAP: Record<string, string> = {
  // 汎節足動物
  anomalocaris: 'panarthropoda',
  opabinia: 'panarthropoda',
  hallucigenia: 'panarthropoda',
  // 板皮類
  dunkleosteus: 'placodermi',
  dinichthys: 'placodermi',
  // 軟骨魚類
  megalodon: 'chondrichthyes',
  // 条鰭類
  leedsichthys: 'actinopterygii',
  // 初期四肢動物
  stegocephalia: 'basal_tetrapoda',
  // 単弓類
  dimetrodon: 'pelycosauria',
  edaphosaurus: 'pelycosauria',
  inostrancevia: 'therapsida',
  placerias: 'therapsida',
  // カメ類
  odontochelys: 'pantestudines',
  proganochelys: 'pantestudines',
  archelon: 'pantestudines',
  // 鱗竜形類（モササウルス・ヘビ）
  mosasaurus: 'lepidosauromorpha',
  tylosaurus: 'lepidosauromorpha',
  hainosaurus: 'lepidosauromorpha',
  prognathodon: 'lepidosauromorpha',
  ezomikasaryu: 'lepidosauromorpha',
  'wakayama-soryu': 'lepidosauromorpha',
  titanoboa: 'lepidosauromorpha',
  // 初期主竜形類
  tanystropheus: 'basal_archosauromorpha',
  hyperodapedon: 'basal_archosauromorpha',
  shringasaurus: 'basal_archosauromorpha',
  euparkeria: 'basal_archosauromorpha',
  longisquama: 'basal_archosauromorpha',
  // 偽鰐類（ワニの系統）
  aetosaurus: 'pseudosuchia',
  desmatosuchus: 'pseudosuchia',
  postosuchus: 'pseudosuchia',
  poposaurus: 'pseudosuchia',
  rutiodon: 'pseudosuchia',
  sarcosuchus: 'pseudosuchia',
  deinosuchus: 'pseudosuchia',
  kostensuchus: 'pseudosuchia',
  // 初期恐竜形類
  silesaurus: 'dinosauromorpha',
  // 初期鳥盤類
  lesothosaurus: 'basal_ornithischia',
  heterodontosaurus: 'basal_ornithischia',
  // 鳥類
  archaeopteryx: 'avialae',
  fukuipteryx: 'avialae',
  confuciusornis: 'avialae',
  hesperornis: 'avialae',
  ichthyornis: 'avialae',
};

const BASAL_SAUROPODOMORPH_IDS = new Set([
  'plateosaurus', 'massospondylus', 'mussaurus', 'yunnanosaurus', 'anchisaurus',
  'melanorosaurus', 'riojasaurus', 'lufengosaurus', 'saturnalia', 'panphagia',
  'pampadromaeus', 'lessemsaurus', 'ingentia', 'coloradisaurus', 'eyeoraptor',
  'thecodontosaurus', 'sellosaurus', 'efraasia', 'jingshanosaurus', 'ledumahadi',
]);

const TYRANNOSAUROID_KEYWORDS = [
  'tyrannosaur', 'tarbosaur', 'albertosaur', 'gorgosaur', 'daspletosaur',
  'yutyrannus', 'nanotyrannus', 'lythronax', 'teratophoneus', 'bistahieversor',
  'alioramus', 'qianzhousaurus', 'guanlong', 'dilong', 'proceratosaurus',
  'khankhuuluu', 'moros', 'suskityrannus', 'appalachiosaurus',
  'dryptosaurus', 'zhuchengtyrannus', 'nanuqsaurus', 'thanatotheristes',
];

const MEGALOSAUROID_KEYWORDS = [
  'spinosaur', 'baryonyx', 'suchomimus', 'irritator', 'ichthyovenator',
  'oxalaia', 'sigilmassasaurus', 'megalosaurus', 'torvosaurus', 'eustreptospondylus',
  'afrovenator', 'dubreuillosaurus', 'monolophosaurus', 'ostafrikasaurus',
];

const ALLOSAURID_KEYWORDS = [
  'allosaur', 'yangchuanosaurus', 'sinraptor', 'metriacanthosaurus', 'saurophaganax',
];

const CARCHARODONTOSAUR_KEYWORDS = [
  'giganotosaur', 'carcharodontosaur', 'mapusaur', 'acrocanthosaur',
  'meraxes', 'tyrannotitan', 'concavenator', 'neovenator', 'fukuiraptor',
  'australovenator', 'megaraptor', 'maip', 'joaquinraptor', 'siats',
  'chilantaisaurus', 'shaochilong', 'ecarc', 'aerosteon', 'orcoraptor',
];

const ORNITHOMIMOSAUR_KEYWORDS = [
  'gallimimus', 'ornithomimus', 'struthiomimus', 'deinocheirus', 'archaeornithomimus',
  'anseri', 'pelecanimimus', 'shenzhousaurus', 'harpymimus', 'garudimimus',
  'beishanlong', 'sinornithomimus', 'qiupalong', 'rinchenia',
];

const MANIRAPTORA_KEYWORDS = [
  'raptor', 'deinonychus', 'dromaeosaur', 'troodon', 'stenonychosaurus',
  'therizinosaur', 'nothronychus', 'beipiaosaurus', 'segnosaurus', 'erlikosaurus',
  'duonychus', 'oviraptor', 'citipati', 'gigantoraptor', 'anzu', 'caudipteryx',
  'incisivosaurus', 'hagryphus', 'kuru', 'bambiraptor', 'microraptor',
  'sinornithosaurus', 'buitreraptor', 'austroraptor', 'dakotaraptor', 'utahraptor',
  'achillobator', 'velociraptor', 'pyroraptor', 'atrociraptor', 'natovenator',
  'halszkaraptor', 'alvarezsaur', 'mononykus', 'shuvuuia', 'haplocheirus',
  'yi', 'anchiornis', 'epidexipteryx', 'scansoriopteryx', 'mei', 'sinovenator',
  'zhejiangopterus', 'norellraptor', 'infernogallus',
];

const BASAL_THEROPOD_KEYWORDS = [
  'coelophysis', 'dilophosaurus', 'ceratosaurus', 'carnotaurus', 'majungasaurus',
  'abelisaurus', 'aucasaurus', 'skorpiovenator', 'ekrixinatosaurus', 'pycnonemosaurus',
  'rajasaurus', 'masiakasaurus', 'noasaurus', 'limusaurus', 'elaphrosaurus',
  'herrerasaurus', 'staurikosaurus', 'eoraptor', 'cryolophosaurus', 'liliensternus',
  'zupaysaurus', 'tawa', 'daemonosaurus', 'chindesaurus', 'gojirasaurus',
  'compsognathus', 'sinosauropteryx', 'juravenator', 'fukuivenator', 'scipionyx',
  'ornitholestes', 'coelurus', 'tanycolagreus',
];

/**
 * 全400種の古生物を正確に系統樹ノードへ割り当てる関数
 */
export function assignDinosaurToClade(dino: { id: string; group: string; name: string }): string {
  const id = dino.id.toLowerCase();
  const group = dino.group || '';

  if (EXPLICIT_CLADE_MAP[id]) {
    return EXPLICIT_CLADE_MAP[id];
  }

  // 翼竜
  if (group.includes('翼竜')) return 'pterosauria';

  // 鳥類
  if (group.includes('鳥類')) return 'avialae';

  // ワニ・偽鰐類
  if (group.includes('ワニ') || group.includes('偽鰐')) return 'pseudosuchia';

  // 魚竜
  if (group === '魚竜' || id.includes('ichthyosaur') || id.includes('shonisaur') || id.includes('ophthalmosaur') || id.includes('temnodontosaur') || id.includes('cymbospondylus') || id.includes('mixosaur') || id.includes('utatsusaur')) {
    return 'ichthyosauromorpha';
  }

  // 首長竜・鰭竜類
  if (group.includes('首長竜') || group.includes('魚竜・首長竜') || group.includes('海棲爬虫類')) {
    return 'sauropterygia';
  }

  // 竜脚形類・竜脚類
  if (group.includes('竜脚') || group.includes('原竜脚')) {
    if (group.includes('基盤的竜脚形類') || group.includes('アンキサウルス') || group.includes('メラノロサウルス') || group.includes('ユンナノサウルス') || BASAL_SAUROPODOMORPH_IDS.has(id)) {
      return 'basal_sauropodomorpha';
    }
    return 'sauropoda';
  }

  // 剣竜類
  if (group.includes('剣竜')) return 'stegosauria';

  // 鎧竜類
  if (group.includes('よろい竜') || group.includes('鎧竜') || group.includes('曲竜')) return 'ankylosauria';

  // 鳥脚類
  if (group.includes('鳥脚')) return 'ornithopoda';

  // 堅頭竜類
  if (group.includes('堅頭竜')) return 'pachycephalosauria';

  // 角竜類
  if (group.includes('角竜')) return 'ceratopsia';

  // 鳥盤目（初期）
  if (group.includes('鳥盤')) return 'basal_ornithischia';

  // 獣脚類の細分化
  if (group.includes('獣脚')) {
    if (group.includes('ティラノサウルス') || TYRANNOSAUROID_KEYWORDS.some((k) => id.includes(k))) {
      return 'tyrannosauroidea';
    }
    if (group.includes('スピノサウルス') || MEGALOSAUROID_KEYWORDS.some((k) => id.includes(k))) {
      return 'megalosauroidea';
    }
    if (ALLOSAURID_KEYWORDS.some((k) => id.includes(k))) {
      return 'allosauridae';
    }
    if (group.includes('メガラプトル') || CARCHARODONTOSAUR_KEYWORDS.some((k) => id.includes(k))) {
      return 'carcharodontosauria';
    }
    if (ORNITHOMIMOSAUR_KEYWORDS.some((k) => id.includes(k))) {
      return 'ornithomimosauria';
    }
    if (group.includes('ドロマエオサウルス') || group.includes('オヴィラプトロサウルス') || group.includes('テリジノサウルス') || MANIRAPTORA_KEYWORDS.some((k) => id.includes(k))) {
      return 'maniraptora';
    }
    if (BASAL_THEROPOD_KEYWORDS.some((k) => id.includes(k))) {
      return 'basal_theropoda';
    }
    // 残りの小型獣脚類は初期獣脚類へ
    return 'basal_theropoda';
  }

  // フォールバック（魚類など）
  if (group.includes('魚類')) return 'actinopterygii';

  return 'basal_archosauromorpha';
}
