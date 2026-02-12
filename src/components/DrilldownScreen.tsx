"use client";

import { motion } from "framer-motion";
import { useGameStore } from "@/lib/store";
import { NICHE_CATEGORIES } from "@/lib/foods";

export default function DrilldownScreen() {
  const { startDrilldown, setPhase, results } = useGameStore();

  // Filter out categories whose items are already all in results
  const availableCategories = NICHE_CATEGORIES.filter((cat) => {
    const existingIds = new Set(results.map((r) => r.id));
    return cat.items.some((item) => !existingIds.has(item.id));
  });

  const handleSelect = (categoryIndex: number) => {
    const category = availableCategories[categoryIndex];
    // Filter out items already in results
    const existingIds = new Set(results.map((r) => r.id));
    const newItems = category.items.filter((item) => !existingIds.has(item.id));
    startDrilldown(newItems);
  };

  return (
    <motion.div
      className="flex flex-col items-center min-h-dvh px-6 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h2
        className="text-xl font-extrabold mt-6 mb-2 text-center"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        もっと深掘りしよう！
      </motion.h2>
      <p className="text-sm text-gray-400 mb-6 text-center">
        気になるカテゴリを選んでね
      </p>

      <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
        {availableCategories.map((cat, i) => (
          <motion.button
            key={cat.name}
            className="card-food flex flex-col items-center justify-center py-5 px-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(i)}
          >
            <span className="text-4xl mb-2">{cat.emoji}</span>
            <span className="text-sm font-bold text-gray-700">
              {cat.name}
            </span>
            <span className="text-xs text-gray-400 mt-1">
              {cat.items.length}種類
            </span>
          </motion.button>
        ))}
      </div>

      <motion.button
        className="btn-purun mt-8 bg-white text-gray-500 border-2 border-gray-200"
        whileTap={{ scale: 0.95 }}
        onClick={() => setPhase("result")}
      >
        やっぱり戻る
      </motion.button>
    </motion.div>
  );
}
