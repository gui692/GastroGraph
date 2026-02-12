"use client";

import { useMemo, useCallback, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
  PanInfo,
} from "framer-motion";
import { useGameStore } from "@/lib/store";
import { FOODS } from "@/lib/foods";

const SWIPE_THRESHOLD = 80;

function ContextCard({
  emoji,
  name,
  isLove,
  leftLabel,
  rightLabel,
  onSwipe,
}: {
  emoji: string;
  name: string;
  isLove: boolean;
  leftLabel: string;
  rightLabel: string;
  onSwipe: (dir: "left" | "right") => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-20, 20]);
  const rightOpacity = useTransform(x, [0, 100], [0, 1]);
  const leftOpacity = useTransform(x, [-100, 0], [1, 0]);

  const handleDragEnd = useCallback(
    (_: unknown, info: PanInfo) => {
      if (info.offset.x > SWIPE_THRESHOLD) {
        animate(x, 500, { duration: 0.3 });
        setTimeout(() => onSwipe("right"), 200);
      } else if (info.offset.x < -SWIPE_THRESHOLD) {
        animate(x, -500, { duration: 0.3 });
        setTimeout(() => onSwipe("left"), 200);
      } else {
        animate(x, 0, { type: "spring", stiffness: 500, damping: 30 });
      }
    },
    [x, onSwipe]
  );

  return (
    <motion.div
      className="card-food w-64 h-80 flex flex-col items-center justify-center cursor-grab active:cursor-grabbing relative"
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
    >
      {/* Right label indicator */}
      <motion.div
        className={`absolute top-5 right-5 font-extrabold text-lg border-2 rounded-xl px-3 py-1 -rotate-12 ${
          isLove
            ? "text-party border-party"
            : "text-gray-400 border-gray-400"
        }`}
        style={{ opacity: rightOpacity }}
      >
        {rightLabel}
      </motion.div>
      {/* Left label indicator */}
      <motion.div
        className={`absolute top-5 left-5 font-extrabold text-lg border-2 rounded-xl px-3 py-1 rotate-12 ${
          isLove
            ? "text-solo border-solo"
            : "text-gray-400 border-gray-400"
        }`}
        style={{ opacity: leftOpacity }}
      >
        {leftLabel}
      </motion.div>

      <span className="text-7xl mb-3">{emoji}</span>
      <span className="text-lg font-bold text-gray-700">{name}</span>
      <span
        className={`mt-2 text-xs font-bold px-3 py-1 rounded-full ${
          isLove ? "bg-red-50 text-love-deep" : "bg-gray-100 text-hate"
        }`}
      >
        {isLove ? "LOVE" : "NOPE"}
      </span>
    </motion.div>
  );
}

export default function ContextScreen() {
  const {
    contextPendingLoved,
    contextPendingHated,
    lovedIds,
    setContext,
    initBattle,
  } = useGameStore();
  const [exiting, setExiting] = useState(false);

  const allPending = useMemo(
    () => [...contextPendingLoved, ...contextPendingHated],
    [contextPendingLoved, contextPendingHated]
  );

  const currentId = allPending[0];
  const food = FOODS.find((f) => f.id === currentId);
  const isLove = currentId ? lovedIds.includes(currentId) : false;

  const handleSwipe = useCallback(
    (dir: "left" | "right") => {
      if (exiting || !currentId) return;
      setExiting(true);

      if (isLove) {
        setContext(currentId, dir === "left" ? "solo" : "party");
      } else {
        setContext(currentId, dir === "left" ? "never" : "tolerate");
      }

      setTimeout(() => {
        setExiting(false);
        if (allPending.length <= 1) {
          setTimeout(() => initBattle(), 100);
        }
      }, 100);
    },
    [exiting, currentId, isLove, setContext, allPending.length, initBattle]
  );

  if (!food) {
    initBattle();
    return null;
  }

  const total =
    useGameStore.getState().lovedIds.length +
    useGameStore.getState().hatedIds.length;
  const done = total - allPending.length;

  const leftLabel = isLove ? "一人で" : "絶対無理";
  const rightLabel = isLove ? "みんなで" : "付き合い";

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
            animate={{ width: `${(done / total) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question */}
      <p className="text-base font-bold text-gray-600 mb-6 text-center">
        {isLove ? "これ、どう食べたい？" : "これ、どのくらい無理？"}
      </p>

      {/* Swipeable card */}
      <div className="relative w-64 h-80">
        <AnimatePresence mode="wait">
          {!exiting && (
            <ContextCard
              key={currentId}
              emoji={food.emoji}
              name={food.name}
              isLove={isLove}
              leftLabel={leftLabel}
              rightLabel={rightLabel}
              onSwipe={handleSwipe}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Hint */}
      <div className="mt-10 flex items-center gap-8 text-sm text-gray-400">
        <span>👈 {isLove ? "一人で食う" : "絶対無理"}</span>
        <span>{isLove ? "みんなで食う" : "付き合いなら"} 👉</span>
      </div>
    </motion.div>
  );
}
