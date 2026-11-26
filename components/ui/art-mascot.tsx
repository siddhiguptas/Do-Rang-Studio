"use client";

import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Palette } from "lucide-react";

interface ArtMascotProps {
  size?: "sm" | "md";
  className?: string;
}

const ART_QUOTES = [
  "Drawn with archival graphite! ✏️",
  "Pichwai & portraits with heart! 🎨",
  "Every line is sketched with care! 🖌️",
  "Fabriano paper & pure patience! 📜",
];

export function ArtMascot({ size = "md", className = "" }: ArtMascotProps) {
  const mascotRef = useRef<HTMLDivElement>(null);
  const [pupilPos, setPupilPos] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [bubbleVisible, setBubbleVisible] = useState(false);

  const dimensions = size === "sm" ? { width: 90, height: 80, maxOffset: 3 } : { width: 130, height: 110, maxOffset: 5 };

  // Mouse Tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!mascotRef.current) return;
      const rect = mascotRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const angle = Math.atan2(deltaY, deltaX);
      const distance = Math.min(Math.hypot(deltaX, deltaY) / 30, dimensions.maxOffset);

      setPupilPos({
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [dimensions.maxOffset]);

  // Blinking Loop
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 4200);

    return () => clearInterval(blinkInterval);
  }, []);

  const handleClick = () => {
    setIsBouncing(true);
    setBubbleVisible(true);
    setQuoteIndex((prev) => (prev + 1) % ART_QUOTES.length);
    setTimeout(() => setIsBouncing(false), 600);
  };

  return (
    <div
      ref={mascotRef}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      title="Click me!"
      className={`relative inline-flex flex-col items-center cursor-pointer select-none group transition-transform ${className}`}
    >
      {/* Speech Bubble */}
      {bubbleVisible && (
        <div className="absolute -top-12 z-30 animate-bounce-squish">
          <div className="relative bg-white/95 px-3 py-1 rounded-2xl border-2 border-brand-terracotta/50 shadow-md text-[11px] font-medium text-brand-brown whitespace-nowrap flex items-center gap-1">
            <span>{ART_QUOTES[quoteIndex]}</span>
            <Sparkles className="w-3 h-3 text-brand-terracotta" />
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white border-b-2 border-r-2 border-brand-terracotta/50 rotate-45" />
          </div>
        </div>
      )}

      {/* Wooden Palette SVG Mascot */}
      <div className={`transition-transform duration-300 transform-gpu ${isBouncing ? "animate-bounce-squish" : "group-hover:scale-105"}`}>
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 130 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-mascot"
        >
          <defs>
            <radialGradient id="paletteWood" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FAF1E0" />
              <stop offset="60%" stopColor="#EBCB80" />
              <stop offset="90%" stopColor="#C9A356" />
              <stop offset="100%" stopColor="#A07931" />
            </radialGradient>
          </defs>

          {/* Wooden Palette Shape */}
          <path
            d="M 25 55 C 10 20, 65 5, 105 25 C 130 40, 125 80, 100 95 C 80 108, 45 105, 30 90 C 18 78, 28 65, 25 55 Z"
            fill="url(#paletteWood)"
            stroke="#854F35"
            strokeWidth="2.5"
          />

          {/* Thumb Hole */}
          <ellipse cx="102" cy="72" rx="10" ry="12" fill="#F7F2E8" stroke="#854F35" strokeWidth="2" />

          {/* Paint Dollops */}
          {/* Terracotta Paint */}
          <ellipse cx="40" cy="24" rx="7" ry="6" fill="#A96F51" />
          <circle cx="39" cy="22" r="1.5" fill="#FAF5ED" />

          {/* Sage Green Paint */}
          <ellipse cx="65" cy="20" rx="7" ry="6" fill="#7E8C6E" />
          <circle cx="64" cy="18" r="1.5" fill="#FAF5ED" />

          {/* Dusty Pink Paint */}
          <ellipse cx="90" cy="26" rx="7" ry="6" fill="#E8BFC1" />
          <circle cx="89" cy="24" r="1.5" fill="#FAF5ED" />

          {/* Golden Yellow Paint */}
          <ellipse cx="32" cy="78" rx="6" ry="6" fill="#EBCB80" />
          <circle cx="31" cy="76" r="1.2" fill="#FAF5ED" />

          {/* --- EYES --- */}
          {/* Left Eye */}
          <g transform="translate(56, 55)">
            {isBlinking ? (
              <path d="M -6 0 Q 0 3 6 0" stroke="#3E342B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            ) : (
              <>
                <ellipse cx="0" cy="0" rx="7" ry="8" fill="#FCFAF6" stroke="#3E342B" strokeWidth="1.8" />
                <circle cx={pupilPos.x} cy={pupilPos.y} r="3.5" fill="#3E342B" />
                <circle cx={pupilPos.x - 1.5} cy={pupilPos.y - 1.5} r="1.2" fill="#FFFFFF" />
              </>
            )}
          </g>

          {/* Right Eye */}
          <g transform="translate(80, 56)">
            {isBlinking ? (
              <path d="M -6 0 Q 0 3 6 0" stroke="#3E342B" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            ) : (
              <>
                <ellipse cx="0" cy="0" rx="7" ry="8" fill="#FCFAF6" stroke="#3E342B" strokeWidth="1.8" />
                <circle cx={pupilPos.x} cy={pupilPos.y} r="3.5" fill="#3E342B" />
                <circle cx={pupilPos.x - 1.5} cy={pupilPos.y - 1.5} r="1.2" fill="#FFFFFF" />
              </>
            )}
          </g>

          {/* Cute Smile */}
          <path d="M 64 68 Q 68 74 72 68" stroke="#3E342B" strokeWidth="2.2" strokeLinecap="round" fill="none" />

          {/* Artist Paintbrush Stuck behind palette */}
          <g transform="translate(18, 85) rotate(-35)">
            <rect x="0" y="0" width="4" height="40" rx="2" fill="#604E40" />
            <rect x="-1" y="38" width="6" height="8" rx="1" fill="#C0C0C0" />
            <path d="M -2 46 C -1 56, 5 56, 6 46 Z" fill="#302823" />
          </g>
        </svg>
      </div>

      <span className="mt-1 text-[10px] font-accent text-brand-muted tracking-wider group-hover:text-brand-terracotta transition-colors">
        Tap to chat with Paletto! 🎨
      </span>
    </div>
  );
}
