"use client";

import React from "react";

interface StitchedSeamProps {
  color?: "pink" | "sage" | "terracotta" | "yellow";
  showButtons?: boolean;
  className?: string;
}

export function StitchedSeam({
  color = "pink",
  showButtons = true,
  className = "",
}: StitchedSeamProps) {
  const stitchColor = {
    pink: "#E8BFC1",
    sage: "#C6D0B8",
    terracotta: "#A96F51",
    yellow: "#EBCB80",
  }[color];

  return (
    <div className={`relative w-full py-4 overflow-hidden select-none pointer-events-none ${className}`}>
      {/* Top Dashed Stitch Line */}
      <div
        className="w-full h-[2px] opacity-80"
        style={{
          backgroundImage: `repeating-linear-gradient(to right, ${stitchColor} 0, ${stitchColor} 12px, transparent 12px, transparent 20px)`,
        }}
      />

      {/* Center Decorative Buttons */}
      {showButtons && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-8 px-6 bg-brand-cream z-10 pointer-events-auto">
          {/* Button 1 (Crochet Wood) */}
          <div
            title="Hand-sewn wooden button"
            className="w-5 h-5 rounded-full bg-[#EBCB80] border-2 border-[#854F35] shadow-xs flex items-center justify-center gap-0.5 hover:rotate-45 transition-transform cursor-pointer"
          >
            <div className="w-1 h-1 rounded-full bg-[#854F35]" />
            <div className="w-1 h-1 rounded-full bg-[#854F35]" />
          </div>

          <span className="font-accent text-xs text-brand-muted tracking-widest uppercase">
            STITCH &bull; BY &bull; STITCH
          </span>

          {/* Button 2 (Pearl Rose) */}
          <div
            title="Hand-sewn rose button"
            className="w-5 h-5 rounded-full bg-[#E8BFC1] border-2 border-[#9E6064] shadow-xs flex items-center justify-center gap-0.5 hover:-rotate-45 transition-transform cursor-pointer"
          >
            <div className="w-1 h-1 rounded-full bg-[#9E6064]" />
            <div className="w-1 h-1 rounded-full bg-[#9E6064]" />
          </div>
        </div>
      )}

      {/* Bottom Dashed Stitch Line */}
      <div
        className="w-full h-[2px] opacity-80 mt-2"
        style={{
          backgroundImage: `repeating-linear-gradient(to right, ${stitchColor} 0, ${stitchColor} 12px, transparent 12px, transparent 20px)`,
        }}
      />
    </div>
  );
}
