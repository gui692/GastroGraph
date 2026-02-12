"use client";

import { useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useGameStore } from "@/lib/store";

const GRAPH_SIZE = 320;
const PADDING = 40;
const CENTER = GRAPH_SIZE / 2;

const QUADRANT_LABELS = [
  { label: "推し尊い", emoji: "🙏", x: PADDING + 20, y: PADDING + 10, color: "#7ECEC1" },
  { label: "優勝", emoji: "✨", x: GRAPH_SIZE - PADDING - 50, y: PADDING + 10, color: "#FF9F43" },
  { label: "虚無", emoji: "🌀", x: PADDING + 20, y: GRAPH_SIZE - PADDING - 10, color: "#B0B0B0" },
  { label: "大人の対応", emoji: "😅", x: GRAPH_SIZE - PADDING - 70, y: GRAPH_SIZE - PADDING - 10, color: "#B0B0B0" },
];

function toSvgCoord(val: number, axis: "x" | "y"): number {
  const range = GRAPH_SIZE - PADDING * 2;
  if (axis === "x") {
    return PADDING + ((val + 100) / 200) * range;
  }
  // Y is inverted (positive = up = lower SVG y)
  return PADDING + ((100 - val) / 200) * range;
}

export default function ResultScreen() {
  const { nickname, results, reset, setPhase } = useGameStore();
  const graphRef = useRef<SVGSVGElement>(null);

  const handleDownload = useCallback(() => {
    if (!graphRef.current) return;

    const svgElement = graphRef.current;
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    const svgBlob = new Blob(
      [
        `<?xml version="1.0" encoding="UTF-8"?>` + svgString,
      ],
      { type: "image/svg+xml;charset=utf-8" }
    );

    const canvas = document.createElement("canvas");
    const scale = 3;
    canvas.width = GRAPH_SIZE * scale;
    canvas.height = (GRAPH_SIZE + 80) * scale;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      ctx.fillStyle = "#FAFAFA";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Title
      ctx.fillStyle = "#333";
      ctx.font = `bold ${16 * scale}px 'M PLUS Rounded 1c', sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(`${nickname}の胃袋マップ`, (GRAPH_SIZE * scale) / 2, 30 * scale);

      ctx.drawImage(img, 0, 50 * scale, GRAPH_SIZE * scale, GRAPH_SIZE * scale);

      // Footer
      ctx.fillStyle = "#AAA";
      ctx.font = `${8 * scale}px 'M PLUS Rounded 1c', sans-serif`;
      ctx.fillText("Tabe-Graph", (GRAPH_SIZE * scale) / 2, (GRAPH_SIZE + 70) * scale);

      URL.revokeObjectURL(url);

      canvas.toBlob((blob) => {
        if (!blob) return;
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `tabe-graph-${nickname}.png`;
        link.click();
        URL.revokeObjectURL(link.href);
      }, "image/png");
    };
    img.src = url;
  }, [nickname]);

  const handleShare = useCallback(async () => {
    const text = `${nickname}の胃袋マップ、できたよ！🍽️ #TabeGraph`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(text);
      alert("テキストをコピーしました！");
    }
  }, [nickname]);

  return (
    <motion.div
      className="flex flex-col items-center min-h-dvh px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.h2
        className="text-xl font-extrabold mt-4 mb-2 text-center"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        {nickname}の胃袋マップ
      </motion.h2>
      <p className="text-xs text-gray-400 mb-4">
        タップで詳細を見てみよう
      </p>

      {/* Graph */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
      >
        <svg
          ref={graphRef}
          width={GRAPH_SIZE}
          height={GRAPH_SIZE}
          viewBox={`0 0 ${GRAPH_SIZE} ${GRAPH_SIZE}`}
          className="bg-white rounded-2xl"
          style={{ boxShadow: "0 8px 30px rgba(0,0,0,0.08)" }}
        >
          {/* Background quadrants */}
          <rect
            x={PADDING}
            y={PADDING}
            width={(GRAPH_SIZE - PADDING * 2) / 2}
            height={(GRAPH_SIZE - PADDING * 2) / 2}
            fill="#E8F8F5"
            opacity={0.5}
          />
          <rect
            x={CENTER}
            y={PADDING}
            width={(GRAPH_SIZE - PADDING * 2) / 2}
            height={(GRAPH_SIZE - PADDING * 2) / 2}
            fill="#FFF3E0"
            opacity={0.5}
          />
          <rect
            x={PADDING}
            y={CENTER}
            width={(GRAPH_SIZE - PADDING * 2) / 2}
            height={(GRAPH_SIZE - PADDING * 2) / 2}
            fill="#F5F5F5"
            opacity={0.5}
          />
          <rect
            x={CENTER}
            y={CENTER}
            width={(GRAPH_SIZE - PADDING * 2) / 2}
            height={(GRAPH_SIZE - PADDING * 2) / 2}
            fill="#F5F5F5"
            opacity={0.5}
          />

          {/* Axes */}
          <line
            x1={PADDING}
            y1={CENTER}
            x2={GRAPH_SIZE - PADDING}
            y2={CENTER}
            stroke="#DDD"
            strokeWidth={1}
          />
          <line
            x1={CENTER}
            y1={PADDING}
            x2={CENTER}
            y2={GRAPH_SIZE - PADDING}
            stroke="#DDD"
            strokeWidth={1}
          />

          {/* Axis labels */}
          <text x={CENTER} y={PADDING - 8} textAnchor="middle" fontSize={10} fill="#FF7F7F" fontWeight={700}>
            LOVE
          </text>
          <text x={CENTER} y={GRAPH_SIZE - PADDING + 16} textAnchor="middle" fontSize={10} fill="#B0B0B0" fontWeight={700}>
            HATE
          </text>
          <text x={PADDING - 8} y={CENTER + 4} textAnchor="end" fontSize={10} fill="#7ECEC1" fontWeight={700}>
            Solo
          </text>
          <text x={GRAPH_SIZE - PADDING + 8} y={CENTER + 4} textAnchor="start" fontSize={10} fill="#FF9F43" fontWeight={700}>
            Party
          </text>

          {/* Quadrant labels */}
          {QUADRANT_LABELS.map((q) => (
            <text
              key={q.label}
              x={q.x}
              y={q.y}
              fontSize={9}
              fill={q.color}
              fontWeight={700}
              opacity={0.7}
            >
              {q.emoji} {q.label}
            </text>
          ))}

          {/* Data points */}
          {results.map((r, i) => (
            <g key={r.id}>
              <motion.text
                x={toSvgCoord(r.x, "x")}
                y={toSvgCoord(r.y, "y")}
                fontSize={r.isNiche ? 14 : 20}
                textAnchor="middle"
                dominantBaseline="central"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                style={{ cursor: "pointer" }}
              >
                {r.emoji}
              </motion.text>
              {r.isNiche && (
                <motion.text
                  x={toSvgCoord(r.x, "x")}
                  y={toSvgCoord(r.y, "y") + 12}
                  fontSize={6}
                  textAnchor="middle"
                  fill="#666"
                  fontWeight={700}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                >
                  {r.name}
                </motion.text>
              )}
            </g>
          ))}
        </svg>
      </motion.div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap justify-center gap-3 text-xs">
        {results
          .filter((r) => !r.isNiche)
          .map((r) => (
            <span
              key={r.id}
              className={`px-2 py-1 rounded-full font-bold ${
                r.preference === "love"
                  ? "bg-red-50 text-love-deep"
                  : "bg-gray-100 text-hate"
              }`}
            >
              {r.emoji} {r.name}
            </span>
          ))}
      </div>
      {results.some((r) => r.isNiche) && (
        <div className="mt-2 flex flex-wrap justify-center gap-2 text-xs">
          {results
            .filter((r) => r.isNiche)
            .map((r) => (
              <span
                key={r.id}
                className={`px-2 py-1 rounded-full font-bold border ${
                  r.preference === "love"
                    ? "border-love-deep text-love-deep bg-white"
                    : "border-hate text-hate bg-white"
                }`}
              >
                {r.emoji} {r.name}
              </span>
            ))}
        </div>
      )}

      {/* Action buttons */}
      <div className="mt-6 flex flex-col gap-3 w-full max-w-xs">
        <motion.button
          className="btn-purun bg-love text-white w-full text-center"
          whileTap={{ scale: 0.95 }}
          onClick={handleDownload}
        >
          画像を保存する
        </motion.button>
        <motion.button
          className="btn-purun bg-party text-white w-full text-center"
          whileTap={{ scale: 0.95 }}
          onClick={handleShare}
        >
          シェアする
        </motion.button>
        <motion.button
          className="btn-purun bg-white text-gray-500 border-2 border-gray-200 w-full text-center"
          whileTap={{ scale: 0.95 }}
          onClick={reset}
        >
          もう一度遊ぶ
        </motion.button>
        <motion.button
          className="btn-purun bg-solo text-white w-full text-center"
          whileTap={{ scale: 0.95 }}
          onClick={() => setPhase("drilldown")}
        >
          もっと詳しく追加する！
        </motion.button>
      </div>

      <p className="mt-4 text-xs text-gray-300 mb-8">
        Tabe-Graph
      </p>
    </motion.div>
  );
}
