"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGameStore } from "@/lib/store";

export default function TopScreen() {
  const [name, setName] = useState("");
  const { setNickname, setPhase } = useGameStore();

  const handleStart = () => {
    if (!name.trim()) return;
    setNickname(name.trim());
    setPhase("swipe");
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-dvh px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Logo area */}
      <motion.div
        className="mb-8 text-center"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 120 }}
      >
        <div className="text-6xl mb-4">🍽️</div>
        <h1 className="text-3xl font-extrabold tracking-tight">
          <span className="text-love-deep">Tabe</span>
          <span className="text-foreground">-</span>
          <span className="text-solo">Graph</span>
        </h1>
        <p className="mt-3 text-sm text-gray-500 leading-relaxed">
          あなたの胃袋の地図を作ろう
        </p>
      </motion.div>

      {/* Nickname input */}
      <motion.div
        className="w-full max-w-xs"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, type: "spring", stiffness: 120 }}
      >
        <label className="block text-center text-sm font-bold mb-2 text-gray-600">
          ニックネーム
        </label>
        <input
          type="text"
          placeholder="きみの名前は？"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleStart()}
          maxLength={20}
          className="w-full px-5 py-3 rounded-2xl border-2 border-gray-200
                     bg-white text-center text-lg font-bold
                     focus:outline-none focus:border-love
                     transition-colors placeholder:text-gray-300"
        />
      </motion.div>

      {/* Start button */}
      <motion.button
        className="btn-purun mt-8 bg-love text-white"
        onClick={handleStart}
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 120 }}
        whileTap={{ scale: 0.95 }}
        disabled={!name.trim()}
        style={{ opacity: name.trim() ? 1 : 0.5 }}
      >
        はじめる！
      </motion.button>

      <motion.p
        className="mt-6 text-xs text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        ログイン不要・すぐ遊べる
      </motion.p>
    </motion.div>
  );
}
