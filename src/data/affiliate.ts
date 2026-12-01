export interface AffiliateProduct {
    id: string;             // 商品識別ID
    title: string;          // 表示商品名
    subtitle: string;       // サブタイトル (仕様・解説など)
    type: 'figure' | 'book' | 'goods';
    badgeText: string;      // HUDバッジ (例: "PRECISION MODEL")
    imageUrl: string;       // アフィリエイト画像URL
    affiliateUrl: string;   // 紹介アフィリエイトURL (Amazon)
    priceText: string;      // 価格目安テキスト (内部管理用)
    details: string[];      // 特徴スペックリスト (例: ["1/10 スケール", "関節可動式"])
    rakutenAffiliateUrl?: string; // 楽天市場用の個別アフィリエイトURL (任意)
    impressionUrl?: string;       // インプレッション計測用URL (任意)
}

// もしもアフィリエイトの広告ID（プロモーションごとに固有のa_idが発行されます）
export const MOSHIMO_AMAZON_ID = "5603972";
export const MOSHIMO_RAKUTEN_ID = "5603988";

// もしもアフィリエイト 計測用インプレッションURL
export const MOSHIMO_AMAZON_IMPRESSION_URL = `https://i.moshimo.com/af/i/impression?a_id=${MOSHIMO_AMAZON_ID}&p_id=170&pc_id=185&pl_id=4062`;
const MOSHIMO_RAKUTEN_IMPRESSION_URL = `https://i.moshimo.com/af/i/impression?a_id=${MOSHIMO_RAKUTEN_ID}&p_id=54&pc_id=54&pl_id=616`;

// Amazon用アフィリエイトリンク生成（商品個別URL・検索URL共通）
export function buildAffiliateUrl(amazonUrl: string): string {
    if (!MOSHIMO_AMAZON_ID) {
        return amazonUrl; // IDが未設定の場合は通常のAmazonURLを返す
    }
    const encodedUrl = encodeURIComponent(amazonUrl);
    // もしもアフィリエイトAmazonプロモーションID (p_id=170, pc_id=185, pl_id=4062)
    return `https://af.moshimo.com/af/c/click?a_id=${MOSHIMO_AMAZON_ID}&p_id=170&pc_id=185&pl_id=4062&url=${encodedUrl}`;
}

// Amazon用アフィリエイトリンク生成（検索キーワードから自動生成）
export function buildAmazonSearchUrl(searchQuery: string): string {
    const cleanedQuery = searchQuery.replace(/[\(\)\[\]【】｜\|]/g, ' ').replace(/\s+/g, ' ').trim();
    const defaultAmazonUrl = `https://www.amazon.co.jp/s?k=${encodeURIComponent(cleanedQuery)}`;
    return buildAffiliateUrl(defaultAmazonUrl);
}

// 楽天市場用アフィリエイトリンク生成（検索キーワードから自動生成）
export function buildRakutenAffiliateUrl(searchQuery: string): string {
    const cleanedQuery = searchQuery.replace(/[\(\)\[\]]/g, ' ').trim(); // 記号を除去して検索精度を高める
    const defaultRakutenUrl = `https://search.rakuten.co.jp/search/mall/${encodeURIComponent(cleanedQuery)}/`;
    if (!MOSHIMO_RAKUTEN_ID) {
        return defaultRakutenUrl; // IDが未設定の場合は通常の楽天市場の検索結果URLを返す
    }
    const encodedUrl = encodeURIComponent(defaultRakutenUrl);
    // もしもアフィリエイト楽天市場プロモーションID (p_id=54, pc_id=54, pl_id=616)
    return `https://af.moshimo.com/af/c/click?a_id=${MOSHIMO_RAKUTEN_ID}&p_id=54&pc_id=54&pl_id=616&url=${encodedUrl}`;
}

// 実在・表示検証済みの厳選商品カタログ（Amazon / 楽天 ダブル対応）
const PRODUCT_CATALOG = {
    // --- 書籍・図鑑 ---
    bookBattleKing: {
        id: "book_battle_king",
        title: "恐竜最強王図鑑（最強王図鑑シリーズ）",
        subtitle: "恐竜たちがトーナメント戦で最強の座を争うバトルシミュレーション図鑑",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/5714/9784052045714.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/4052045716"),
        priceText: "PRICE: ¥968 (税込)",
        details: ["バトルシミュレーション形式", "トーナメント対決構成", "小学生に大人気の読書入門書"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F14546615%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F18265139%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookNeo: {
        id: "book_neo",
        title: "小学館の図鑑NEO [新版] 恐竜 DVD付き",
        subtitle: "実物化石写真の多さと圧倒的な学術的信頼度を誇る決定版恐竜図鑑",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/3118/9784092173118_1_24.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/4092173111"),
        priceText: "PRICE: ¥2,200 (税込)",
        details: ["最新恐竜データ400種以上", "ドラえもんDVD付き（約70分）", "実物化石写真が豊富で学習に最適"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F12781560%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F16942437%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookMove: {
        id: "book_move",
        title: "講談社の動く図鑑MOVE 恐竜 [新訂二版] DVD付き",
        subtitle: "躍動感あふれるイラストとNHKスペシャル映像で生態を体感できる図鑑",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/9678/9784065369678.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/4065369676"),
        priceText: "PRICE: ¥2,200 (税込)",
        details: ["掲載種数：約320種", "NHKスペシャルDVD付き（約60分）", "大迫力の生態・戦闘イラスト"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F17998141%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F21381007%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookLive: {
        id: "book_live",
        title: "学研の図鑑LIVE 恐竜 新版 DVD付き",
        subtitle: "スマホをかざすと3D恐竜が飛び出す、BBC映像連動の最先端AR図鑑",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/1845/9784052051845_1_2.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/4052051848"),
        priceText: "PRICE: ¥2,420 (税込)",
        details: ["掲載種数：約350種", "BBCドキュメンタリーDVD付き", "スマホ連動の3DCG・AR機能搭載"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F17125134%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F20648276%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookLiveTrex: {
        id: "t_rex_book",
        title: "学研の図鑑LIVE エクストリーム ティラノサウルス",
        subtitle: "最新研究に基づき、ティラノサウルスを骨・筋肉・羽毛から生態まで徹底深掘り",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/1073/9784052061073_1_2.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/405206107X"),
        priceText: "PRICE: ¥2,420 (税込)",
        details: ["1冊丸ごとティラノサウルス特化", "羽毛・咬合力・前足の最新知見を網羅", "ティラノサウルス上科約30種を完全収録"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F18330036%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F21693053%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookWonda: {
        id: "book_wonda",
        title: "恐竜（ポプラディア大図鑑WONDA）真鍋真 監修",
        subtitle: "国立科学博物館・真鍋真先生監修！日本発掘恐竜や進化の系統を丁寧に解説",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/4863/9784591134863.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("ポプラディア大図鑑WONDA 恐竜"),
        priceText: "PRICE: ¥2,200 (税込)",
        details: ["国立科学博物館・真鍋真氏監修", "日本の恐竜・発掘史コラムが充実", "親しみやすいビジュアル構成"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F12270591%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F16386317%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookGet: {
        id: "dinosaur_eras_get",
        title: "角川の集める図鑑GET！ 恐竜",
        subtitle: "「どっちが強い!?」のキャラクターと旅する、生息年代・地域別の新型ビジュアル図鑑",
        type: "book" as const,
        badgeText: "AGE & REGION GUIDE",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/0572/9784041090572.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/4041090577"),
        priceText: "PRICE: ¥2,200 (税込)",
        details: ["小林快次先生監修", "生息年代と地域ごとに紹介", "考える力を育むナゾトキ図鑑"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("角川の集める図鑑GET！ 恐竜"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookHakken: {
        id: "book_hakken_kids",
        title: "はっけんずかん きょうりゅう 新版（まどあきしかけ）",
        subtitle: "めくって楽しいしかけ扉が満載！3歳〜6歳の恐竜デビューに最適な定番絵本図鑑",
        type: "book" as const,
        badgeText: "KIDS PICTURE BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/4120/9784052044120.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("はっけんずかん きょうりゅう 新版"),
        priceText: "PRICE: ¥2,178 (税込)",
        details: ["真鍋真先生監修のしかけ図鑑", "丈夫なボードブック仕様", "めくる遊びで恐竜の特徴を自然に吸収"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F13833729%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F17856844%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookNeoMadoake: {
        id: "book_neo_madoake",
        title: "小学館の図鑑NEO まどあけずかん きょうりゅう",
        subtitle: "小林快次先生監修！本格的な恐竜の知識を楽しいまどあけしかけで学べる1冊",
        type: "book" as const,
        badgeText: "KIDS PICTURE BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/4153/9784092174153_1_9.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("小学館の図鑑NEO まどあけずかん きょうりゅう"),
        priceText: "PRICE: ¥2,090 (税込)",
        details: ["恐竜博士・小林快次氏監修", "幼児向けでも妥協のない本格復元画", "読み聞かせから一人読みまで長く活躍"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F16130192%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F19845706%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookYomikikase: {
        id: "book_yomikikase",
        title: "よみきかせずかん きょうりゅう（真鍋真 監修）",
        subtitle: "寝る前の読み聞かせにもぴったり！物語のように恐竜の生態を楽しめる入門図鑑",
        type: "book" as const,
        badgeText: "KIDS PICTURE BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/3689/9784041163689_1_11.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("よみきかせずかん きょうりゅう 真鍋真"),
        priceText: "PRICE: ¥1,760 (税込)",
        details: ["親子で声に出して読めるリズム設計", "真鍋真先生監修の最新情報", "幼児の語彙力・好奇心を育む構成"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F18394512%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F21758589%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookAtoZ: {
        id: "book_atoz_kids",
        title: "はじめての恐竜図鑑 恐竜大行進 AtoZ",
        subtitle: "ティラノサウルスから日本の恐竜まで！カラフルで博物館予習にも楽しいビジュアル図鑑",
        type: "book" as const,
        badgeText: "VISUAL GUIDE",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/9998/9784416519998.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("はじめての恐竜図鑑 恐竜大行進 AtoZ"),
        priceText: "PRICE: ¥1,980 (税込)",
        details: ["世界の人気種から日本の恐竜まで網羅", "AtoZ順で楽しく探せるユニークな構成", "博物館見学の予習・復習にぴったり"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("はじめての恐竜図鑑 恐竜大行進 AtoZ"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookSpinoStory: {
        id: "spinosaurus_book",
        title: "恐竜トリケラトプスとスピノサウルス",
        subtitle: "あかちゃん恐竜をまもる巻（たたかう恐竜たちシリーズ）黒川光広 作絵",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/3131/9784338173131.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/s?k=9784338173131"),
        priceText: "PRICE: ¥1,430 (税込)",
        details: ["黒川光広・作絵", "たたかう恐竜たちシリーズ人気作", "子どもたちに大人気の定番恐竜絵本"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F6519963%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F13700451%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },

    // --- フィギュア・プラモデル・トイ ---
    aniaTrex: {
        id: "t_rex_figure",
        title: "アニア AL-01 ティラノサウルス",
        subtitle: "口・脚・尾が可動する、ラージサイズ仕様の精密ギミックフィギュア",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/morushop/cabinet/r_2025010236/20250102085551_88_1.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/B00C74Y9E8"),
        priceText: "PRICE: ¥1,100 (税込)",
        details: ["タカラトミー公式", "口・脚・尾がリアル可動", "ラージサイズ定番モデル"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fmorushop%2F20250102085551_88%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fmorushop%2Fi%2F10049452%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaTriceratops: {
        id: "triceratops_figure",
        title: "アニア AL-02 トリケラトプス",
        subtitle: "3本の角と特徴的なフリル、首・尾が連動可動する精密フィギュア",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/morushop/cabinet/r_2025010236/20250102085147_88_1.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/B00C74YAXC"),
        priceText: "PRICE: ¥1,100 (税込)",
        details: ["タカラトミー公式", "角と首・後脚が可動", "ラージサイズ定番モデル"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fmorushop%2F20250102085147_88%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fmorushop%2Fi%2F10049421%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaStegosaurus: {
        id: "stegosaurus_figure",
        title: "アニア AL-03 ステゴサウルス",
        subtitle: "背中に立ち並ぶ骨板と、尾の鋭いスパイク（サゴマイザー）をリアルに再現",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_131/4904810496281_ll.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/B085MS8V7M"),
        priceText: "PRICE: ¥1,100 (税込)",
        details: ["タカラトミー公式", "ラージサイズアニア", "首とスパイク付き尾が可動"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア AL-03 ステゴサウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaBrachiosaurus: {
        id: "ania_brachiosaurus",
        title: "アニア AL-04 ブラキオサウルス",
        subtitle: "首と長いしっぽが動く！ラージサイズのアニア定番巨大恐竜フィギュア",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/yamada-denki/cabinet/a07000135/7597417013.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("アニア AL-04 ブラキオサウルス"),
        priceText: "PRICE: ¥1,100 (税込)",
        details: ["タカラトミー公式", "首・尻尾が連動可動", "ラージサイズ定番モデル"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア AL-04 ブラキオサウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaMosasaurusFloat: {
        id: "ania_mosasaurus_float",
        title: "アニア AL-07 モササウルス（水に浮くVer.）",
        subtitle: "お風呂やプールでも遊べる！大きな口と尾ビレが動く人気海生爬虫類フィギュア",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_217/4904810168980_ll.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("アニア AL-07 モササウルス"),
        priceText: "PRICE: ¥1,100 (税込)",
        details: ["タカラトミー公式", "水に浮くギミック仕様", "大きなアゴと尾ビレがリアルに可動"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fedion%2F4904810168980%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fedion%2Fi%2F10674576%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaVelociraptor: {
        id: "ania_velociraptor",
        title: "アニア AL-12 ヴェロキラプトル",
        subtitle: "腕や尾の羽毛モールドまで精密に再現！口・脚・尾が動く人気ハンターモデル",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/sanyodo-shop/cabinet/image31/4904810870029_1.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("アニア AL-12 ヴェロキラプトル"),
        priceText: "PRICE: ¥1,100 (税込)",
        details: ["タカラトミー公式", "最新の羽毛表現を取り入れた造形", "口・後脚・尻尾が可動"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fsanyodo-shop%2F4904810870029%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fsanyodo-shop%2Fi%2F10034124%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaAnkylosaurus: {
        id: "ankylosaurus_figure",
        title: "アニア アンキロサウルス",
        subtitle: "全身を覆う鎧装装甲と、ハンマー状の堅牢な尾を完全再現",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/toyhobbymarket/cabinet/thumb/3/4904810895657.jpg?_ex=128x128",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/B07BL1ZBLG"),
        priceText: "PRICE: ¥1,430 (税込)",
        details: ["タカラトミー公式", "ラージサイズアニア", "首とハンマー付き尾の可動"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア アンキロサウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaJwMosasaurusDx: {
        id: "spinosaurus_figure",
        title: "アニア ジュラシック・ワールド 海のモササウルス DXセット",
        subtitle: "映画『リバース』で注目！モササウルス・スピノサウルス・アクイロプスの豪華3体セット",
        type: "figure" as const,
        badgeText: "MOVIE EDITION",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/yousay-do/cabinet/20250523y/4904810954842.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/s?k=4904810954842"),
        priceText: "PRICE: ¥2,970 (税込)",
        details: ["タカラトミー公式・映画コラボDXセット", "モササウルス・スピノサウルス・アクイロプス同梱", "口・脚・尾などの可動ギミック搭載"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fyousay-do%2F4904810954842%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fyousay-do%2Fi%2F10099193%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaJp30thSet: {
        id: "ania_jp_30th",
        title: "アニア ジュラシック・パーク 30周年記念セット",
        subtitle: "映画シリーズの原点！T-レックスやヴェロキラプトル、ディロフォサウルスなど名作を再現",
        type: "goods" as const,
        badgeText: "MOVIE EDITION",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_275/4904810298977_ll.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("アニア ジュラシック・パーク 30周年記念セット"),
        priceText: "PRICE: ¥4,400 (税込)",
        details: ["タカラトミー公式30周年記念パッケージ", "映画の名シーンを机上で再現可能", "コレクター・親子遊びの両方に人気"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア ジュラシック・パーク 30周年記念セット"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaBattleWorld: {
        id: "default_goods",
        title: "アニア パッとおかたづけ！恐竜大乱闘ワールド",
        subtitle: "バッグを広げると幅約1mのマップに！バトルもおかたづけもこれ一つ",
        type: "goods" as const,
        badgeText: "INTERACTIVE TOY",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_299/4904810921134_ll.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/s?k=%E3%82%A2%E3%83%8B%E3%82%A2+%E3%83%91%E3%83%83%E3%81%A8%E3%81%8A%E3%81%8B%E3%81%9F%E3%81%A5%E3%81%91%EF%BC%81%E6%81%90%E7%AB%9C%E5%A4%A7%E4%B9%B1%E9%97%98%E3%83%AF%E3%83%BC%E3%83%AB%E3%83%89"),
        priceText: "PRICE: ¥5,280 (税込)",
        details: ["タカラトミー公式", "操作ボタンでトントン恐竜バトル", "限定ゴールドティラノサウルス付き"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア パッとおかたづけ！恐竜大乱闘ワールド"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaExplorationIsland: {
        id: "dinosaur_eras_island",
        title: "アニア 合体！巨大！大乱闘！恐竜探検島",
        subtitle: "火山・闘技場・崖が一体となった巨大プレイマップ＆合体ギミックトイ",
        type: "goods" as const,
        badgeText: "DYNAMIC PLAYSET",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_203/4904810155218_ll.jpg?_ex=300x300",
        affiliateUrl: buildAffiliateUrl("https://www.amazon.co.jp/dp/B085MTFTQ4"),
        priceText: "PRICE: ¥7,480 (税込)",
        details: ["幅1m超の巨大探検マップ", "巨大ティラノサウルス合体機構", "アニア恐竜シリーズ最大級"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア 合体！恐竜探検島"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    mattelLabTrex: {
        id: "mattel_lab_trex",
        title: "マテル ジュラシック・ワールド ラボ襲撃！T-レックス",
        subtitle: "映画『復活の大地』連動！動く・光る・咆哮アクションとアプリ連動を搭載した大迫力モデル",
        type: "figure" as const,
        badgeText: "MOVIE EDITION",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/irohadohonten/cabinet/07128561/09622213/0194735317233_1.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("マテル ジュラシック・ワールド ラボ襲撃 T-レックス"),
        priceText: "PRICE: オープン価格",
        details: ["マテル公式・映画連動モデル", "ライト＆サウンド・噛みつきアクション", "無料アプリ連動でARスキャン遊びが可能"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Firohadohonten%2F0194735317233%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Firohadohonten%2Fi%2F10012068%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    mattelMosasaurus: {
        id: "mattel_mosasaurus",
        title: "マテル ジュラシック・ワールド スーパービッグ! モササウルス",
        subtitle: "全長約99cmの超巨大スケール！口を開けて別売りのミニフィギュアを飲み込める大迫力フィギュア",
        type: "figure" as const,
        badgeText: "SUPER BIG FIGURE",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/0620/0194735270620.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("マテル ジュラシックワールド スーパービッグ モササウルス"),
        priceText: "PRICE: オープン価格",
        details: ["全長約99cmの大迫力サイズ", "ミニフィギュアを飲み込むギミック搭載", "お腹を開けると飲み込んだフィギュアが出てくる構造"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("マテル ジュラシックワールド モササウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    legoMosasaurus: {
        id: "lego_mosasaurus",
        title: "レゴ(LEGO) ジュラシック・ワールド モササウルス 76974",
        subtitle: "レゴ ジュラシック・ワールドシリーズ！可動関節付きのモササウルスを組み立てられるブロックセット",
        type: "goods" as const,
        badgeText: "LEGO TOY",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/benelic-lcs/cabinet/jurassicworld/76974_01.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("レゴ ジュラシックワールド モササウルス 76974"),
        priceText: "PRICE: オープン価格",
        details: ["組み立て式のリアルなモササウルスフィギュア", "関節可動で様々な遊泳ポーズを再現可能", "レゴ公式ジュラシック・ワールドセット"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("レゴ モササウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    plannosaurusTrex: {
        id: "plannosaurus_trex",
        title: "プラノサウルス ティラノサウルス（バンダイスピリッツ）",
        subtitle: "骨格から外皮まで自分の手で組み立てる！最新学説の「羽毛パーツ」も再現可能な骨格プラモデル",
        type: "figure" as const,
        badgeText: "SKELETON MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/2622/4573102642622.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("プラノサウルス ティラノサウルス"),
        priceText: "PRICE: ¥1,430 (税込)",
        details: ["骨格ビルド→恐竜ビルドの2段階体験", "最新研究に基づく羽毛選択パーツ付属", "ニッパー・接着剤不要で子どもも安心"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F17821338%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F21227927%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    plannosaurusTriceratops: {
        id: "plannosaurus_triceratops",
        title: "プラノサウルス トリケラトプス（バンダイスピリッツ）",
        subtitle: "角とフリルの頭骨構造を骨格から体感できる！工具不要の本格恐竜プラモデル",
        type: "figure" as const,
        badgeText: "SKELETON MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/2639/4573102642639.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("プラノサウルス トリケラトプス"),
        priceText: "PRICE: ¥1,430 (税込)",
        details: ["骨格から角竜の体の構造を学習", "デンタルバッテリー歯列構造まで再現", "ニッパー・接着剤不要で組み立て簡単"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbook%2F17821339%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbook%2Fi%2F21227933%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    plannosaurusMosasaurus: {
        id: "plannosaurus_mosasaurus",
        title: "プラノサウルス モササウルス（バンダイスピリッツ）",
        subtitle: "「なぜ恐竜ではないのか？」ヒレの骨格や二重関節のアゴを組み立てて学べるプラモデル",
        type: "figure" as const,
        badgeText: "SKELETON MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/biccamera/cabinet/product/7578/00000010874452_a01.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("プラノサウルス モササウルス"),
        priceText: "PRICE: ¥1,650 (税込)",
        details: ["海生爬虫類特有のヒレ骨格を忠実再現", "上アゴの翼状骨歯まで再現した精密設計", "工具不要で骨格→生体を体験"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fbiccamera%2F4573102653215%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fbiccamera%2Fi%2F14226126%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    favoriteBrachiosaurus: {
        id: "favorite_brachiosaurus_vinyl",
        title: "フェバリット｜Favorite 恐竜 ブラキオサウルス ビニールモデル",
        subtitle: "全長約49cm！軽くて丈夫なソフビ製で、圧倒的迫力と安全性を両立した巨大モデル",
        type: "figure" as const,
        badgeText: "SOFT VINYL MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/biccamera/cabinet/product/2975/00000002388316_a01.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("フェバリット ブラキオサウルス ビニールモデル"),
        priceText: "PRICE: ¥1,760 (税込)",
        details: ["古生物造形家・荒木一成氏監修", "全長約49cmのビッグサイズ", "柔らかいソフビ素材で安全・頑丈"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("フェバリット ブラキオサウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    favoriteIguanodon: {
        id: "favorite_iguanodon",
        title: "フェバリット ダイナソー ソフトモデル イグアノドン",
        subtitle: "恐竜造形家・荒木一成氏原型制作！親指の鋭いトゲや筋肉の質感までリアルに再現",
        type: "figure" as const,
        badgeText: "SOFT VINYL MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/soprano/cabinet/00473136/fdw-018-1.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("フェバリット イグアノドン ソフトモデル"),
        priceText: "PRICE: ¥1,100 (税込)",
        details: ["荒木一成氏による学術的リアル造形", "トレードマークの親指スパイクを忠実再現", "軽くて落としても壊れにくいソフト素材"],
        rakutenAffiliateUrl: "https://af.moshimo.com/af/c/click?a_id=5603988&p_id=54&pc_id=54&pl_id=616&url=https%3A%2F%2Fitem.rakuten.co.jp%2Fsoprano%2Ffdw-018%2F&m=http%3A%2F%2Fm.rakuten.co.jp%2Fsoprano%2Fi%2F10021767%2F",
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    }
} satisfies Record<string, AffiliateProduct>;

// 共通フォールバック用の商品データ (個別設定がない恐竜・記事で表示)
export const DEFAULT_AFFILIATE_PRODUCTS: AffiliateProduct[] = [
    PRODUCT_CATALOG.bookBattleKing,
    PRODUCT_CATALOG.bookNeo,
    PRODUCT_CATALOG.aniaBattleWorld
];

// 特定の主要恐竜およびGSCお宝トピック記事に対する個別アフィリエイト商品マップ
export const DINO_AFFILIATE_MAP: Record<string, AffiliateProduct[]> = {
    // === 人気恐竜（個別図鑑） ===
    "tyrannosaurus": [
        PRODUCT_CATALOG.aniaTrex,
        PRODUCT_CATALOG.bookLiveTrex,
        PRODUCT_CATALOG.plannosaurusTrex
    ],
    "triceratops": [
        PRODUCT_CATALOG.aniaTriceratops,
        PRODUCT_CATALOG.plannosaurusTriceratops,
        PRODUCT_CATALOG.bookNeo
    ],
    "spinosaurus": [
        PRODUCT_CATALOG.aniaJwMosasaurusDx,
        PRODUCT_CATALOG.bookSpinoStory
    ],
    "stegosaurus": [
        PRODUCT_CATALOG.aniaStegosaurus
    ],
    "ankylosaurus": [
        PRODUCT_CATALOG.aniaAnkylosaurus
    ],
    "mosasaurus": [
        PRODUCT_CATALOG.mattelMosasaurus,
        PRODUCT_CATALOG.legoMosasaurus,
        PRODUCT_CATALOG.plannosaurusMosasaurus
    ],
    "velociraptor": [
        PRODUCT_CATALOG.aniaVelociraptor,
        PRODUCT_CATALOG.aniaJp30thSet
    ],
    "brachiosaurus": [
        PRODUCT_CATALOG.aniaBrachiosaurus,
        PRODUCT_CATALOG.favoriteBrachiosaurus
    ],
    "iguanodon": [
        PRODUCT_CATALOG.favoriteIguanodon
    ],
    "aquilops": [
        PRODUCT_CATALOG.aniaJwMosasaurusDx,
        PRODUCT_CATALOG.mattelLabTrex
    ],

    // === GSCお宝記事・高需要トピック特集 ===
    "dinosaur-books-selection": [
        PRODUCT_CATALOG.bookNeo,
        PRODUCT_CATALOG.bookMove,
        PRODUCT_CATALOG.bookLive
    ],
    "dinosaur-picture-books-kids": [
        PRODUCT_CATALOG.bookHakken,
        PRODUCT_CATALOG.bookNeoMadoake,
        PRODUCT_CATALOG.bookYomikikase
    ],
    "dinosaur-eras-guide": [
        PRODUCT_CATALOG.bookGet,
        PRODUCT_CATALOG.aniaExplorationIsland,
        PRODUCT_CATALOG.bookNeo
    ],
    "dinosaur-size-ranking": [
        PRODUCT_CATALOG.aniaBrachiosaurus,
        PRODUCT_CATALOG.favoriteBrachiosaurus,
        PRODUCT_CATALOG.bookNeo
    ],
    "strongest-dinosaur-ranking-kids": [
        PRODUCT_CATALOG.bookBattleKing,
        PRODUCT_CATALOG.aniaBattleWorld,
        PRODUCT_CATALOG.mattelLabTrex
    ],
    "strongest-dinosaur-debate": [
        PRODUCT_CATALOG.bookBattleKing,
        PRODUCT_CATALOG.bookLiveTrex,
        PRODUCT_CATALOG.aniaBattleWorld
    ],
    "popular-dinosaur-ranking-kids": [
        PRODUCT_CATALOG.aniaTrex,
        PRODUCT_CATALOG.aniaTriceratops,
        PRODUCT_CATALOG.bookNeo
    ],
    "jurassic-world-rebirth-science": [
        PRODUCT_CATALOG.aniaJwMosasaurusDx,
        PRODUCT_CATALOG.mattelLabTrex,
        PRODUCT_CATALOG.aniaJp30thSet
    ],
    "jurassic-world-dinosaurs-vs-reality": [
        PRODUCT_CATALOG.aniaJp30thSet,
        PRODUCT_CATALOG.aniaJwMosasaurusDx,
        PRODUCT_CATALOG.bookLiveTrex
    ],
    "trex-feathers": [
        PRODUCT_CATALOG.bookLiveTrex,
        PRODUCT_CATALOG.plannosaurusTrex,
        PRODUCT_CATALOG.aniaTrex
    ],
    "trex-small-arms": [
        PRODUCT_CATALOG.bookLiveTrex,
        PRODUCT_CATALOG.mattelLabTrex,
        PRODUCT_CATALOG.plannosaurusTrex
    ],
    "dueling-dinosaurs-nanotyrannus": [
        PRODUCT_CATALOG.bookLiveTrex,
        PRODUCT_CATALOG.plannosaurusTrex,
        PRODUCT_CATALOG.plannosaurusTriceratops
    ],
    "not-dinosaurs-truth": [
        PRODUCT_CATALOG.plannosaurusMosasaurus,
        PRODUCT_CATALOG.aniaMosasaurusFloat,
        PRODUCT_CATALOG.bookMove
    ],
    "pteranodon-guide": [
        PRODUCT_CATALOG.bookMove,
        PRODUCT_CATALOG.bookNeo,
        PRODUCT_CATALOG.aniaMosasaurusFloat
    ],
    "fukui-dinosaur-museum-guide": [
        PRODUCT_CATALOG.bookNeo,
        PRODUCT_CATALOG.bookWonda,
        PRODUCT_CATALOG.bookAtoZ
    ],
    "katsuyama-dino-park": [
        PRODUCT_CATALOG.bookAtoZ,
        PRODUCT_CATALOG.bookHakken,
        PRODUCT_CATALOG.aniaTrex
    ],
    "japan-new-dinosaurs-2024-2026": [
        PRODUCT_CATALOG.bookWonda,
        PRODUCT_CATALOG.bookNeo,
        PRODUCT_CATALOG.bookAtoZ
    ],
    "first-named-dinosaur": [
        PRODUCT_CATALOG.favoriteIguanodon,
        PRODUCT_CATALOG.bookWonda,
        PRODUCT_CATALOG.bookNeo
    ],
    "dilophosaurus-frill": [
        PRODUCT_CATALOG.aniaJp30thSet,
        PRODUCT_CATALOG.aniaVelociraptor,
        PRODUCT_CATALOG.bookMove
    ]
};
