"use client";

import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/lib/store";
import { FOODS } from "@/lib/foods";

export default function ContextScreen() {
  const {
    contextPendingLoved,
    contextPendingHated,
    lovedIds,
    setContext,
    setPhase,
    initBattle,
  } = useGameStore();

  const allPending = useMemo(
    () => [...contextPendingLoved, ...contextPendingHated],
    [contextPendingLoved, contextPendingHated]
  );

  const currentId = allPending[0];
  const food = FOODS.find((f) => f.id === currentId);
  const isLove = currentId ? lovedIds.includes(currentId) : false;

  const handleChoice = (choice: "left" | "right") => {
    if (!currentId) return;

    if (isLove) {
      setContext(currentId, choice === "left" ? "solo" : "party");
    } else {
      setContext(currentId, choice === "left" ? "never" : "tolerate");
    }

    // Check if done
    if (allPending.length <= 1) {
      // Proceed to battle
      setTimeout(() => {
        initBattle();
      }, 300);
    }
  };

  if (!food) {
    initBattle();
    return null;
  }

  const total =
    useGameStore.getState().lovedIds.length +
    useGameStore.getState().hatedIds.length;
  const done = total - allPending.length;

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Header */}
      <div className="absolute top-8 w-full px-6 text-center">
        <span className="text-sm font-bold text-gray-400">
          もうちょっと教えて！（{done + 1} / {total}）
        </span>
      </div>

      {/* Progress bar */}
      <div className="absolute top-14 w-full px-6">
        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-solo rounded-full"
            animate={{
              width: `${(done / total) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentId}
          className="flex flex-col items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          {/* Food card */}
          <div className="card-food w-56 h-56 flex flex-col items-center justify-center mb-8">
            <span className="text-7xl mb-3">{food.emoji}</span>
            <span className="text-lg font-bold text-gray-700">
              {food.name}
            </span>
            <span
              className={`mt-2 text-xs font-bold px-3 py-1 rounded-full ${
                isLove
                  ? "bg-red-50 text-love-deep"
                  : "bg-gray-100 text-hate"
              }`}
            >
              {isLove ? "LOVE" : "NOPE"}
            </span>
          </div>

          {/* Question */}
          <p className="text-base font-bold text-gray-600 mb-6 text-center">
            {isLove
              ? "これ、どう食べたい？"
              : "これ、どのくらい無理？"}
          </p>

          {/* Choices */}
          <div className="flex gap-4 w-full max-w-xs">
            <motion.button
              className={`btn-purun flex-1 text-sm ${
                isLove
                  ? "bg-mint-light text-solo border-2 border-solo"
                  : "bg-gray-100 text-gray-500 border-2 border-gray-300"
              }`}
              whileTap={{ scale: 0.93 }}
              onClick={() => handleChoice("left")}
            >
              {isLove ? "一人で食う" : "絶対無理"}
            </motion.button>
            <motion.button
              className={`btn-purun flex-1 text-sm ${
                isLove
                  ? "bg-orange-light text-party border-2 border-party"
                  : "bg-gray-100 text-gray-500 border-2 border-gray-300"
              }`}
              whileTap={{ scale: 0.93 }}
              onClick={() => handleChoice("right")}
            >
              {isLove ? "みんなで食う" : "付き合いなら"}
            </motion.button>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
