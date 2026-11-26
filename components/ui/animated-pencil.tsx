"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";

interface AnimatedPencilProps {
  className?: string;
  size?: "sm" | "md";
}

export function AnimatedPencil({ className = "", size = "md" }: AnimatedPencilProps) {
  const [isDrawing, setIsDrawing] = useState(false);

  const scale = size === "sm" ? 0.75 : 1;

  return (
    <div
      onMouseEnter={() => setIsDrawing(true)}
      onMouseLeave={() => setIsDrawing(false)}
      onClick={() => setIsDrawing(!isDrawing)}
      role="button"
      tabIndex={0}
      title="Studio Artist Pencil — Click or hover to sketch!"
      className={`relative inline-flex items-center cursor-pointer select-none group ${className}`}
    >
      <div
        style={{ transform: `scale(${scale})` }}
        className="relative transition-transform duration-300 group-hover:scale-105"
      >
        <svg
          width="120"
          height="80"
          viewBox="0 0 120 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Animated Pencil Body */}
          <g
            className={`origin-bottom-left transition-all duration-500 ${
              isDrawing ? "animate-wiggle" : "group-hover:-rotate-6"
            }`}
          >
            {/* Eraser */}
            <rect x="75" y="16" width="16" height="12" rx="3" fill="#E8BFC1" stroke="#9E6064" strokeWidth="1" />
            {/* Metal Ferrule */}
            <rect x="68" y="15" width="8" height="14" fill="#C0C0C0" stroke="#707070" strokeWidth="1" />

            {/* Wooden Hexagonal Pencil Body */}
            <rect x="25" y="15" width="44" height="14" fill="#EBCB80" stroke="#A96F51" strokeWidth="1" />
            <line x1="25" y1="20" x2="69" y2="20" stroke="#FAF1E0" strokeWidth="1.5" />
            <line x1="25" y1="24" x2="69" y2="24" stroke="#C9A356" strokeWidth="1.5" />

            {/* Sharpened Wood Cone Tip */}
            <polygon points="25,15 8,22 25,29" fill="#F7F2E8" stroke="#A96F51" strokeWidth="1" />

            {/* Graphite Lead Tip */}
            <polygon points="12,20.5 8,22 12,23.5" fill="#302823" />

            {/* Little Eyes on the Pencil! */}
            <circle cx="48" cy="21" r="1.8" fill="#302823" />
            <circle cx="56" cy="21" r="1.8" fill="#302823" />
            <circle cx="47.5" cy="20.5" r="0.6" fill="#FFFFFF" />
            <circle cx="55.5" cy="20.5" r="0.6" fill="#FFFFFF" />
            {/* Smile */}
            <path d="M 50 24 Q 52 26 54 24" stroke="#302823" strokeWidth="0.8" fill="none" />
          </g>

          {/* Dynamic Charcoal Sketch Scribble Drawn by Pencil */}
          <path
            d="M 8 22 Q -5 45 30 52 T 80 50 T 115 65"
            stroke="#604E40"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="140"
            strokeDashoffset={isDrawing ? "0" : "140"}
            className="transition-all duration-700 ease-out"
          />

          {/* Little Floating Sketch Star Dust */}
          {isDrawing && (
            <g className="animate-pulse">
              <circle cx="28" cy="46" r="1.5" fill="#EBCB80" />
              <circle cx="75" cy="44" r="1.5" fill="#E8BFC1" />
              <circle cx="110" cy="58" r="2" fill="#A96F51" />
            </g>
          )}
        </svg>
      </div>

      <span className="text-[11px] font-accent text-brand-muted ml-1 group-hover:text-brand-terracotta transition-colors">
        {isDrawing ? "Sketching with love..." : "Studio Pencil"}
      </span>
    </div>
  );
}
