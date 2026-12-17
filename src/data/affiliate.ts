export type AffiliateTag =
    | 'all'
    | 'carnivore'
    | 'herbivore'
    | 'marine'
    | 'pterosaur'
    | 'paleozoic'
    | 'japan'
    | 'triassic'
    | 'jurassic'
    | 'cretaceous';

export interface SpecimenAffiliateContext {
    diet?: string;
    era?: string;
    region?: string;
    group?: string;
}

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
    yahooAffiliateUrl?: string;   // Yahoo!ショッピング用のアフィリエイトURL (任意)
    impressionUrl?: string;       // インプレッション計測用URL (任意)
    visualBrand?: string;         // 画像未設定時のHUDブランドラベル (任意)
    visualIcon?: string;          // 画像未設定時のHUDアイコン (任意)
}

// もしもアフィリエイトの広告ID（プロモーションごとに固有のa_idが発行されます）
export const MOSHIMO_AMAZON_ID = "5603972";
export const MOSHIMO_RAKUTEN_ID = "5603988";
export const MOSHIMO_YAHOO_ID = "5939193";
export const MOSHIMO_RAKUTEN_TRAVEL_ID = "5990917";

// もしもアフィリエイト 計測用インプレッションURL
export const MOSHIMO_AMAZON_IMPRESSION_URL = `https://i.moshimo.com/af/i/impression?a_id=${MOSHIMO_AMAZON_ID}&p_id=170&pc_id=185&pl_id=4062`;
const MOSHIMO_RAKUTEN_IMPRESSION_URL = `https://i.moshimo.com/af/i/impression?a_id=${MOSHIMO_RAKUTEN_ID}&p_id=54&pc_id=54&pl_id=616`;
export const MOSHIMO_YAHOO_IMPRESSION_URL = `https://i.moshimo.com/af/i/impression?a_id=${MOSHIMO_YAHOO_ID}&p_id=1225&pc_id=1925&pl_id=18502`;
export const MOSHIMO_RAKUTEN_TRAVEL_IMPRESSION_URL = `https://i.moshimo.com/af/i/impression?a_id=${MOSHIMO_RAKUTEN_TRAVEL_ID}&p_id=55&pc_id=55&pl_id=624`;

// 楽天トラベル用アフィリエイトリンク生成
export function buildRakutenTravelUrl(travelUrl: string): string {
    if (!MOSHIMO_RAKUTEN_TRAVEL_ID) {
        return travelUrl;
    }
    return `https://af.moshimo.com/af/c/click?a_id=${MOSHIMO_RAKUTEN_TRAVEL_ID}&p_id=55&pc_id=55&pl_id=624&url=${encodeURIComponent(travelUrl)}`;
}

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
    const cleanedQuery = searchQuery.replace(/[\(\)\[\]【】｜\|]/g, ' ').replace(/\s+/g, ' ').trim(); // 記号を除去して検索精度を高める
    const defaultRakutenUrl = `https://search.rakuten.co.jp/search/mall/${encodeURIComponent(cleanedQuery)}/`;
    if (!MOSHIMO_RAKUTEN_ID) {
        return defaultRakutenUrl; // IDが未設定の場合は通常の楽天市場の検索結果URLを返す
    }
    const encodedUrl = encodeURIComponent(defaultRakutenUrl);
    // もしもアフィリエイト楽天市場プロモーションID (p_id=54, pc_id=54, pl_id=616)
    return `https://af.moshimo.com/af/c/click?a_id=${MOSHIMO_RAKUTEN_ID}&p_id=54&pc_id=54&pl_id=616&url=${encodedUrl}`;
}

// Yahoo!ショッピング用アフィリエイトリンク生成（検索キーワードから自動生成）
export function buildYahooAffiliateUrl(searchQuery: string): string {
    const cleanedQuery = searchQuery.replace(/[\(\)\[\]【】｜\|『』「」・]/g, ' ').replace(/\s+/g, ' ').trim();
    const defaultYahooUrl = `https://shopping.yahoo.co.jp/search?p=${encodeURIComponent(cleanedQuery)}`;
    if (!MOSHIMO_YAHOO_ID) {
        return defaultYahooUrl;
    }
    const encodedUrl = encodeURIComponent(defaultYahooUrl);
    // もしもアフィリエイトYahoo!ショッピングプロモーションID (p_id=1225, pc_id=1925, pl_id=18502)
    return `https://af.moshimo.com/af/c/click?a_id=${MOSHIMO_YAHOO_ID}&p_id=1225&pc_id=1925&pl_id=18502&url=${encodedUrl}`;
}

// 既存商品のAmazon検索URLからクリーンな検索キーワードを抽出してYahoo!リンクを生成
export function getYahooUrlForProduct(product: AffiliateProduct): string {
    if (product.yahooAffiliateUrl) return product.yahooAffiliateUrl;
    const urlMatch = product.affiliateUrl.match(/url=([^&]+)/);
    if (urlMatch) {
        try {
            const decodedAmazon = decodeURIComponent(urlMatch[1]);
            const qMatch = decodedAmazon.match(/[?&]k=([^&]+)/);
            if (qMatch) {
                return buildYahooAffiliateUrl(decodeURIComponent(qMatch[1]));
            }
        } catch {
            // fall through to title
        }
    }
    return buildYahooAffiliateUrl(product.title);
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
        affiliateUrl: buildAmazonSearchUrl("恐竜最強王図鑑"),
        priceText: "PRICE: ¥968 (税込)",
        details: ["バトルシミュレーション形式", "トーナメント対決構成", "小学生に大人気の読書入門書"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("恐竜最強王図鑑"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookNeo: {
        id: "book_neo",
        title: "小学館の図鑑NEO [新版] 恐竜 DVD付き",
        subtitle: "実物化石写真の多さと圧倒的な学術的信頼度を誇る決定版恐竜図鑑",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/3118/9784092173118_1_24.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("小学館の図鑑NEO 新版 恐竜 DVD付き"),
        priceText: "PRICE: ¥2,200 (税込)",
        details: ["最新恐竜データ400種以上", "ドラえもんDVD付き（約70分）", "実物化石写真が豊富で学習に最適"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("小学館の図鑑NEO 新版 恐竜 DVD付き"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookMove: {
        id: "book_move",
        title: "講談社の動く図鑑MOVE 恐竜 [新訂二版] DVD付き",
        subtitle: "躍動感あふれるイラストとNHKスペシャル映像で生態を体感できる図鑑",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/9678/9784065369678.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("講談社の動く図鑑MOVE 恐竜 新訂二版"),
        priceText: "PRICE: ¥2,200 (税込)",
        details: ["掲載種数：約320種", "NHKスペシャルDVD付き（約60分）", "大迫力の生態・戦闘イラスト"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("講談社の動く図鑑MOVE 恐竜 新訂二版"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookLive: {
        id: "book_live",
        title: "学研の図鑑LIVE 恐竜 新版 DVD付き",
        subtitle: "スマホをかざすと3D恐竜が飛び出す、BBC映像連動の最先端AR図鑑",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/1845/9784052051845_1_2.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("学研の図鑑LIVE 恐竜 新版"),
        priceText: "PRICE: ¥2,420 (税込)",
        details: ["掲載種数：約350種", "BBCドキュメンタリーDVD付き", "スマホ連動の3DCG・AR機能搭載"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("学研の図鑑LIVE 恐竜 新版"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookLiveTrex: {
        id: "t_rex_book",
        title: "学研の図鑑LIVE エクストリーム ティラノサウルス",
        subtitle: "最新研究に基づき、ティラノサウルスを骨・筋肉・羽毛から生態まで徹底深掘り",
        type: "book" as const,
        badgeText: "ARCHIVAL BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/1073/9784052061073_1_2.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("学研の図鑑LIVE エクストリーム ティラノサウルス"),
        priceText: "PRICE: ¥2,420 (税込)",
        details: ["1冊丸ごとティラノサウルス特化", "羽毛・咬合力・前足の最新知見を網羅", "ティラノサウルス上科約30種を完全収録"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("学研の図鑑LIVE エクストリーム ティラノサウルス"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("ポプラディア大図鑑WONDA 恐竜"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookGet: {
        id: "dinosaur_eras_get",
        title: "角川の集める図鑑GET！ 恐竜",
        subtitle: "「どっちが強い!?」のキャラクターと旅する、生息年代・地域別の新型ビジュアル図鑑",
        type: "book" as const,
        badgeText: "AGE & REGION GUIDE",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/0572/9784041090572.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("角川の集める図鑑GET 恐竜"),
        priceText: "PRICE: ¥2,200 (税込)",
        details: ["小林快次先生監修", "生息年代と地域ごとに紹介", "考える力を育むナゾトキ図鑑"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("角川の集める図鑑GET 恐竜"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("はっけんずかん きょうりゅう 新版"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("小学館の図鑑NEO まどあけずかん きょうりゅう"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("よみきかせずかん きょうりゅう 真鍋真"),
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
        affiliateUrl: buildAmazonSearchUrl("恐竜トリケラトプスとスピノサウルス 黒川光広"),
        priceText: "PRICE: ¥1,430 (税込)",
        details: ["黒川光広・作絵", "たたかう恐竜たちシリーズ人気作", "子どもたちに大人気の定番恐竜絵本"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("恐竜トリケラトプスとスピノサウルス 黒川光広"),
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
        affiliateUrl: buildAmazonSearchUrl("アニア AL-01 ティラノサウルス"),
        priceText: "PRICE: ¥1,100 (税込)",
        details: ["タカラトミー公式", "口・脚・尾がリアル可動", "ラージサイズ定番モデル"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア AL-01 ティラノサウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaTriceratops: {
        id: "triceratops_figure",
        title: "アニア AL-02 トリケラトプス",
        subtitle: "3本の角と特徴的なフリル、首・尾が連動可動する精密フィギュア",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/morushop/cabinet/r_2025010236/20250102085147_88_1.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("アニア AL-02 トリケラトプス"),
        priceText: "PRICE: ¥1,100 (税込)",
        details: ["タカラトミー公式", "角と首・後脚が可動", "ラージサイズ定番モデル"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア AL-02 トリケラトプス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaStegosaurus: {
        id: "stegosaurus_figure",
        title: "アニア AL-03 ステゴサウルス",
        subtitle: "背中に立ち並ぶ骨板と、尾の鋭いスパイク（サゴマイザー）をリアルに再現",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_131/4904810496281_ll.jpg?_ex=300x300",
        affiliateUrl: buildAmazonSearchUrl("アニア AL-03 ステゴサウルス"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア AL-07 モササウルス"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア AL-12 ヴェロキラプトル"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaAnkylosaurus: {
        id: "ankylosaurus_figure",
        title: "アニア アンキロサウルス",
        subtitle: "全身を覆う鎧装装甲と、ハンマー状の堅牢な尾を完全再現",
        type: "figure" as const,
        badgeText: "PRECISION MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/toyhobbymarket/cabinet/thumb/3/4904810895657.jpg?_ex=128x128",
        affiliateUrl: buildAmazonSearchUrl("アニア アンキロサウルス"),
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
        affiliateUrl: buildAmazonSearchUrl("アニア ジュラシック・ワールド 海のモササウルス DXセット"),
        priceText: "PRICE: ¥2,970 (税込)",
        details: ["タカラトミー公式・映画コラボDXセット", "モササウルス・スピノサウルス・アクイロプス同梱", "口・脚・尾などの可動ギミック搭載"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア ジュラシック・ワールド 海のモササウルス DXセット"),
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
        affiliateUrl: buildAmazonSearchUrl("アニア パッとおかたづけ！恐竜大乱闘ワールド"),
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
        affiliateUrl: buildAmazonSearchUrl("アニア 合体 恐竜探検島"),
        priceText: "PRICE: ¥7,480 (税込)",
        details: ["幅1m超の巨大探検マップ", "巨大ティラノサウルス合体機構", "アニア恐竜シリーズ最大級"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア 合体 恐竜探検島"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("マテル ジュラシック・ワールド ラボ襲撃 T-レックス"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("マテル ジュラシックワールド スーパービッグ モササウルス"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("レゴ ジュラシックワールド モササウルス 76974"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("プラノサウルス ティラノサウルス"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("プラノサウルス トリケラトプス"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("プラノサウルス モササウルス"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("フェバリット ブラキオサウルス ビニールモデル"),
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
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("フェバリット イグアノドン ソフトモデル"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },

    // --- 2025〜2026年 最新・人気＆高単価アイテム ---
    plannosaurusTrex1915: {
        id: "plannosaurus_trex_1915",
        title: "プラノサウルス ティラノサウルス 1915（バンダイスピリッツ）",
        subtitle: "2026年新作・歴史的学説モデル！100年前の直立姿勢と最新学説の違いを骨格から比較体験",
        type: "figure" as const,
        badgeText: "2026 NEW MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_602/4573102742469_1.jpg?_ex=300x300",
        visualBrand: "BANDAI SPIRITS",
        visualIcon: "🦴",
        affiliateUrl: buildAmazonSearchUrl("プラノサウルス ティラノサウルス 1915"),
        priceText: "PRICE: オープン価格",
        details: ["1915年当時の復元学説を再現した話題作", "最新復元モデルと並べて進化研究の歩みを体感", "ニッパー・接着剤不要で組み立て簡単"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("プラノサウルス ティラノサウルス 1915"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    plannosaurusSpino1915: {
        id: "plannosaurus_spino_1915",
        title: "プラノサウルス スピノサウルス 1915（バンダイスピリッツ）",
        subtitle: "2026年新作！学説が劇的に変化し続けるスピノサウルスの歴史的復元姿を骨格から学ぶ",
        type: "figure" as const,
        badgeText: "2026 NEW MODEL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_602/4573102742452_1.jpg?_ex=300x300",
        visualBrand: "BANDAI SPIRITS",
        visualIcon: "🦴",
        affiliateUrl: buildAmazonSearchUrl("プラノサウルス スピノサウルス 1915"),
        priceText: "PRICE: オープン価格",
        details: ["1915年当時の復元学説を立体化", "現在の半水生説との違いを直感的に理解", "骨格ビルド→外皮ビルドの2段階構成"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("プラノサウルス スピノサウルス 1915"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    plannosaurusRebirthSpino: {
        id: "plannosaurus_rebirth_spino",
        title: "プラノサウルス ジュラシック・ワールド スピノサウルス",
        subtitle: "映画『復活の大地』コラボモデル！迫力の骨格構造と最新作の劇中デザインを組み立てて堪能",
        type: "figure" as const,
        badgeText: "MOVIE EDITION",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_366/4573102687005_1.jpg?_ex=300x300",
        visualBrand: "BANDAI SPIRITS",
        visualIcon: "🦖",
        affiliateUrl: buildAmazonSearchUrl("プラノサウルス ジュラシック・ワールド スピノサウルス"),
        priceText: "PRICE: オープン価格",
        details: ["映画『ジュラシック・ワールド』コラボ仕様", "遊泳に適した尾や背ビレの骨格を精密再現", "工具不要で子どもから大人まで楽しめる"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("プラノサウルス ジュラシック・ワールド スピノサウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    plannosaurusRebirthTitano: {
        id: "plannosaurus_rebirth_titano",
        title: "プラノサウルス ジュラシック・ワールド ティタノサウルス",
        subtitle: "映画『復活の大地』注目の超巨大竜脚類！長い首と巨大な骨格構造を自分の手で組み上げる",
        type: "figure" as const,
        badgeText: "MOVIE EDITION",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_366/4573102687012_1.jpg?_ex=300x300",
        visualBrand: "BANDAI SPIRITS",
        visualIcon: "🦕",
        affiliateUrl: buildAmazonSearchUrl("プラノサウルス ジュラシック・ワールド ティタノサウルス"),
        priceText: "PRICE: オープン価格",
        details: ["映画『復活の大地』コラボ最新モデル", "超巨大竜脚類の気嚢・骨格構造を再現", "骨格標本状態でも飾れる2WAYディスプレイ"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("プラノサウルス ジュラシック・ワールド ティタノサウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    plannosaurusRebirthQuetzal: {
        id: "plannosaurus_rebirth_quetzal",
        title: "プラノサウルス ジュラシック・ワールド ケツァルコアトルス",
        subtitle: "史上最大級の翼竜を骨格から再現！空を飛ぶための軽量な骨組みと巨大な翼を体感",
        type: "figure" as const,
        badgeText: "MOVIE EDITION",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_378/4573102688675_1.jpg?_ex=300x300",
        visualBrand: "BANDAI SPIRITS",
        visualIcon: "🦅",
        affiliateUrl: buildAmazonSearchUrl("プラノサウルス ジュラシック・ワールド ケツァルコアトルス"),
        priceText: "PRICE: オープン価格",
        details: ["映画コラボの注目翼竜プラモデル", "恐竜とは異なる翼竜の翼骨格を学べる", "飛行ポーズで飾れる専用台座付き"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("プラノサウルス ジュラシック・ワールド ケツァルコアトルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaFukuiSkeleton: {
        id: "ania_fukui_skeleton",
        title: "アニア 福井県立恐竜博物館監修 骨格標本Ver.",
        subtitle: "福井県立恐竜博物館監修の特別モデル！蓄光素材で暗闇で光る大人気の骨格フィギュアシリーズ",
        type: "figure" as const,
        badgeText: "MUSEUM EDITION",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_629/4904810083665_1.jpg?_ex=300x300",
        visualBrand: "TAKARA TOMY × FPDM",
        visualIcon: "🦴",
        affiliateUrl: buildAmazonSearchUrl("アニア 福井県立恐竜博物館 骨格標本"),
        priceText: "PRICE: オープン価格",
        details: ["福井県立恐竜博物館の公式監修シリーズ", "暗闇で光る蓄光プリントの骨格デザイン", "博物館気分を楽しめる背景シート付き"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア 福井県立恐竜博物館 骨格標本"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    aniaStrongestTrex: {
        id: "ania_strongest_trex",
        title: "アニア ジュラシック・ワールド 蹴散らせ！最強T-レックス",
        subtitle: "クリスマス＆誕生日ランキング常連！大迫力のアクションギミックで遊べる大型T-レックス",
        type: "goods" as const,
        badgeText: "POPULAR GIFT",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/forma-ra/cabinet/onesell016/for7b228767dc_1.jpg?_ex=300x300",
        visualBrand: "TAKARA TOMY",
        visualIcon: "🦖",
        affiliateUrl: buildAmazonSearchUrl("アニア ジュラシック・ワールド 蹴散らせ 最強T-レックス"),
        priceText: "PRICE: オープン価格",
        details: ["通販ランキング上位の定番人気ギフト", "大迫力の噛みつき・アクションギミック", "手持ちのアニア恐竜と一緒に遊べる"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("アニア ジュラシック・ワールド 蹴散らせ 最強T-レックス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    laqDinosaurWorld: {
        id: "laq_dinosaur_world",
        title: "LaQ（ラキュー）ダイナソーワールド ディノキングダム",
        subtitle: "知育ブロックの王道！ティラノサウルスなど14種類以上の恐竜を組み替えられる大人気セット",
        type: "goods" as const,
        badgeText: "EDUCATIONAL TOY",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/edion/cabinet/goods/ll/img_293/4952907003478_1.jpg?_ex=300x300",
        visualBrand: "LaQ DINOSAUR WORLD",
        visualIcon: "🧩",
        affiliateUrl: buildAmazonSearchUrl("LaQ ダイナソーワールド ディノキングダム"),
        priceText: "PRICE: オープン価格",
        details: ["日本製の知育ブロックで空間認識力を育成", "福井県立恐竜博物館協力シリーズも展開", "5歳〜小学生のプレゼント指名買いNo.1クラス"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("LaQ ダイナソーワールド ディノキングダム"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    legoDinoFossils: {
        id: "lego_dino_fossils",
        title: "レゴ(LEGO) ジュラシック・ワールド 恐竜の化石シリーズ",
        subtitle: "T-レックスの頭骨や全身骨格をブロックで再現！飾って学べる高満足度のコレクターズセット",
        type: "goods" as const,
        badgeText: "LEGO COLLECTOR",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/rakuten24/cabinet/708/5702018062708.jpg?_ex=300x300",
        visualBrand: "LEGO JURASSIC WORLD",
        visualIcon: "🧱",
        affiliateUrl: buildAmazonSearchUrl("レゴ ジュラシック・ワールド 恐竜の化石"),
        priceText: "PRICE: オープン価格",
        details: ["博物館展示のような骨格ディスプレイが完成", "アゴの開閉や可動ギミックを搭載", "小学生〜大人まで喜ばれる高単価ギフト"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("レゴ ジュラシック・ワールド 恐竜の化石"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    schleichDino: {
        id: "schleich_dino",
        title: "シュライヒ（Schleich）恐竜フィギュア・ダイノアドベンチャー",
        subtitle: "ドイツ発の圧倒的リアル造形＆ハンドペイント！本物志向の子どもから大人まで魅了する名品",
        type: "figure" as const,
        badgeText: "REALISTIC FIGURE",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/3489/4059433573489.jpg?_ex=300x300",
        visualBrand: "SCHLEICH GERMANY",
        visualIcon: "🦕",
        affiliateUrl: buildAmazonSearchUrl("シュライヒ 恐竜 フィギュア"),
        priceText: "PRICE: オープン価格",
        details: ["1体ずつ手作業で塗装された緻密な質感", "火山・研究所プレイセットも大人気", "リアル志向のプレゼントやコレクションに最適"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("シュライヒ 恐竜 フィギュア"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    mattelHammond: {
        id: "mattel_hammond",
        title: "マテル ジュラシック・ワールド ハモンドコレクション",
        subtitle: "ガラスアイ＆全身多関節可動！圧倒的ディテールを誇るマテル最高峰の恐竜フィギュアシリーズ",
        type: "figure" as const,
        badgeText: "COLLECTOR SERIES",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/0040/0194735270040_3.jpg?_ex=300x300",
        visualBrand: "MATTEL HAMMOND",
        visualIcon: "🦖",
        affiliateUrl: buildAmazonSearchUrl("マテル ジュラシック・ワールド ハモンドコレクション"),
        priceText: "PRICE: オープン価格",
        details: ["リアルな質感と広い可動域で自由なポージング", "T-レックス・スピノ・ギガノトなど人気種を展開", "映画ファン・高学年〜大人ファン垂涎のシリーズ"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("マテル ジュラシック・ワールド ハモンドコレクション"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookSurvivalDino: {
        id: "book_survival_dino",
        title: "科学漫画サバイバルシリーズ『恐竜世界のサバイバル』",
        subtitle: "小学生に絶大な人気！スリル満点の冒険ストーリーを読みながら恐竜の知識が自然と身につく",
        type: "book" as const,
        badgeText: "POPULAR MANGA",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/3087/9784023323087_1_3.jpg?_ex=300x300",
        visualBrand: "朝日新聞出版",
        visualIcon: "📚",
        affiliateUrl: buildAmazonSearchUrl("恐竜世界のサバイバル 科学漫画サバイバルシリーズ"),
        priceText: "PRICE: オープン価格",
        details: ["累計数千万部超の大ヒット学習漫画シリーズ", "読書が苦手な子も夢中で一気読み", "恐竜クイズ好きの知識アップに最適"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("恐竜世界のサバイバル 科学漫画サバイバルシリーズ"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookMapDino: {
        id: "book_map_dino",
        title: "地図で見る恐竜の暮らし図鑑（大陸・生息地ビジュアル解説）",
        subtitle: "「どの大陸にどんな恐竜がいたのか？」世界地図と生態系から古生物の広がりを直感的に学ぶ",
        type: "book" as const,
        badgeText: "WORLD ATLAS",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/0515/9784422430515_2.jpg?_ex=300x300",
        visualBrand: "GEOGRAPHIC GUIDE",
        visualIcon: "🌍",
        affiliateUrl: buildAmazonSearchUrl("地図で見る恐竜の暮らし図鑑"),
        priceText: "PRICE: オープン価格",
        details: ["世界マップと連動した生息地・大陸移動解説", "通常の図鑑の次の1冊として最適", "地理感覚と古生物学を同時に養える"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("地図で見る恐竜の暮らし図鑑"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    fossilDigKit: {
        id: "fossil_dig_kit",
        title: "恐竜 化石発掘キット（発掘体験＆骨格組み立てセット）",
        subtitle: "石膏ブロックを削って化石を発掘！ハンマーとノミで古生物学者になりきれる体験型知育トイ",
        type: "goods" as const,
        badgeText: "EXCAVATION KIT",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/augur-store/cabinet/img2/xw541.jpg?_ex=300x300",
        visualBrand: "SCIENCE KIT",
        visualIcon: "⛏️",
        affiliateUrl: buildAmazonSearchUrl("恐竜 化石発掘キット 骨格"),
        priceText: "PRICE: オープン価格",
        details: ["削って探すリアルな発掘体験に子どもが大熱中", "発掘したパーツを組み立てて骨格標本が完成", "冬休み・夏休みの自由研究やプチギフトに人気"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("恐竜 化石発掘キット 骨格"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },

    // --- 未開拓売れ筋ジャンル厳選8アイテム（全53商品プール拡充） ---
    bookRealSize: {
        id: "book_real_size",
        title: "リアルサイズ古生物図鑑（土屋健 / 技術評論社）",
        subtitle: "「もし現代の街に古生物がいたら？」実寸比率で大きさを体感できる大人気ビジュアル図鑑",
        type: "book" as const,
        badgeText: "REAL SCALE BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/6560/9784297106560.jpg?_ex=300x300",
        visualBrand: "技術評論社",
        visualIcon: "📐",
        affiliateUrl: buildAmazonSearchUrl("リアルサイズ古生物図鑑 土屋健"),
        priceText: "PRICE: オープン価格",
        details: ["現代の風景×実寸大古生物の圧倒的ビジュアル", "高学年〜大人の恐竜ファンにも大ベストセラー", "サイズ比較シミュレータ好き必携の1冊"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("リアルサイズ古生物図鑑 土屋健"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    bookOmaeUmasoudana: {
        id: "book_omae_umasoudana",
        title: "おまえ うまそうだな（宮西達也 / ポプラ社）",
        subtitle: "累計数百万部の恐竜絵本No.1金字塔！ティラノサウルスとアンキロサウルスの赤ちゃんの感動作",
        type: "book" as const,
        badgeText: "CLASSIC PICTURE BOOK",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/book/cabinet/6439/9784591076439_1_6.jpg?_ex=300x300",
        visualBrand: "ポプラ社",
        visualIcon: "📖",
        affiliateUrl: buildAmazonSearchUrl("おまえ うまそうだな 宮西達也"),
        priceText: "PRICE: オープン価格",
        details: ["親子で笑って泣ける名作ティラノサウルスシリーズ", "読み聞かせ・入園祝いやプレゼントの超定番", "幼児〜小学校低学年まで幅広く愛される1冊"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("おまえ うまそうだな 宮西達也"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    fossilSpinoTooth: {
        id: "fossil_spino_tooth",
        title: "本物の「スピノサウルス 歯の化石」（標本ケース付き）",
        subtitle: "約1億年前の白亜紀から蘇る本物の恐竜化石！標本ケース付きですぐに飾れる憧れのコレクター品",
        type: "figure" as const,
        badgeText: "GENUINE FOSSIL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/upstone/cabinet/re8/b7165.jpg?_ex=300x300",
        visualBrand: "REAL SPECIMEN",
        visualIcon: "🦷",
        affiliateUrl: buildAmazonSearchUrl("スピノサウルス 歯 化石 本物"),
        priceText: "PRICE: オープン価格",
        details: ["モロッコ産・本物の白亜紀スピノサウルスの歯", "観察・展示に便利な標本ケース付きモデル多数", "小学生の自由研究や特別なギフトに大人気"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("スピノサウルス 歯 化石 本物"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    fossilMosaTooth: {
        id: "fossil_mosa_tooth",
        title: "本物の「モササウルス 歯の化石」（標本ケース付き）",
        subtitle: "白亜紀の海の王者モササウルスの本物の歯！鋭い円錐形のフォルムを間近で観察できるリアル標本",
        type: "figure" as const,
        badgeText: "GENUINE FOSSIL",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/chanet/cabinet/8097/809279-1.jpg?_ex=300x300",
        visualBrand: "REAL SPECIMEN",
        visualIcon: "🦷",
        affiliateUrl: buildAmazonSearchUrl("モササウルス 歯 化石 本物"),
        priceText: "PRICE: オープン価格",
        details: ["太古の海を支配したモササウルスの本物の歯", "手頃な価格帯で手に入る本格古生物標本", "海生爬虫類ファンへのサプライズギフトに最適"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("モササウルス 歯 化石 本物"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    fossilCollectionSet: {
        id: "fossil_collection_set",
        title: "本物の「化石標本コレクションセット」（アンモナイト・三葉虫等）",
        subtitle: "アンモナイト・三葉虫・サメの歯など太古の本物化石をまとめて観察できる学習標本ボックス",
        type: "goods" as const,
        badgeText: "FOSSIL COLLECTION",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/kids-m/cabinet/genesis/sele-kase1.jpg?_ex=300x300",
        visualBrand: "FOSSIL MUSEUM SET",
        visualIcon: "🐚",
        affiliateUrl: buildAmazonSearchUrl("化石 標本 セット 本物 アンモナイト"),
        priceText: "PRICE: オープン価格",
        details: ["古生代〜中生代の本物化石を複数種収録", "標本ボックス＆解説付きで自由研究に大活躍", "知的好奇心を刺激する本格サイエンスギフト"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("化石 標本 セット 本物 アンモナイト"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    rcDinoTrex: {
        id: "rc_dino_trex",
        title: "恐竜ラジコン（歩く・吠える・水蒸気ミスト噴射T-REX）",
        subtitle: "リモコン操作で歩く・吠える・目が光る！口から水蒸気ミストを噴射する大迫力の電動T-レックス",
        type: "goods" as const,
        badgeText: "RC ACTION TOY",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/robotplaza/cabinet/rcdino/rcdino0001.jpg?_ex=300x300",
        visualBrand: "RC DINOSAUR",
        visualIcon: "🎮",
        affiliateUrl: buildAmazonSearchUrl("恐竜 ラジコン ミスト ティラノサウルス"),
        priceText: "PRICE: オープン価格",
        details: ["歩行・咆哮・LED発光＆水蒸気ミストの豪華ギミック", "誕生日・クリスマスランキング常連のサプライズ玩具", "迫力満点のアクションに子どもが大興奮"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("恐竜 ラジコン ミスト ティラノサウルス"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    colorataPlushDino: {
        id: "colorata_plush_dino",
        title: "カロラータ（COLORATA）恐竜ぬいぐるみ",
        subtitle: "博物館ショップでも定番！リアルな造形とふわふわの肌触りを両立した大人気の恐竜ぬいぐるみ",
        type: "figure" as const,
        badgeText: "MUSEUM PLUSH",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/yoroyorozuya/cabinet/11161606/30891023_0.jpg?_ex=300x300",
        visualBrand: "COLORATA",
        visualIcon: "🧸",
        affiliateUrl: buildAmazonSearchUrl("カロラータ 恐竜 ぬいぐるみ"),
        priceText: "PRICE: オープン価格",
        details: ["生物の特徴を忠実に再現したカロラータ公式品質", "柔らかくて安全なので幼児の添い寝・抱っこに最適", "ティラノ・トリケラ・ステゴ等ラインナップ豊富"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("カロラータ 恐竜 ぬいぐるみ"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    },
    dinoLunchSet: {
        id: "dino_lunch_set",
        title: "恐竜 弁当箱・ランチグッズ セット",
        subtitle: "幼稚園・保育園・遠足や博物館のお出かけに！恐竜好きの子どもが毎日喜ぶお弁当箱＆ランチセット",
        type: "goods" as const,
        badgeText: "DAILY GOODS",
        imageUrl: "https://thumbnail.image.rakuten.co.jp/@0_mall/w0123/cabinet/05550587/09530317/imgrc0106794297.jpg?_ex=300x300",
        visualBrand: "KIDS LUNCH GOODS",
        visualIcon: "🍱",
        affiliateUrl: buildAmazonSearchUrl("恐竜 弁当箱 セット"),
        priceText: "PRICE: オープン価格",
        details: ["入園・入学準備や遠足に大活躍の実用恐竜グッズ", "お弁当箱・トリオセット・巾着など一式揃う人気商品", "毎日の食事やお出かけがもっと楽しくなる定番ギフト"],
        rakutenAffiliateUrl: buildRakutenAffiliateUrl("恐竜 弁当箱 セット"),
        impressionUrl: MOSHIMO_RAKUTEN_IMPRESSION_URL
    }
} satisfies Record<string, AffiliateProduct>;

// 全商品の属性タグマップ（方式C：恐竜の属性に応じたスマート選出に使用）
const PRODUCT_TAGS: Record<keyof typeof PRODUCT_CATALOG, AffiliateTag[]> = {
    bookBattleKing: ['all', 'carnivore', 'cretaceous', 'jurassic'],
    bookNeo: ['all', 'carnivore', 'herbivore', 'triassic', 'jurassic', 'cretaceous', 'japan'],
    bookMove: ['all', 'carnivore', 'herbivore', 'marine', 'pterosaur', 'jurassic', 'cretaceous'],
    bookLive: ['all', 'carnivore', 'herbivore', 'jurassic', 'cretaceous'],
    bookLiveTrex: ['carnivore', 'cretaceous'],
    bookWonda: ['all', 'japan', 'herbivore', 'triassic', 'cretaceous'],
    bookGet: ['all', 'triassic', 'jurassic', 'cretaceous', 'paleozoic'],
    bookHakken: ['all', 'herbivore', 'carnivore', 'jurassic', 'cretaceous'],
    bookNeoMadoake: ['all', 'herbivore', 'carnivore', 'cretaceous'],
    bookYomikikase: ['all', 'herbivore', 'carnivore', 'triassic', 'jurassic'],
    bookAtoZ: ['all', 'japan', 'herbivore', 'carnivore'],
    bookSpinoStory: ['carnivore', 'herbivore', 'cretaceous'],
    bookSurvivalDino: ['all', 'carnivore', 'herbivore', 'triassic', 'jurassic', 'cretaceous'],
    bookMapDino: ['all', 'triassic', 'jurassic', 'cretaceous', 'japan'],
    bookRealSize: ['all', 'paleozoic', 'marine', 'pterosaur', 'triassic', 'jurassic', 'cretaceous'],
    bookOmaeUmasoudana: ['all', 'carnivore', 'herbivore', 'cretaceous'],

    aniaTrex: ['carnivore', 'cretaceous', 'all'],
    aniaTriceratops: ['herbivore', 'cretaceous', 'all'],
    aniaStegosaurus: ['herbivore', 'jurassic'],
    aniaBrachiosaurus: ['herbivore', 'jurassic'],
    aniaMosasaurusFloat: ['marine', 'cretaceous'],
    aniaVelociraptor: ['carnivore', 'cretaceous'],
    aniaAnkylosaurus: ['herbivore', 'cretaceous'],
    aniaJwMosasaurusDx: ['marine', 'carnivore', 'herbivore', 'cretaceous'],
    aniaFukuiSkeleton: ['all', 'japan', 'carnivore', 'herbivore', 'jurassic', 'cretaceous'],
    mattelLabTrex: ['carnivore', 'cretaceous'],
    mattelMosasaurus: ['marine', 'cretaceous'],
    mattelHammond: ['carnivore', 'herbivore', 'jurassic', 'cretaceous'],
    plannosaurusTrex: ['carnivore', 'cretaceous', 'all'],
    plannosaurusTriceratops: ['herbivore', 'cretaceous', 'all'],
    plannosaurusMosasaurus: ['marine', 'cretaceous'],
    plannosaurusTrex1915: ['carnivore', 'cretaceous'],
    plannosaurusSpino1915: ['carnivore', 'cretaceous'],
    plannosaurusRebirthSpino: ['carnivore', 'cretaceous'],
    plannosaurusRebirthTitano: ['herbivore', 'cretaceous', 'jurassic'],
    plannosaurusRebirthQuetzal: ['pterosaur', 'cretaceous'],
    favoriteBrachiosaurus: ['herbivore', 'jurassic', 'cretaceous'],
    favoriteIguanodon: ['herbivore', 'cretaceous'],
    schleichDino: ['all', 'carnivore', 'herbivore', 'jurassic', 'cretaceous'],
    fossilSpinoTooth: ['carnivore', 'cretaceous', 'all'],
    fossilMosaTooth: ['marine', 'cretaceous', 'paleozoic'],
    colorataPlushDino: ['all', 'herbivore', 'carnivore', 'jurassic', 'cretaceous'],

    aniaJp30thSet: ['all', 'carnivore', 'jurassic', 'cretaceous'],
    aniaBattleWorld: ['all', 'carnivore', 'herbivore', 'cretaceous'],
    aniaExplorationIsland: ['all', 'carnivore', 'herbivore', 'jurassic', 'cretaceous'],
    aniaStrongestTrex: ['all', 'carnivore', 'cretaceous'],
    legoMosasaurus: ['marine', 'cretaceous'],
    legoDinoFossils: ['all', 'carnivore', 'herbivore', 'jurassic', 'cretaceous'],
    laqDinosaurWorld: ['all', 'japan', 'carnivore', 'herbivore', 'jurassic', 'cretaceous'],
    fossilDigKit: ['all', 'japan', 'paleozoic', 'triassic', 'jurassic', 'cretaceous'],
    fossilCollectionSet: ['all', 'paleozoic', 'marine', 'triassic', 'jurassic'],
    rcDinoTrex: ['all', 'carnivore', 'cretaceous'],
    dinoLunchSet: ['all', 'carnivore', 'herbivore', 'triassic', 'jurassic', 'cretaceous'],
};

// 恐竜の属性データからマッチング用タグ配列を生成
export function resolveSpecimenTags(ctx?: SpecimenAffiliateContext): AffiliateTag[] {
    const tags = new Set<AffiliateTag>();
    if (!ctx) return ['all'];

    const group = ctx.group || '';
    const diet = ctx.diet || '';
    const era = ctx.era || '';
    const region = ctx.region || '';

    if (/海生|首長竜|魚竜|モササウルス|板歯|鰭竜|海洋|ウミガメ|アンモナイト|三葉虫|アノマロカリス|ダンクル/.test(group + region)) {
        tags.add('marine');
    }
    if (/翼竜/.test(group)) {
        tags.add('pterosaur');
    }
    if (/古生代|カンブリア|オルドビス|シルル|デボン|石炭|ペルム/.test(era + group)) {
        tags.add('paleozoic');
    }
    if (/日本|福井|兵庫|北海道|熊本|福島|和歌山|石川|岩手|長崎|群馬/.test(region)) {
        tags.add('japan');
    }
    if (/三畳紀/.test(era)) tags.add('triassic');
    if (/ジュラ紀/.test(era)) tags.add('jurassic');
    if (/白亜紀/.test(era)) tags.add('cretaceous');

    if (/植物食|草食/.test(diet)) {
        tags.add('herbivore');
    } else if (/肉食|魚食|昆虫食/.test(diet)) {
        tags.add('carnivore');
    }

    if (tags.size === 0) tags.add('all');
    return [...tags];
}

// 属性タグに応じてバランスの良い候補商品プール（最大24件・book/figure/goods網羅）を返す
export function getSmartAffiliatePool(ctx?: SpecimenAffiliateContext): AffiliateProduct[] {
    const targetTags = resolveSpecimenTags(ctx);
    const isSpecificHabitat = targetTags.includes('marine') || targetTags.includes('pterosaur') || targetTags.includes('paleozoic');

    const scored = (Object.keys(PRODUCT_CATALOG) as Array<keyof typeof PRODUCT_CATALOG>).map((key) => {
        const product = PRODUCT_CATALOG[key];
        const pTags = PRODUCT_TAGS[key];
        let score = 0;

        for (const t of targetTags) {
            if (pTags.includes(t)) {
                // 海洋・翼竜・古生代・日本は強く優先重み付け
                if (t === 'marine' || t === 'pterosaur' || t === 'paleozoic' || t === 'japan') {
                    score += 5;
                } else {
                    score += 2;
                }
            }
        }
        if (pTags.includes('all')) score += 1;

        // 海洋・翼竜ページに純粋な陸上肉食T-REX特化グッズが混ざりすぎないよう微調整
        if (isSpecificHabitat && !pTags.some((t) => targetTags.includes(t)) && !pTags.includes('all')) {
            score -= 2;
        }

        return { product, score };
    });

    const pool: AffiliateProduct[] = [];
    const seen = new Set<string>();

    // 各カテゴリ（book / figure / goods）からスコア上位をバランスよく最大8件ずつ確保
    for (const type of ['book', 'figure', 'goods'] as const) {
        const byType = scored
            .filter((item) => item.product.type === type && item.score > 0)
            .sort((a, b) => b.score - a.score);
        for (const item of byType.slice(0, 8)) {
            if (!seen.has(item.product.id)) {
                seen.add(item.product.id);
                pool.push(item.product);
            }
        }
    }

    return pool;
}

// 文字列シードから決定論的ハッシュ値を算出（SSG初期表示でページごとに異なる3商品を出すため）
function hashString(str: string): number {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
}

// 候補プールから「book 1 + figure 1 + goods 1」の黄金バランスで決定論的に3商品を初期選出
export function pickInitialBalancedThree(pool: AffiliateProduct[], seedStr: string): AffiliateProduct[] {
    const hash = hashString(seedStr);
    const result: AffiliateProduct[] = [];
    const usedIds = new Set<string>();

    const types: Array<'book' | 'figure' | 'goods'> = ['book', 'figure', 'goods'];
    types.forEach((type, idx) => {
        const candidates = pool.filter((p) => p.type === type && !usedIds.has(p.id));
        if (candidates.length > 0) {
            // 上位候補からシード分散で選出
            const chosen = candidates[(hash + idx * 7) % candidates.length];
            result.push(chosen);
            usedIds.add(chosen.id);
        }
    });

    for (const p of pool) {
        if (result.length >= 3) break;
        if (!usedIds.has(p.id)) {
            result.push(p);
            usedIds.add(p.id);
        }
    }

    return result;
}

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
        PRODUCT_CATALOG.fossilSpinoTooth,
        PRODUCT_CATALOG.plannosaurusSpino1915,
        PRODUCT_CATALOG.plannosaurusRebirthSpino
    ],
    "stegosaurus": [
        PRODUCT_CATALOG.aniaStegosaurus,
        PRODUCT_CATALOG.schleichDino
    ],
    "ankylosaurus": [
        PRODUCT_CATALOG.aniaAnkylosaurus,
        PRODUCT_CATALOG.schleichDino
    ],
    "mosasaurus": [
        PRODUCT_CATALOG.mattelMosasaurus,
        PRODUCT_CATALOG.legoMosasaurus,
        PRODUCT_CATALOG.plannosaurusMosasaurus
    ],
    "velociraptor": [
        PRODUCT_CATALOG.aniaVelociraptor,
        PRODUCT_CATALOG.aniaJp30thSet,
        PRODUCT_CATALOG.mattelHammond
    ],
    "brachiosaurus": [
        PRODUCT_CATALOG.aniaBrachiosaurus,
        PRODUCT_CATALOG.favoriteBrachiosaurus,
        PRODUCT_CATALOG.schleichDino
    ],
    "iguanodon": [
        PRODUCT_CATALOG.favoriteIguanodon
    ],
    "aquilops": [
        PRODUCT_CATALOG.aniaJwMosasaurusDx,
        PRODUCT_CATALOG.mattelLabTrex
    ],
    "titanosaurus": [
        PRODUCT_CATALOG.plannosaurusRebirthTitano,
        PRODUCT_CATALOG.favoriteBrachiosaurus,
        PRODUCT_CATALOG.bookNeo
    ],
    "quetzalcoatlus": [
        PRODUCT_CATALOG.plannosaurusRebirthQuetzal,
        PRODUCT_CATALOG.bookMove,
        PRODUCT_CATALOG.bookNeo
    ],

    // === 主力機能・ピラー・マップページ専用マッピング ===
    "page-size-comparison": [
        PRODUCT_CATALOG.bookRealSize,
        PRODUCT_CATALOG.aniaFukuiSkeleton,
        PRODUCT_CATALOG.legoDinoFossils
    ],
    "page-quiz": [
        PRODUCT_CATALOG.bookSurvivalDino,
        PRODUCT_CATALOG.bookBattleKing,
        PRODUCT_CATALOG.bookNeo
    ],
    "page-japan-dinosaurs": [
        PRODUCT_CATALOG.aniaFukuiSkeleton,
        PRODUCT_CATALOG.laqDinosaurWorld,
        PRODUCT_CATALOG.bookWonda
    ],
    "page-japan-map": [
        PRODUCT_CATALOG.aniaFukuiSkeleton,
        PRODUCT_CATALOG.fossilDigKit,
        PRODUCT_CATALOG.bookWonda
    ],
    "page-world-map": [
        PRODUCT_CATALOG.bookGet,
        PRODUCT_CATALOG.bookMapDino,
        PRODUCT_CATALOG.fossilDigKit
    ],
    "page-carnivores": [
        PRODUCT_CATALOG.aniaStrongestTrex,
        PRODUCT_CATALOG.mattelHammond,
        PRODUCT_CATALOG.bookBattleKing
    ],
    "page-herbivores": [
        PRODUCT_CATALOG.plannosaurusTriceratops,
        PRODUCT_CATALOG.favoriteBrachiosaurus,
        PRODUCT_CATALOG.schleichDino
    ],
    "page-marine-reptiles": [
        PRODUCT_CATALOG.fossilMosaTooth,
        PRODUCT_CATALOG.plannosaurusMosasaurus,
        PRODUCT_CATALOG.legoMosasaurus
    ],
    "page-period-triassic": [
        PRODUCT_CATALOG.fossilCollectionSet,
        PRODUCT_CATALOG.bookGet,
        PRODUCT_CATALOG.bookSurvivalDino
    ],
    "page-period-jurassic": [
        PRODUCT_CATALOG.aniaBrachiosaurus,
        PRODUCT_CATALOG.aniaStegosaurus,
        PRODUCT_CATALOG.schleichDino
    ],
    "page-period-cretaceous": [
        PRODUCT_CATALOG.aniaStrongestTrex,
        PRODUCT_CATALOG.plannosaurusTrex,
        PRODUCT_CATALOG.laqDinosaurWorld
    ],

    // === GSCお宝記事・高需要トピック特集 ===
    "dinosaur-gift-guide-kids": [
        PRODUCT_CATALOG.laqDinosaurWorld,
        PRODUCT_CATALOG.aniaStrongestTrex,
        PRODUCT_CATALOG.legoDinoFossils
    ],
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
        PRODUCT_CATALOG.aniaStrongestTrex,
        PRODUCT_CATALOG.laqDinosaurWorld
    ],
    "strongest-dinosaur-debate": [
        PRODUCT_CATALOG.bookBattleKing,
        PRODUCT_CATALOG.mattelHammond,
        PRODUCT_CATALOG.aniaStrongestTrex
    ],
    "popular-dinosaur-ranking-kids": [
        PRODUCT_CATALOG.laqDinosaurWorld,
        PRODUCT_CATALOG.aniaStrongestTrex,
        PRODUCT_CATALOG.bookNeo
    ],
    "jurassic-world-rebirth-science": [
        PRODUCT_CATALOG.plannosaurusRebirthTitano,
        PRODUCT_CATALOG.aniaJwMosasaurusDx,
        PRODUCT_CATALOG.mattelLabTrex
    ],
    "jurassic-world-dinosaurs-vs-reality": [
        PRODUCT_CATALOG.aniaJp30thSet,
        PRODUCT_CATALOG.plannosaurusRebirthSpino,
        PRODUCT_CATALOG.legoDinoFossils
    ],
    "trex-feathers": [
        PRODUCT_CATALOG.bookLiveTrex,
        PRODUCT_CATALOG.plannosaurusTrex1915,
        PRODUCT_CATALOG.plannosaurusTrex
    ],
    "dinosaur-reconstruction-history-1915-2026": [
        PRODUCT_CATALOG.plannosaurusTrex1915,
        PRODUCT_CATALOG.plannosaurusSpino1915,
        PRODUCT_CATALOG.plannosaurusTrex
    ],
    "dinosaurs-evolved-into-birds": [
        PRODUCT_CATALOG.bookNeo,
        PRODUCT_CATALOG.bookMove,
        PRODUCT_CATALOG.plannosaurusTrex1915
    ],
    "dinosaur-intelligence-eq-ranking": [
        PRODUCT_CATALOG.bookNeo,
        PRODUCT_CATALOG.bookMove,
        PRODUCT_CATALOG.legoDinoFossils
    ],
    "spinosaurus-ecology": [
        PRODUCT_CATALOG.plannosaurusSpino1915,
        PRODUCT_CATALOG.plannosaurusRebirthSpino,
        PRODUCT_CATALOG.bookSpinoStory
    ],
    "fossil-reconstruction-science": [
        PRODUCT_CATALOG.fossilDigKit,
        PRODUCT_CATALOG.aniaFukuiSkeleton,
        PRODUCT_CATALOG.plannosaurusTrex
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
        PRODUCT_CATALOG.plannosaurusRebirthQuetzal,
        PRODUCT_CATALOG.bookMove,
        PRODUCT_CATALOG.bookNeo
    ],
    "fukui-dinosaur-museum-guide": [
        PRODUCT_CATALOG.aniaFukuiSkeleton,
        PRODUCT_CATALOG.fossilDigKit,
        PRODUCT_CATALOG.bookNeo
    ],
    "japan-dinosaur-spots": [
        PRODUCT_CATALOG.aniaFukuiSkeleton,
        PRODUCT_CATALOG.fossilDigKit,
        PRODUCT_CATALOG.bookWonda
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
