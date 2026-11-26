import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "default" | "brown" | "sage" | "icon-only";
  showText?: boolean;
}

export function BrandLogo({
  className = "",
  size = "md",
  variant = "default",
  showText = false,
}: BrandLogoProps) {
  // Dimensions
  const dimensions = {
    sm: { icon: 32, textTitle: "text-base", textSub: "text-[9px]" },
    md: { icon: 42, textTitle: "text-xl", textSub: "text-[10px]" },
    lg: { icon: 60, textTitle: "text-2xl", textSub: "text-xs" },
    xl: { icon: 84, textTitle: "text-4xl", textSub: "text-sm" },
  }[size];

  // Styling variants inspired directly by the handmade yarn & sketch identity
  const strokeColor =
    variant === "brown" || variant === "sage"
      ? "#F7F2E8" // Cream icon on dark/sage panels
      : "#5B6B4E"; // Earthy sage green line art

  const containerBg =
    variant === "brown"
      ? "bg-[#3D2C2E] text-[#F7F2E8]"
      : variant === "sage"
      ? "bg-[#8B9B7A] text-[#F7F2E8]"
      : "";

  return (
    <div className={`inline-flex items-center gap-3 ${containerBg} ${className}`}>
      {/* Handcrafted Yarn Ball & Creative Thread SVG */}
      <svg
        width={dimensions.icon}
        height={dimensions.icon}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-transform duration-300 hover:rotate-6"
        aria-label="Do Rang Studio Handmade Yarn & Art Emblem"
      >
        {/* Yarn Ball Core Sphere */}
        <circle
          cx="66"
          cy="34"
          r="26"
          stroke={strokeColor}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors"
        />

        {/* Woven yarn strands inside ball */}
        <path
          d="M48 24C53 17 64 13 74 16"
          stroke={strokeColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M44 34C51 26 65 24 78 30"
          stroke={strokeColor}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M47 45C55 40 70 41 84 49"
          stroke={strokeColor}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M58 54C68 53 78 57 87 53"
          stroke={strokeColor}
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* The Characteristic Winding Thread unspooling gracefully like an artistic flow */}
        <path
          d="M45 28C36 28 32 38 32 46C32 55 42 59 40 68C38 76 28 80 28 88C28 92 31 95 34 95"
          stroke={strokeColor}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Gentle fine-art stroke accent dot (symbolizing mother's brush/pencil dot) */}
        <circle
          cx="34"
          cy="95"
          r="2.5"
          fill={strokeColor}
        />
      </svg>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col text-left">
          <span
            className={`font-serif font-bold tracking-tight leading-none ${dimensions.textTitle} ${
              variant === "brown" || variant === "sage"
                ? "text-[#F7F2E8]"
                : "text-brand-brown"
            }`}
          >
            Do Rang Studio
          </span>
          <span
            className={`font-sans tracking-widest uppercase mt-1 ${dimensions.textSub} ${
              variant === "brown" || variant === "sage"
                ? "text-[#E8DFC8]"
                : "text-brand-muted"
            }`}
          >
            Crochet Corner & Fine Art
          </span>
        </div>
      )}
    </div>
  );
}
