import { FoodItem } from "./types";

export const FOODS: FoodItem[] = [
  { id: 1, name: "ラーメン", emoji: "🍜", isMacro: true },
  { id: 2, name: "寿司", emoji: "🍣", isMacro: true },
  { id: 3, name: "カレー", emoji: "🍛", isMacro: true },
  { id: 4, name: "焼肉", emoji: "🥩", isMacro: true },
  { id: 5, name: "パスタ", emoji: "🍝", isMacro: true },
  { id: 6, name: "ピザ", emoji: "🍕", isMacro: true },
  { id: 7, name: "ハンバーガー", emoji: "🍔", isMacro: true },
  { id: 8, name: "餃子", emoji: "🥟", isMacro: true },
  { id: 9, name: "唐揚げ", emoji: "🍗", isMacro: true },
  { id: 10, name: "たこ焼き", emoji: "🐙", isMacro: true },
  { id: 11, name: "お好み焼き", emoji: "🥞", isMacro: true },
  { id: 12, name: "うどん", emoji: "🍲", isMacro: true },
  { id: 13, name: "天ぷら", emoji: "🍤", isMacro: true },
  { id: 14, name: "チャーハン", emoji: "🍚", isMacro: true },
  { id: 15, name: "サラダ", emoji: "🥗", isMacro: true },
  { id: 16, name: "ケーキ", emoji: "🍰", isMacro: true },
  { id: 17, name: "アイス", emoji: "🍦", isMacro: true },
  { id: 18, name: "タピオカ", emoji: "🧋", isMacro: true },
  { id: 19, name: "焼き鳥", emoji: "🍢", isMacro: true },
  { id: 20, name: "鍋", emoji: "🫕", isMacro: true },
];

export interface NicheCategory {
  name: string;
  emoji: string;
  items: FoodItem[];
}

export const NICHE_CATEGORIES: NicheCategory[] = [
  {
    name: "ラーメン",
    emoji: "🍜",
    items: [
      { id: 1001, name: "家系", emoji: "🍜", isMacro: false },
      { id: 1002, name: "二郎系", emoji: "🍜", isMacro: false },
      { id: 1003, name: "淡麗系", emoji: "🍜", isMacro: false },
      { id: 1004, name: "味噌ラーメン", emoji: "🍜", isMacro: false },
      { id: 1005, name: "とんこつ", emoji: "🍜", isMacro: false },
      { id: 1006, name: "つけ麺", emoji: "🍜", isMacro: false },
    ],
  },
  {
    name: "寿司ネタ",
    emoji: "🍣",
    items: [
      { id: 1101, name: "サーモン", emoji: "🍣", isMacro: false },
      { id: 1102, name: "マグロ", emoji: "🍣", isMacro: false },
      { id: 1103, name: "いくら", emoji: "🍣", isMacro: false },
      { id: 1104, name: "エビ", emoji: "🍣", isMacro: false },
      { id: 1105, name: "ウニ", emoji: "🍣", isMacro: false },
      { id: 1106, name: "タコ", emoji: "🍣", isMacro: false },
      { id: 1107, name: "玉子", emoji: "🍣", isMacro: false },
      { id: 1108, name: "ネギトロ", emoji: "🍣", isMacro: false },
    ],
  },
  {
    name: "きのこ",
    emoji: "🍄",
    items: [
      { id: 1201, name: "しいたけ", emoji: "🍄", isMacro: false },
      { id: 1202, name: "エリンギ", emoji: "🍄", isMacro: false },
      { id: 1203, name: "舞茸", emoji: "🍄", isMacro: false },
      { id: 1204, name: "しめじ", emoji: "🍄", isMacro: false },
      { id: 1205, name: "えのき", emoji: "🍄", isMacro: false },
      { id: 1206, name: "なめこ", emoji: "🍄", isMacro: false },
      { id: 1207, name: "マッシュルーム", emoji: "🍄", isMacro: false },
    ],
  },
  {
    name: "肉の部位",
    emoji: "🥩",
    items: [
      { id: 1301, name: "カルビ", emoji: "🥩", isMacro: false },
      { id: 1302, name: "ハラミ", emoji: "🥩", isMacro: false },
      { id: 1303, name: "タン", emoji: "🥩", isMacro: false },
      { id: 1304, name: "ホルモン", emoji: "🥩", isMacro: false },
      { id: 1305, name: "ロース", emoji: "🥩", isMacro: false },
      { id: 1306, name: "ヒレ", emoji: "🥩", isMacro: false },
    ],
  },
  {
    name: "パスタ",
    emoji: "🍝",
    items: [
      { id: 1401, name: "ペペロンチーノ", emoji: "🍝", isMacro: false },
      { id: 1402, name: "カルボナーラ", emoji: "🍝", isMacro: false },
      { id: 1403, name: "ボロネーゼ", emoji: "🍝", isMacro: false },
      { id: 1404, name: "ナポリタン", emoji: "🍝", isMacro: false },
      { id: 1405, name: "たらこパスタ", emoji: "🍝", isMacro: false },
      { id: 1406, name: "ジェノベーゼ", emoji: "🍝", isMacro: false },
    ],
  },
  {
    name: "スイーツ",
    emoji: "🍰",
    items: [
      { id: 1501, name: "ショートケーキ", emoji: "🍰", isMacro: false },
      { id: 1502, name: "チーズケーキ", emoji: "🍰", isMacro: false },
      { id: 1503, name: "モンブラン", emoji: "🍰", isMacro: false },
      { id: 1504, name: "ティラミス", emoji: "🍰", isMacro: false },
      { id: 1505, name: "プリン", emoji: "🍮", isMacro: false },
      { id: 1506, name: "クレープ", emoji: "🍰", isMacro: false },
      { id: 1507, name: "パンケーキ", emoji: "🥞", isMacro: false },
    ],
  },
  {
    name: "野菜",
    emoji: "🥬",
    items: [
      { id: 1601, name: "トマト", emoji: "🍅", isMacro: false },
      { id: 1602, name: "きゅうり", emoji: "🥒", isMacro: false },
      { id: 1603, name: "ピーマン", emoji: "🫑", isMacro: false },
      { id: 1604, name: "なす", emoji: "🍆", isMacro: false },
      { id: 1605, name: "ブロッコリー", emoji: "🥦", isMacro: false },
      { id: 1606, name: "アボカド", emoji: "🥑", isMacro: false },
      { id: 1607, name: "パクチー", emoji: "🌿", isMacro: false },
    ],
  },
  {
    name: "ドリンク",
    emoji: "🥤",
    items: [
      { id: 1701, name: "コーラ", emoji: "🥤", isMacro: false },
      { id: 1702, name: "コーヒー", emoji: "☕", isMacro: false },
      { id: 1703, name: "抹茶ラテ", emoji: "🍵", isMacro: false },
      { id: 1704, name: "レモンサワー", emoji: "🍋", isMacro: false },
      { id: 1705, name: "ビール", emoji: "🍺", isMacro: false },
      { id: 1706, name: "スムージー", emoji: "🥤", isMacro: false },
    ],
  },
];
