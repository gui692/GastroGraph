"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useGameStore } from "@/lib/store";

export default function BattleScreen() {
  const {
    results,
    battlePairs,
    currentBattleIndex,
    battleRounds,
    battleWin,
    nextBattle,
  } = useGameStore();

  if (currentBattleIndex >= battlePairs.length) {
    return null;
  }

  const [idA, idB] = battlePairs[currentBattleIndex];
  const foodA = results.find((r) => r.id === idA);
  const foodB = results.find((r) => r.id === idB);

  if (!foodA || !foodB) return null;

  const handlePick = (winnerId: number, loserId: number) => {
    battleWin(winnerId, loserId);
    setTimeout(() => {
      nextBattle();
    }, 200);
  };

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
          格付けバトル！（{currentBattleIndex + 1} / {battleRounds}）
        </span>
      </div>

      {/* Progress bar */}
      <div className="absolute top-14 w-full px-6">
        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-party rounded-full"
            animate={{
              width: `${(currentBattleIndex / battleRounds) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <p className="text-base font-bold text-gray-600 mb-2 text-center leading-relaxed">
        一生どちらかしか
        <br />
        食べられないなら？
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${idA}-${idB}`}
          className="flex items-center gap-4 mt-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
          {/* Food A */}
          <motion.button
            className="card-food w-36 h-48 flex flex-col items-center justify-center"
            whileTap={{ scale: 0.93 }}
            onClick={() => handlePick(idA, idB)}
          >
            <span className="text-6xl mb-3">{foodA.emoji}</span>
            <span className="text-sm font-bold text-gray-700">
              {foodA.name}
            </span>
          </motion.button>

          {/* VS */}
          <motion.div
            className="flex flex-col items-center"
            animate={{ rotate: [0, -5, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <span className="text-2xl font-extrabold text-party">VS</span>
          </motion.div>

          {/* Food B */}
          <motion.button
            className="card-food w-36 h-48 flex flex-col items-center justify-center"
            whileTap={{ scale: 0.93 }}
            onClick={() => handlePick(idB, idA)}
          >
            <span className="text-6xl mb-3">{foodB.emoji}</span>
            <span className="text-sm font-bold text-gray-700">
              {foodB.name}
            </span>
          </motion.button>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
