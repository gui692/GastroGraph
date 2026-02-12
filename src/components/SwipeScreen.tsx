"use client";

import { useState, useCallback } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  PanInfo,
} from "framer-motion";
import { useGameStore } from "@/lib/store";

const SWIPE_THRESHOLD = 80;

function SwipeCard({
  name,
  emoji,
  onSwipe,
}: {
  name: string;
  emoji: string;
  onSwipe: (dir: "left" | "right") => void;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const loveOpacity = useTransform(x, [0, 100], [0, 1]);
  const hateOpacity = useTransform(x, [-100, 0], [1, 0]);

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
      className="card-food absolute w-72 h-96 flex flex-col items-center justify-center cursor-grab active:cursor-grabbing"
      style={{ x, rotate }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
    >
      {/* Love indicator */}
      <motion.div
        className="absolute top-6 right-6 text-love-deep font-extrabold text-2xl border-3 border-love-deep rounded-xl px-3 py-1 -rotate-12"
        style={{ opacity: loveOpacity }}
      >
        LOVE
      </motion.div>
      {/* Hate indicator */}
      <motion.div
        className="absolute top-6 left-6 text-hate font-extrabold text-2xl border-3 border-hate rounded-xl px-3 py-1 rotate-12"
        style={{ opacity: hateOpacity }}
      >
        NOPE
      </motion.div>

      <span className="text-8xl mb-6">{emoji}</span>
      <span className="text-xl font-bold text-gray-700">{name}</span>
    </motion.div>
  );
}

export default function SwipeScreen() {
  const {
    currentCardIndex,
    activeFoodList,
    isDrilldown,
    swipeLove,
    swipeHate,
    nextCard,
    setPhase,
  } = useGameStore();
  const [exiting, setExiting] = useState(false);

  const food = activeFoodList[currentCardIndex];
  const remaining = activeFoodList.length - currentCardIndex;

  const handleSwipe = useCallback(
    (dir: "left" | "right") => {
      if (exiting) return;
      setExiting(true);

      if (dir === "right") {
        swipeLove(food.id);
      } else {
        swipeHate(food.id);
      }

      setTimeout(() => {
        nextCard();
        setExiting(false);

        if (currentCardIndex + 1 >= activeFoodList.length) {
          setPhase("context");
        }
      }, 100);
    },
    [exiting, food, swipeLove, swipeHate, nextCard, currentCardIndex, activeFoodList.length, setPhase]
  );

  if (!food) {
    setPhase("context");
    return null;
  }

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Header */}
      <div className="absolute top-8 w-full px-6 flex justify-between items-center">
        <span className="text-sm font-bold text-gray-400">
          {isDrilldown ? "深掘りタイム！" : "仕分けタイム！"}
        </span>
        <span className="text-sm font-bold text-gray-400">
          {remaining} / {activeFoodList.length}
        </span>
      </div>

      {/* Progress bar */}
      <div className="absolute top-16 w-full px-6">
        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-love rounded-full"
            initial={{ width: 0 }}
            animate={{
              width: `${(currentCardIndex / activeFoodList.length) * 100}%`,
            }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Card stack */}
      <div className="relative w-72 h-96">
        {/* Background card */}
        {currentCardIndex + 1 < activeFoodList.length && (
          <div className="card-food absolute w-72 h-96 flex flex-col items-center justify-center opacity-40 scale-95">
            <span className="text-7xl mb-6">
              {activeFoodList[currentCardIndex + 1].emoji}
            </span>
            <span className="text-lg font-bold text-gray-400">
              {activeFoodList[currentCardIndex + 1].name}
            </span>
          </div>
        )}
        {/* Active card */}
        <SwipeCard
          key={food.id}
          name={food.name}
          emoji={food.emoji}
          onSwipe={handleSwipe}
        />
      </div>

      {/* Hint */}
      <div className="mt-12 flex items-center gap-8 text-sm text-gray-400">
        <span>👈 嫌い</span>
        <span>好き 👉</span>
      </div>
    </motion.div>
  );
}
