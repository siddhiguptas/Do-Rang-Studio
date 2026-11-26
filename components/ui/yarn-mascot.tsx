"use client";

import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Heart } from "lucide-react";

interface YarnMascotProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  showSpeechBubble?: boolean;
}

const QUOTES = [
  "Knittin' with lots of love! 🧶",
  "Pinch my cheeks, I'm 100% handmade! ✨",
  "Mummy crochets, Beti sketches! 🌸",
  "Every single petal has a story! 💕",
  "No factory machines here, just warm hands! 🌿",
  "Did you know cotton flowers never wilt? 🌼",
  "Need a hug? I'm made of pure combed wool! 🧸",
];

export function YarnMascot({
  size = "md",
  className = "",
  showSpeechBubble = true,
}: YarnMascotProps) {
  const mascotRef = useRef<HTMLDivElement>(null);
  const [pupilPos, setPupilPos] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [bubbleVisible, setBubbleVisible] = useState(showSpeechBubble);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  // Dimensions based on size
  const dimensions = {
    sm: { width: 90, height: 90, eyeRadius: 7, pupilRadius: 3.5, maxOffset: 3 },
    md: { width: 140, height: 140, eyeRadius: 10, pupilRadius: 5, maxOffset: 5 },
    lg: { width: 190, height: 190, eyeRadius: 14, pupilRadius: 7, maxOffset: 7 },
  }[size];

  // Mouse Tracking for pupils
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!mascotRef.current) return;
      const rect = mascotRef.current.getBoundingClientRect();
      const mascotCenterX = rect.left + rect.width / 2;
      const mascotCenterY = rect.top + rect.height / 2;

      const deltaX = e.clientX - mascotCenterX;
      const deltaY = e.clientY - mascotCenterY;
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

  // Natural Blinking Loop
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 3800);

    return () => clearInterval(blinkInterval);
  }, []);

  // Mascot Click Handler: Squish, Quote Change, Heart Burst
  const handleClick = () => {
    setIsBouncing(true);
    setBubbleVisible(true);
    setQuoteIndex((prev) => (prev + 1) % QUOTES.length);

    // Spawn 3 mini floating hearts
    const newHearts = [
      { id: Date.now(), x: -15, y: -25 },
      { id: Date.now() + 1, x: 10, y: -35 },
      { id: Date.now() + 2, x: 25, y: -20 },
    ];
    setHearts((prev) => [...prev, ...newHearts]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !newHearts.some((nh) => nh.id === h.id)));
    }, 1200);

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
      {/* Interactive Speech Bubble */}
      {bubbleVisible && (
        <div className="absolute -top-14 sm:-top-16 z-30 animate-bounce-squish">
          <div className="relative bg-white/95 backdrop-blur-xs px-3.5 py-1.5 rounded-2xl border-2 border-brand-sage/60 shadow-md text-[11px] sm:text-xs font-medium text-brand-brown whitespace-nowrap flex items-center gap-1.5 transition-all group-hover:scale-105 group-hover:border-brand-terracotta">
            <span>{QUOTES[quoteIndex]}</span>
            <Sparkles className="w-3.5 h-3.5 text-brand-yellowDark" />
            {/* Bubble Tail */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-b-2 border-r-2 border-brand-sage/60 rotate-45" />
          </div>
        </div>
      )}

      {/* Floating Burst Hearts on Click */}
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute pointer-events-none z-40 animate-gentle-float text-brand-pinkDark"
          style={{
            transform: `translate(${h.x}px, ${h.y}px)`,
            transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          <Heart className="w-4 h-4 fill-brand-pink text-brand-pinkDark animate-ping opacity-80" />
        </div>
      ))}

      {/* 3D Soft-Shaded Yarn Ball SVG Mascot */}
      <div
        className={`relative transition-transform duration-300 transform-gpu ${
          isBouncing ? "animate-bounce-squish" : "group-hover:scale-105"
        }`}
      >
        <svg
          width={dimensions.width}
          height={dimensions.height}
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-mascot"
        >
          <defs>
            {/* Wool Ball Radial 3D Lighting */}
            <radialGradient id="yarnBallGlow" cx="38%" cy="32%" r="65%">
              <stop offset="0%" stopColor="#E2EAD9" />
              <stop offset="50%" stopColor="#C6D0B8" />
              <stop offset="85%" stopColor="#96A685" />
              <stop offset="100%" stopColor="#7E8C6E" />
            </radialGradient>

            {/* Rosy Cheek Gradient */}
            <radialGradient id="blushGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E8BFC1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#E8BFC1" stopOpacity="0" />
            </radialGradient>

            {/* Wooden Knitting Needles Gradient */}
            <linearGradient id="needleWood" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EBCB80" />
              <stop offset="50%" stopColor="#A96F51" />
              <stop offset="100%" stopColor="#854F35" />
            </linearGradient>

            {/* Shadow beneath yarn ball */}
            <filter id="yarnShadow" x="-10%" y="80%" width="120%" height="40%">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>

          {/* Cast Soft Shadow Under Ball */}
          <ellipse cx="70" cy="132" rx="42" ry="7" fill="#604E40" opacity="0.18" filter="url(#yarnShadow)" />

          {/* Wooden Knitting Needle 1 (Diagonal Left) */}
          <g className="transition-transform duration-300 group-hover:rotate-3 origin-center">
            <line x1="16" y1="12" x2="124" y2="120" stroke="url(#needleWood)" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="15" cy="11" r="5" fill="#EBCB80" stroke="#854F35" strokeWidth="1" />
          </g>

          {/* Wooden Knitting Needle 2 (Diagonal Right) */}
          <g className="transition-transform duration-300 group-hover:-rotate-3 origin-center">
            <line x1="124" y1="12" x2="16" y2="120" stroke="url(#needleWood)" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="125" cy="11" r="5" fill="#EBCB80" stroke="#854F35" strokeWidth="1" />
          </g>

          {/* Main Round Yarn Ball Sphere */}
          <circle cx="70" cy="70" r="52" fill="url(#yarnBallGlow)" stroke="#6F7E5F" strokeWidth="2.5" />

          {/* Wool Grooves & Ribbed Texture Strands (3D Yarn Ribs) */}
          <path
            d="M 28 60 C 40 35, 95 32, 112 60"
            stroke="#7E8C6E"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.65"
          />
          <path
            d="M 22 75 C 38 105, 102 105, 118 75"
            stroke="#7E8C6E"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.65"
          />
          <path
            d="M 35 45 C 55 20, 85 20, 105 45"
            stroke="#F2F5ED"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.8"
          />
          <path
            d="M 40 95 C 60 118, 80 118, 100 95"
            stroke="#637054"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
            opacity="0.75"
          />
          <path
            d="M 20 68 C 22 45, 118 45, 120 68"
            stroke="#96A685"
            strokeWidth="2.5"
            strokeDasharray="4 3"
            fill="none"
          />

          {/* Loose Yarn Tail / Loop Thread Curling out */}
          <path
            d="M 20 85 C 10 95, 8 115, 16 125 C 22 132, 34 126, 30 118 C 26 110, 16 114, 18 106"
            stroke="#7E8C6E"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            className="animate-wiggle origin-top-left"
          />

          {/* --- FACE ELEMENTS --- */}

          {/* Rosy Blush Cheeks */}
          <circle cx="45" cy="78" r="9" fill="url(#blushGlow)" />
          <circle cx="95" cy="78" r="9" fill="url(#blushGlow)" />

          {/* LEFT EYE */}
          <g transform="translate(50, 68)">
            {isBlinking ? (
              // Blinking Eye Line
              <path d="M -8 0 Q 0 4 8 0" stroke="#3E342B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            ) : (
              // Open Anime/Cartoon Eye with Pupil
              <>
                <ellipse cx="0" cy="0" rx="9" ry="10" fill="#FCFAF6" stroke="#3E342B" strokeWidth="2" />
                {/* Tracking Pupil */}
                <circle cx={pupilPos.x} cy={pupilPos.y} r={dimensions.pupilRadius} fill="#3E342B" />
                {/* Eye Sparkle Catchlights */}
                <circle cx={pupilPos.x - 2.5} cy={pupilPos.y - 2.5} r="2" fill="#FFFFFF" />
                <circle cx={pupilPos.x + 2} cy={pupilPos.y + 2} r="1" fill="#FFFFFF" />
              </>
            )}
          </g>

          {/* RIGHT EYE */}
          <g transform="translate(90, 68)">
            {isBlinking ? (
              // Blinking Eye Line
              <path d="M -8 0 Q 0 4 8 0" stroke="#3E342B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            ) : (
              // Open Anime/Cartoon Eye with Pupil
              <>
                <ellipse cx="0" cy="0" rx="9" ry="10" fill="#FCFAF6" stroke="#3E342B" strokeWidth="2" />
                {/* Tracking Pupil */}
                <circle cx={pupilPos.x} cy={pupilPos.y} r={dimensions.pupilRadius} fill="#3E342B" />
                {/* Eye Sparkle Catchlights */}
                <circle cx={pupilPos.x - 2.5} cy={pupilPos.y - 2.5} r="2" fill="#FFFFFF" />
                <circle cx={pupilPos.x + 2} cy={pupilPos.y + 2} r="1" fill="#FFFFFF" />
              </>
            )}
          </g>

          {/* Cute Little Happy Mouth */}
          <path
            d="M 64 78 Q 70 85 76 78"
            stroke="#3E342B"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Little Crochet Daisy Hairclip on Top */}
          <g transform="translate(36, 32) scale(0.65)" className="animate-spin-slow origin-center">
            <circle cx="0" cy="-10" r="5.5" fill="#FAF5ED" />
            <circle cx="10" cy="0" r="5.5" fill="#FAF5ED" />
            <circle cx="0" cy="10" r="5.5" fill="#FAF5ED" />
            <circle cx="-10" cy="0" r="5.5" fill="#FAF5ED" />
            <circle cx="0" cy="0" r="4.5" fill="#EBCB80" />
          </g>
        </svg>
      </div>

      {/* Playful Interactive Footer Hint */}
      <span className="mt-1 text-[10px] font-accent text-brand-muted tracking-wider group-hover:text-brand-terracotta transition-colors">
        Tap to chat with Woolly! 🧶
      </span>
    </div>
  );
}
