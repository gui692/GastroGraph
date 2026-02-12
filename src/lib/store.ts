"use client";

import { create } from "zustand";
import { FoodItem, FoodResult, Phase } from "./types";
import { FOODS } from "./foods";

interface GameState {
  nickname: string;
  phase: Phase;
  currentCardIndex: number;
  // Active food list (FOODS for main, niche items for drilldown)
  activeFoodList: FoodItem[];
  isDrilldown: boolean;
  // Phase 1 results
  lovedIds: number[];
  hatedIds: number[];
  // Phase 2: context pending items
  contextPendingLoved: number[];
  contextPendingHated: number[];
  // All results
  results: FoodResult[];
  // Battle
  battlePairs: [number, number][];
  currentBattleIndex: number;
  battleRounds: number;
  // Track drilldown IDs for scoped battle
  drilldownNewIds: number[];

  // Actions
  setNickname: (name: string) => void;
  setPhase: (phase: Phase) => void;
  swipeLove: (id: number) => void;
  swipeHate: (id: number) => void;
  setContext: (id: number, context: FoodResult["context"]) => void;
  nextCard: () => void;
  initBattle: () => void;
  battleWin: (winnerId: number, loserId: number) => void;
  nextBattle: () => void;
  startDrilldown: (items: FoodItem[]) => void;
  reset: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  nickname: "",
  phase: "top",
  currentCardIndex: 0,
  activeFoodList: FOODS,
  isDrilldown: false,
  lovedIds: [],
  hatedIds: [],
  contextPendingLoved: [],
  contextPendingHated: [],
  results: [],
  battlePairs: [],
  currentBattleIndex: 0,
  battleRounds: 0,
  drilldownNewIds: [],

  setNickname: (name) => set({ nickname: name }),

  setPhase: (phase) => set({ phase }),

  swipeLove: (id) =>
    set((s) => ({
      lovedIds: [...s.lovedIds, id],
      contextPendingLoved: [...s.contextPendingLoved, id],
    })),

  swipeHate: (id) =>
    set((s) => ({
      hatedIds: [...s.hatedIds, id],
      contextPendingHated: [...s.contextPendingHated, id],
    })),

  setContext: (id, context) => {
    const { activeFoodList, isDrilldown } = get();
    const food = activeFoodList.find((f) => f.id === id);
    if (!food) return;

    let x = 0;
    let y = 0;
    const isLove = get().lovedIds.includes(id);

    if (isLove) {
      y = 50;
      x = context === "solo" ? -50 : 50;
    } else {
      y = -50;
      x = context === "never" ? -50 : 50;
    }

    const result: FoodResult = {
      id: food.id,
      name: food.name,
      emoji: food.emoji,
      x,
      y,
      preference: isLove ? "love" : "hate",
      context,
      rating: isLove ? 50 : 0,
      isNiche: isDrilldown,
    };

    set((s) => ({
      results: [...s.results.filter((r) => r.id !== id), result],
      contextPendingLoved: s.contextPendingLoved.filter((i) => i !== id),
      contextPendingHated: s.contextPendingHated.filter((i) => i !== id),
    }));
  },

  nextCard: () =>
    set((s) => ({ currentCardIndex: s.currentCardIndex + 1 })),

  initBattle: () => {
    const { results, isDrilldown, drilldownNewIds } = get();

    // In drilldown, only battle the newly added loved items
    const loved = isDrilldown
      ? results.filter(
          (r) => r.preference === "love" && drilldownNewIds.includes(r.id)
        )
      : results.filter((r) => r.preference === "love");

    if (loved.length < 2) {
      set({ phase: "result", battlePairs: [], currentBattleIndex: 0 });
      return;
    }

    const allPairs: [number, number][] = [];
    for (let i = 0; i < loved.length; i++) {
      for (let j = i + 1; j < loved.length; j++) {
        allPairs.push([loved[i].id, loved[j].id]);
      }
    }

    // Shuffle
    for (let i = allPairs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allPairs[i], allPairs[j]] = [allPairs[j], allPairs[i]];
    }

    const maxRounds = Math.min(10, allPairs.length);
    const pairs = allPairs.slice(0, maxRounds);

    set({
      battlePairs: pairs,
      currentBattleIndex: 0,
      battleRounds: pairs.length,
      phase: "battle",
    });
  },

  battleWin: (winnerId, loserId) => {
    set((s) => {
      const results = [...s.results];
      const winner = results.find((r) => r.id === winnerId);
      const loser = results.find((r) => r.id === loserId);

      if (winner && loser) {
        const gain = Math.floor(10 + Math.random() * 11);
        const loss = Math.floor(10 + Math.random() * 6);

        winner.rating = Math.min(100, winner.rating + gain);
        loser.rating = Math.max(10, loser.rating - loss);

        winner.y = Math.min(100, 20 + (winner.rating / 100) * 80);
        loser.y = Math.max(10, 20 + (loser.rating / 100) * 80);
      }

      return { results };
    });
  },

  nextBattle: () =>
    set((s) => {
      const next = s.currentBattleIndex + 1;
      if (next >= s.battlePairs.length) {
        return { currentBattleIndex: next, phase: "result" };
      }
      return { currentBattleIndex: next };
    }),

  startDrilldown: (items) =>
    set({
      activeFoodList: items,
      isDrilldown: true,
      currentCardIndex: 0,
      contextPendingLoved: [],
      contextPendingHated: [],
      battlePairs: [],
      currentBattleIndex: 0,
      battleRounds: 0,
      drilldownNewIds: items.map((i) => i.id),
      phase: "swipe",
    }),

  reset: () =>
    set({
      nickname: "",
      phase: "top",
      currentCardIndex: 0,
      activeFoodList: FOODS,
      isDrilldown: false,
      lovedIds: [],
      hatedIds: [],
      contextPendingLoved: [],
      contextPendingHated: [],
      results: [],
      battlePairs: [],
      currentBattleIndex: 0,
      battleRounds: 0,
      drilldownNewIds: [],
    }),
}));
