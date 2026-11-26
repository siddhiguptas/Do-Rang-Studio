"use client";

import React, { useState } from "react";
import { Sparkles, Heart, Flower2, Palette, Scissors } from "lucide-react";

interface CraftStickerProps {
  label: string;
  icon?: "heart" | "flower" | "palette" | "scissors" | "sparkles";
  variant?: "sage" | "terracotta" | "yellow" | "pink";
  className?: string;
  rotation?: number;
}

export function CraftSticker({
  label,
  icon = "sparkles",
  variant = "sage",
  className = "",
  rotation = -3,
}: CraftStickerProps) {
  const [isWiggling, setIsWiggling] = useState(false);
  const [popped, setPopped] = useState(false);

  const colors = {
    sage: "bg-brand-sage/30 text-brand-sageDark border-brand-sage/60 hover:bg-brand-sage/50",
    terracotta: "bg-brand-terracotta/20 text-brand-terracotta border-brand-terracotta/50 hover:bg-brand-terracotta/30",
    yellow: "bg-brand-yellow/30 text-brand-yellowDark border-brand-yellow/60 hover:bg-brand-yellow/50",
    pink: "bg-brand-pink/30 text-brand-pinkDark border-brand-pink/60 hover:bg-brand-pink/50",
  }[variant];

  const IconComp = {
    heart: Heart,
    flower: Flower2,
    palette: Palette,
    scissors: Scissors,
    sparkles: Sparkles,
  }[icon];

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWiggling(true);
    setPopped(true);
    setTimeout(() => setIsWiggling(false), 500);
    setTimeout(() => setPopped(false), 800);
  };

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      style={{ transform: `rotate(${rotation}deg)` }}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-dashed font-sans text-xs font-semibold select-none cursor-pointer shadow-xs transition-all duration-300 hover:scale-110 active:scale-95 ${colors} ${
        isWiggling ? "animate-bounce-squish" : ""
      } ${className}`}
    >
      <IconComp className={`w-3.5 h-3.5 ${popped ? "animate-spin" : ""}`} />
      <span>{label}</span>
    </div>
  );
}
