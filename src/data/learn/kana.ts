export interface KanaItem {
  hira: string;
  kata: string;
  row: string;
  word: string;
  wordHira: string;
  dinoId?: string;
  emoji?: string;
  color: string;
}

export const KANA_ITEMS: KanaItem[] = [
  // あ行
  { hira: 'あ', kata: 'ア', row: 'あ行', word: 'アンキロサウルス', wordHira: 'あんきろさうるす', dinoId: 'ankylosaurus', color: '#ef4444' },
  { hira: 'い', kata: 'イ', row: 'あ行', word: 'イグアノドン', wordHira: 'いぐあのどん', dinoId: 'iguanodon', color: '#ef4444' },
  { hira: 'う', kata: 'ウ', row: 'あ行', word: 'ウエルホサウルス', wordHira: 'うえるほさうるす', dinoId: 'wuerhosaurus', color: '#ef4444' },
  { hira: 'え', kata: 'エ', row: 'あ行', word: 'エドモントサウルス', wordHira: 'えどもんとさうるす', dinoId: 'edmontosaurus', color: '#ef4444' },
  { hira: 'お', kata: 'オ', row: 'あ行', word: 'オヴィラプトル', wordHira: 'おゔぃらぷとる', dinoId: 'oviraptor', color: '#ef4444' },
  // か行
  { hira: 'か', kata: 'カ', row: 'か行', word: 'カルノタウルス', wordHira: 'かるのたうるす', dinoId: 'carnotaurus', color: '#f97316' },
  { hira: 'き', kata: 'キ', row: 'か行', word: 'キロステノテス', wordHira: 'きろすてのてす', dinoId: 'chirostenotes', color: '#f97316' },
  { hira: 'く', kata: 'ク', row: 'か行', word: 'クリオロフォサウルス', wordHira: 'くりおろふぉさうるす', dinoId: 'cryolophosaurus', color: '#f97316' },
  { hira: 'け', kata: 'ケ', row: 'か行', word: 'ケツァルコアトルス', wordHira: 'けつぁるこあとるす', dinoId: 'quetzalcoatlus', color: '#f97316' },
  { hira: 'こ', kata: 'コ', row: 'か行', word: 'コンプソグナトゥス', wordHira: 'こんぷそぐなとぅす', dinoId: 'compsognathus', color: '#f97316' },
  // さ行
  { hira: 'さ', kata: 'サ', row: 'さ行', word: 'ササヤマグノームス', wordHira: 'ささやまぐのーむす', dinoId: 'sasayamagnomus', color: '#eab308' },
  { hira: 'し', kata: 'シ', row: 'さ行', word: 'シティパティ', wordHira: 'してぃぱてぃ', dinoId: 'citipati', color: '#eab308' },
  { hira: 'す', kata: 'ス', row: 'さ行', word: 'ステゴサウルス', wordHira: 'すてごさうるす', dinoId: 'stegosaurus', color: '#eab308' },
  { hira: 'せ', kata: 'セ', row: 'さ行', word: 'セントロサウルス', wordHira: 'せんとろさうるす', dinoId: 'centrosaurus', color: '#eab308' },
  { hira: 'そ', kata: 'ソ', row: 'さ行', word: 'ソルデス', wordHira: 'そるです', dinoId: 'sordes', color: '#eab308' },
  // た行
  { hira: 'た', kata: 'タ', row: 'た行', word: 'タンバティタニス', wordHira: 'たんばてぃたにす', dinoId: 'tambatitan', color: '#22c55e' },
  { hira: 'ち', kata: 'チ', row: 'た行', word: 'チャオヤンサウルス', wordHira: 'ちゃおやんさうるす', dinoId: 'chaoyangsaurus', color: '#22c55e' },
  { hira: 'つ', kata: 'ツ', row: 'た行', word: 'つの（トリケラトプスのツノ）', wordHira: 'つの', dinoId: 'triceratops', color: '#22c55e' },
  { hira: 'て', kata: 'テ', row: 'た行', word: 'ティラノサウルス', wordHira: 'てぃらのさうるす', dinoId: 'tyrannosaurus', color: '#22c55e' },
  { hira: 'と', kata: 'ト', row: 'た行', word: 'トリケラトプス', wordHira: 'とりけらとぷす', dinoId: 'triceratops', color: '#22c55e' },
  // な行
  { hira: 'な', kata: 'ナ', row: 'な行', word: 'ナノティラヌス', wordHira: 'なのてぃらぬす', dinoId: 'nanotyrannus', color: '#14b8a6' },
  { hira: 'に', kata: 'ニ', row: 'な行', word: 'ニジェールサウルス', wordHira: 'にじぇーるさうるす', dinoId: 'nigersaurus', color: '#14b8a6' },
  { hira: 'ぬ', kata: 'ヌ', row: 'な行', word: 'ぬま（恐竜がすんだ水辺）', wordHira: 'ぬま', dinoId: 'spinosaurus', color: '#14b8a6' },
  { hira: 'ね', kata: 'ネ', row: 'な行', word: 'ネメグトサウルス', wordHira: 'ねめぐとさうるす', dinoId: 'nemegtosaurus', color: '#14b8a6' },
  { hira: 'の', kata: 'ノ', row: 'な行', word: 'ノアサウルス', wordHira: 'のあさうるす', dinoId: 'noasaurus', color: '#14b8a6' },
  // は行
  { hira: 'は', kata: 'ハ', row: 'は行', word: 'ハドロサウルス', wordHira: 'はどろさうるす', dinoId: 'hadrosaurus', color: '#0ea5e9' },
  { hira: 'ひ', kata: 'ヒ', row: 'は行', word: 'ヒラエオサウルス', wordHira: 'ひらえおさうるす', dinoId: 'hylaeosaurus', color: '#0ea5e9' },
  { hira: 'ふ', kata: 'フ', row: 'は行', word: 'フクイラプトル', wordHira: 'ふくいらぷとる', dinoId: 'fukuiraptor', color: '#0ea5e9' },
  { hira: 'へ', kata: 'ヘ', row: 'は行', word: 'ヘレラサウルス', wordHira: 'へれらさうるす', dinoId: 'herrerasaurus', color: '#0ea5e9' },
  { hira: 'ほ', kata: 'ホ', row: 'は行', word: 'ホマロケファレ', wordHira: 'ほまろけふぁれ', dinoId: 'homalocephale', color: '#0ea5e9' },
  // ま行
  { hira: 'ま', kata: 'マ', row: 'ま行', word: 'マイアサウラ', wordHira: 'まいあさうら', dinoId: 'maiasaura', color: '#3b82f6' },
  { hira: 'み', kata: 'ミ', row: 'ま行', word: 'ミクロラプトル', wordHira: 'みくろらぷとる', dinoId: 'microraptor', color: '#3b82f6' },
  { hira: 'む', kata: 'ム', row: 'ま行', word: 'ムッタブラサウルス', wordHira: 'むったぶらさうるす', dinoId: 'muttaburrasaurus', color: '#3b82f6' },
  { hira: 'め', kata: 'メ', row: 'ま行', word: 'メデューサケラトプス', wordHira: 'めでゅーさけらとぷす', dinoId: 'medusaceratops', color: '#3b82f6' },
  { hira: 'も', kata: 'モ', row: 'ま行', word: 'モササウルス', wordHira: 'もささうるす', dinoId: 'mosasaurus', color: '#3b82f6' },
  // や行
  { hira: 'や', kata: 'ヤ', row: 'や行', word: 'ヤマトサウルス', wordHira: 'やまとさうるす', dinoId: 'yamatosaurus', color: '#6366f1' },
  { hira: 'ゆ', kata: 'ユ', row: 'や行', word: 'ユティラヌス', wordHira: 'ゆてぃらぬす', dinoId: 'yutyrannus', color: '#6366f1' },
  { hira: 'よ', kata: 'ヨ', row: 'や行', word: 'よくりゅう（プテラノドン）', wordHira: 'よくりゅう', dinoId: 'pteranodon', color: '#6366f1' },
  // ら行
  { hira: 'ら', kata: 'ラ', row: 'ら行', word: 'ランベオサウルス', wordHira: 'らんべおさうるす', dinoId: 'lambeosaurus', color: '#8b5cf6' },
  { hira: 'り', kata: 'リ', row: 'ら行', word: 'リードシクティス', wordHira: 'りーどしくてぃす', dinoId: 'leedsichthys', color: '#8b5cf6' },
  { hira: 'る', kata: 'ル', row: 'ら行', word: 'ルーフェンゴサウルス', wordHira: 'るーふぇんごさうるす', dinoId: 'lufengosaurus', color: '#8b5cf6' },
  { hira: 'れ', kata: 'レ', row: 'ら行', word: 'レガリケラトプス', wordHira: 'れがりけらとぷす', dinoId: 'regaliceratops', color: '#8b5cf6' },
  { hira: 'ろ', kata: 'ロ', row: 'ら行', word: 'ロキケラトプス', wordHira: 'ろきけらとぷす', dinoId: 'lokiceratops', color: '#8b5cf6' },
  // わ行
  { hira: 'わ', kata: 'ワ', row: 'わ行', word: 'ワカヤマソウリュウ', wordHira: 'わかやまそうりゅう', dinoId: 'wakayama-soryu', color: '#ec4899' },
  { hira: 'を', kata: 'ヲ', row: 'わ行', word: 'かせきを ほる', wordHira: 'かせきを ほる', dinoId: 'allosaurus', color: '#ec4899' },
  { hira: 'ん', kata: 'ン', row: 'わ行', word: 'イグアノドン（さいごの「ん」）', wordHira: 'いぐあのどん', dinoId: 'iguanodon', color: '#ec4899' },
];
