"use client";

import React, { useState } from "react";
import { Sparkles, Scissors, Palette, Heart, Flower2, Pencil } from "lucide-react";
import { StitchedSeam } from "@/components/ui/stitched-seam";
import { AnimatedPencil } from "@/components/ui/animated-pencil";

const PATCH_COLORS = [
  { id: "plum", label: "Studio Plum", color: "#2E1F27", textColor: "#FAF5ED" },
  { id: "terracotta", label: "Warm Terracotta", color: "#A96F51", textColor: "#FFFFFF" },
  { id: "sage", label: "Mummy's Sage", color: "#7E8C6E", textColor: "#FFFFFF" },
  { id: "brown", label: "Vintage Brown", color: "#604E40", textColor: "#FAF5ED" },
];

const THREAD_COLORS = [
  { id: "pink", label: "Rose Petal", color: "#E8BFC1" },
  { id: "yellow", label: "Butter Yellow", color: "#EBCB80" },
  { id: "sage", label: "Combed Sage", color: "#C6D0B8" },
  { id: "cream", label: "Pure Cotton", color: "#FCFAF6" },
];

export function InteractiveStitchToy() {
  const [selectedPatch, setSelectedPatch] = useState(PATCH_COLORS[0]);
  const [selectedThread, setSelectedThread] = useState(THREAD_COLORS[0]);
  const [activeMode, setActiveMode] = useState<"crochet" | "sketch" | "both">("both");
  const [stitchScale, setStitchScale] = useState(4); // 2 to 8
  const [customWord, setCustomWord] = useState("DO RANG");

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Stitched Seam Divider */}
      <StitchedSeam color="pink" showButtons={true} className="mb-8" />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        {/* Interactive Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-creamDark border border-brand-border text-xs text-brand-brown font-semibold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-brand-yellowDark" />
          <span>Interactive Craft Desk — Try It Live!</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#2E1F27] tracking-tight">
          STITCH BY STITCH, STROKE BY STROKE
        </h2>

        <p className="text-xs sm:text-sm text-brand-muted max-w-xl mx-auto leading-relaxed">
          The patch, yarn, and graphite strokes are live in CSS & SVG. Pick a thread color, choose Mummy&apos;s stitches or Beti&apos;s pencil, or type your own word below!
        </p>
      </div>

      {/* Control Bar */}
      <div className="mt-10 max-w-3xl mx-auto bg-brand-creamLight p-4 sm:p-5 rounded-3xl border-2 border-brand-border/80 shadow-card flex flex-col gap-3.5">
        {/* Line 1: Colors on Left, Mother-Daughter Modes on Right */}
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 w-full">
          {/* Colors Group (Patch & Thread) */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 shrink-0">
            {/* Patch Color Picker */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted shrink-0 mr-1">
                Patch
              </span>
              <div className="flex items-center gap-2 shrink-0 px-0.5">
                {PATCH_COLORS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPatch(p)}
                    style={{ backgroundColor: p.color }}
                    title={p.label}
                    aria-label={p.label}
                    className={`w-6 h-6 rounded-full shrink-0 border border-black/10 transition-all ${
                      selectedPatch.id === p.id
                        ? "ring-2 ring-brand-brown ring-offset-2 scale-105 shadow-xs"
                        : "opacity-80 hover:opacity-100 hover:scale-110"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Vertical divider between Patch and Thread */}
            <div className="h-4 w-px bg-brand-border/80 hidden sm:block shrink-0" />

            {/* Thread Color Picker */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted shrink-0 mr-1">
                Thread
              </span>
              <div className="flex items-center gap-2 shrink-0 px-0.5">
                {THREAD_COLORS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedThread(t)}
                    style={{ backgroundColor: t.color }}
                    title={t.label}
                    aria-label={t.label}
                    className={`w-6 h-6 rounded-full shrink-0 border border-black/10 transition-all ${
                      selectedThread.id === t.id
                        ? "ring-2 ring-brand-terracotta ring-offset-2 scale-105 shadow-xs"
                        : "opacity-80 hover:opacity-100 hover:scale-110"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Mode Toggles (Mother-Daughter) on the Right of First Line */}
          <div className="flex items-center bg-brand-creamDark p-1 rounded-full text-[11px] font-semibold border border-brand-border shrink-0">
            <button
              onClick={() => setActiveMode("crochet")}
              className={`px-3 py-1 rounded-full transition-all inline-flex items-center gap-1.5 ${
                activeMode === "crochet" ? "bg-white text-brand-brown shadow-xs" : "text-brand-muted hover:text-brand-brown"
              }`}
            >
              <Flower2 className="w-3 h-3 text-crochet-primary" />
              <span>Mummy&apos;s Yarn</span>
            </button>
            <button
              onClick={() => setActiveMode("sketch")}
              className={`px-3 py-1 rounded-full transition-all inline-flex items-center gap-1.5 ${
                activeMode === "sketch" ? "bg-white text-brand-brown shadow-xs" : "text-brand-muted hover:text-brand-brown"
              }`}
            >
              <Pencil className="w-3 h-3 text-brand-terracotta" />
              <span>Beti&apos;s Pencil</span>
            </button>
            <button
              onClick={() => setActiveMode("both")}
              className={`px-3 py-1 rounded-full transition-all inline-flex items-center gap-1.5 ${
                activeMode === "both" ? "bg-white text-brand-brown shadow-xs" : "text-brand-muted hover:text-brand-brown"
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#D99A45]" />
              <span>Both</span>
            </button>
          </div>
        </div>

        {/* Line 2: Size Slider Centered in Middle */}
        <div className="w-full flex items-center justify-center pt-2 border-t border-brand-border/40">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-muted shrink-0 mr-1">
              Size
            </span>
            <input
              type="range"
              min="2"
              max="8"
              value={stitchScale}
              onChange={(e) => setStitchScale(Number(e.target.value))}
              className="w-32 sm:w-44 accent-brand-terracotta cursor-pointer"
              aria-label="Stitch size"
            />
          </div>
        </div>
      </div>

      {/* Live Interactive Stitched Canvas Display (Inspired by Image 2) */}
      <div className="mt-8 max-w-4xl mx-auto rounded-4xl p-8 sm:p-14 transition-colors duration-500 shadow-3d relative overflow-hidden flex flex-col items-center justify-center text-center select-none"
        style={{ backgroundColor: selectedPatch.color }}
      >
        {/* Fabric Grid / Canvas Texture */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />

        {/* Big Stitched Letters with Dynamic Sizing & Word-Level Wrapping (Never cuts words) */}
        {(() => {
          const totalLength = customWord.length;
          // Dynamically scale letter cards and typography based on text length
          const sizeConfig =
            totalLength <= 6
              ? {
                  card: "w-16 h-24 sm:w-24 sm:h-36 rounded-2xl text-4xl sm:text-7xl",
                  diagonal: "w-8 sm:w-12",
                  eyelet: "w-2 sm:w-3 h-2 sm:h-3",
                  eyeletDot: "w-1 sm:w-1.5 h-1 sm:h-1.5",
                  letterGap: "gap-2 sm:gap-3",
                  wordGap: "gap-4 sm:gap-8",
                }
              : totalLength <= 10
              ? {
                  card: "w-12 h-18 sm:w-18 sm:h-28 rounded-xl sm:rounded-2xl text-3xl sm:text-5xl",
                  diagonal: "w-6 sm:w-9",
                  eyelet: "w-1.5 sm:w-2.5 h-1.5 sm:h-2.5",
                  eyeletDot: "w-0.5 sm:w-1 h-0.5 sm:h-1",
                  letterGap: "gap-1.5 sm:gap-2",
                  wordGap: "gap-3 sm:gap-6",
                }
              : totalLength <= 15
              ? {
                  card: "w-9 h-14 sm:w-13 sm:h-20 rounded-lg sm:rounded-xl text-xl sm:text-3xl",
                  diagonal: "w-5 sm:w-7",
                  eyelet: "w-1.5 sm:w-2 h-1.5 sm:h-2",
                  eyeletDot: "w-0.5 sm:w-1 h-0.5 sm:h-1",
                  letterGap: "gap-1 sm:gap-1.5",
                  wordGap: "gap-2.5 sm:gap-5",
                }
              : {
                  card: "w-7 h-11 sm:w-10 sm:h-16 rounded-md sm:rounded-lg text-base sm:text-2xl",
                  diagonal: "w-3.5 sm:w-5",
                  eyelet: "w-1 sm:w-1.5 h-1 sm:h-1.5",
                  eyeletDot: "w-0.5 h-0.5",
                  letterGap: "gap-0.5 sm:gap-1",
                  wordGap: "gap-2 sm:gap-4",
                };

          // Group into words so characters never break across lines mid-word
          const words = customWord.split(" ");

          return (
            <div className={`relative z-10 flex flex-wrap items-center justify-center ${sizeConfig.wordGap} my-4 max-w-full`}>
              {words.map((word, wordIdx) => (
                <div key={wordIdx} className={`flex items-center ${sizeConfig.letterGap} shrink-0 flex-nowrap`}>
                  {word.split("").map((char, charIdx) => (
                    <div
                      key={charIdx}
                      className="relative group/letter hover:scale-105 active:scale-95 transition-transform duration-300 cursor-pointer shrink-0"
                    >
                      {/* Letter Box */}
                      <div
                        className={`${sizeConfig.card} flex items-center justify-center font-serif font-black shadow-lg relative border-2 transition-all duration-300`}
                        style={{
                          backgroundColor: selectedPatch.color,
                          borderColor: "rgba(255,255,255,0.15)",
                          color: selectedPatch.textColor,
                        }}
                      >
                        {char}

                        {/* Punch Eyelet Top */}
                        <div className={`absolute top-1.5 sm:top-2 left-1/2 -translate-x-1/2 ${sizeConfig.eyelet} rounded-full bg-white/80 shadow-inner flex items-center justify-center`}>
                          <div className={`${sizeConfig.eyeletDot} rounded-full bg-black/50`} />
                        </div>

                        {/* Punch Eyelet Bottom */}
                        <div className={`absolute bottom-1.5 sm:bottom-2 left-1/2 -translate-x-1/2 ${sizeConfig.eyelet} rounded-full bg-white/80 shadow-inner flex items-center justify-center`}>
                          <div className={`${sizeConfig.eyeletDot} rounded-full bg-black/50`} />
                        </div>

                        {/* Real Stitched Thread Line Through Eyelets (Crochet Mode) */}
                        {(activeMode === "crochet" || activeMode === "both") && (
                          <div
                            className="absolute top-3 bottom-3 left-1/2 -translate-x-1/2 rounded-full transition-all duration-300 pointer-events-none group-hover/letter:animate-wiggle"
                            style={{
                              width: `${Math.max(2, Math.min(stitchScale, totalLength > 10 ? 4 : stitchScale))}px`,
                              backgroundColor: selectedThread.color,
                              boxShadow: `0 0 6px ${selectedThread.color}`,
                            }}
                          />
                        )}

                        {/* Diagonal Secondary Stitch */}
                        {(activeMode === "crochet" || activeMode === "both") && (
                          <div
                            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${sizeConfig.diagonal} rounded-full -rotate-45 pointer-events-none opacity-80`}
                            style={{
                              height: `${Math.max(1.5, Math.min(stitchScale - 1, totalLength > 10 ? 3 : stitchScale - 1))}px`,
                              backgroundColor: selectedThread.color,
                            }}
                          />
                        )}

                        {/* Beti's Pencil Shading Overlay (Sketch Mode) */}
                        {(activeMode === "sketch" || activeMode === "both") && (
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 pointer-events-none rounded-xl opacity-40"
                            style={{
                              backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.3) 0, rgba(255,255,255,0.3) 1px, transparent 0, transparent 6px)",
                            }}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          );
        })()}

        {/* Interactive Typing Prompt */}
        <div className="relative z-10 mt-6 flex flex-col items-center gap-2">
          <input
            type="text"
            maxLength={22}
            value={customWord}
            onChange={(e) => setCustomWord(e.target.value.toUpperCase())}
            placeholder="TYPE YOUR NAME OR TEXT"
            className="text-center font-sans uppercase font-bold text-xs sm:text-sm px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white placeholder-white/60 border border-white/30 focus:outline-hidden focus:ring-2 focus:ring-white/80 transition-all tracking-wider shadow-inner"
          />
          <span className="text-[10px] text-white/70 font-accent tracking-widest">
            Click letters to squish or type anything above!
          </span>
        </div>

        {/* Bottom Corner Mascot Decor */}
        <div className="absolute bottom-3 right-4 hidden sm:block">
          <AnimatedPencil size="sm" />
        </div>
      </div>

      {/* Bottom Stitched Seam Divider */}
      <StitchedSeam color="sage" showButtons={false} className="mt-8" />
    </section>
  );
}
