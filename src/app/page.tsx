"use client";

import { AnimatePresence } from "framer-motion";
import { useGameStore } from "@/lib/store";
import TopScreen from "@/components/TopScreen";
import SwipeScreen from "@/components/SwipeScreen";
import ContextScreen from "@/components/ContextScreen";
import BattleScreen from "@/components/BattleScreen";
import ResultScreen from "@/components/ResultScreen";
import DrilldownScreen from "@/components/DrilldownScreen";

export default function Home() {
  const phase = useGameStore((s) => s.phase);

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === "top" && <TopScreen key="top" />}
        {phase === "swipe" && <SwipeScreen key="swipe" />}
        {phase === "context" && <ContextScreen key="context" />}
        {phase === "battle" && <BattleScreen key="battle" />}
        {phase === "result" && <ResultScreen key="result" />}
        {phase === "drilldown" && <DrilldownScreen key="drilldown" />}
      </AnimatePresence>
    </main>
  );
}
