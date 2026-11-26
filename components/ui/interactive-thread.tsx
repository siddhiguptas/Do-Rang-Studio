"use client";

import React from "react";

export function InteractiveThread() {
  return (
    <div className="w-full overflow-hidden pointer-events-none select-none my-6 opacity-85">
      <div className="relative max-w-7xl mx-auto px-4">
        <svg
          viewBox="0 0 1200 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-24"
        >
          {/* Animated Wavy Yarn Thread Line */}
          <path
            d="M 0 60 C 150 10, 250 110, 400 60 C 550 10, 650 110, 800 60 C 950 10, 1050 110, 1200 60"
            stroke="#C6D0B8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="8 6"
            className="transition-all"
          />

          {/* Secondary Delicate Thread in Terracotta */}
          <path
            d="M 50 70 C 200 120, 300 20, 450 70 C 600 120, 700 20, 850 70 C 1000 120, 1100 20, 1150 70"
            stroke="#E8BFC1"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Little Crochet Flower Along Thread */}
          <g transform="translate(400, 60)" className="animate-spin-slow origin-center">
            <circle cx="0" cy="-8" r="4.5" fill="#E8BFC1" />
            <circle cx="8" cy="0" r="4.5" fill="#E8BFC1" />
            <circle cx="0" cy="8" r="4.5" fill="#E8BFC1" />
            <circle cx="-8" cy="0" r="4.5" fill="#E8BFC1" />
            <circle cx="0" cy="0" r="3.5" fill="#EBCB80" />
          </g>

          {/* Little Star Twinkle Along Thread */}
          <g transform="translate(800, 60)" className="animate-pulse">
            <path
              d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z"
              fill="#EBCB80"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
