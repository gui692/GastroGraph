export interface FoodItem {
  id: number;
  name: string;
  emoji: string;
  isMacro: boolean;
  children?: number[];
}

export interface FoodResult {
  id: number;
  name: string;
  emoji: string;
  x: number; // -100 (Solo) to +100 (Party)
  y: number; // -100 (Hate) to +100 (Love)
  preference: "love" | "hate";
  context: "solo" | "party" | "never" | "tolerate";
  rating: number; // Elo rating for battle
  isNiche?: boolean;
}

export type Phase =
  | "top"
  | "swipe"
  | "context"
  | "battle"
  | "result"
  | "drilldown";
