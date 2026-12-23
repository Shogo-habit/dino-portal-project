export interface NumberCardItem {
  num: number;
  ja: string;
  en: string;
  enKana: string;
}

export const NUMBERS_1_TO_20: NumberCardItem[] = [
  { num: 1, ja: 'いち', en: 'One', enKana: 'ワン' },
  { num: 2, ja: 'に', en: 'Two', enKana: 'ツー' },
  { num: 3, ja: 'さん', en: 'Three', enKana: 'スリー' },
  { num: 4, ja: 'よん（し）', en: 'Four', enKana: 'フォー' },
  { num: 5, ja: 'ご', en: 'Five', enKana: 'ファイブ' },
  { num: 6, ja: 'ろく', en: 'Six', enKana: 'シックス' },
  { num: 7, ja: 'なな（しち）', en: 'Seven', enKana: 'セブン' },
  { num: 8, ja: 'はち', en: 'Eight', enKana: 'エイト' },
  { num: 9, ja: 'きゅう（く）', en: 'Nine', enKana: 'ナイン' },
  { num: 10, ja: 'じゅう', en: 'Ten', enKana: 'テン' },
  { num: 11, ja: 'じゅういち', en: 'Eleven', enKana: 'イレブン' },
  { num: 12, ja: 'じゅうに', en: 'Twelve', enKana: 'トゥエルブ' },
  { num: 13, ja: 'じゅうさん', en: 'Thirteen', enKana: 'サーティーン' },
  { num: 14, ja: 'じゅうよん', en: 'Fourteen', enKana: 'フォーティーン' },
  { num: 15, ja: 'じゅうご', en: 'Fifteen', enKana: 'フィフティーン' },
  { num: 16, ja: 'じゅうろく', en: 'Sixteen', enKana: 'シックスティーン' },
  { num: 17, ja: 'じゅうなな', en: 'Seventeen', enKana: 'セブンティーン' },
  { num: 18, ja: 'じゅうはち', en: 'Eighteen', enKana: 'エイティーン' },
  { num: 19, ja: 'じゅうきゅう', en: 'Nineteen', enKana: 'ナインティーン' },
  { num: 20, ja: 'にじゅう', en: 'Twenty', enKana: 'トゥエンティ' },
];

export const NUMBERS_TENS: NumberCardItem[] = [
  { num: 10, ja: 'じゅう', en: 'Ten', enKana: 'テン' },
  { num: 20, ja: 'にじゅう', en: 'Twenty', enKana: 'トゥエンティ' },
  { num: 30, ja: 'さんじゅう', en: 'Thirty', enKana: 'サーティ' },
  { num: 40, ja: 'よんじゅう', en: 'Forty', enKana: 'フォーティ' },
  { num: 50, ja: 'ごじゅう', en: 'Fifty', enKana: 'フィフティ' },
  { num: 60, ja: 'ろくじゅう', en: 'Sixty', enKana: 'シックスティ' },
  { num: 70, ja: 'ななじゅう', en: 'Seventy', enKana: 'セブンティ' },
  { num: 80, ja: 'はちじゅう', en: 'Eighty', enKana: 'エイティ' },
  { num: 90, ja: 'きゅうじゅう', en: 'Ninety', enKana: 'ナインティ' },
  { num: 100, ja: 'ひゃく', en: 'One hundred', enKana: 'ワンハンドレッド' },
];
