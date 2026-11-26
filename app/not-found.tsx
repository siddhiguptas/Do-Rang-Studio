"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const [unwound, setUnwound] = useState(false);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16 bg-[#F7F2E8] text-[#604E40]">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Animated Wooden Spool Illustration (Inspired by Image 1) */}
        <div
          onClick={() => setUnwound(!unwound)}
          role="button"
          tabIndex={0}
          title="Click to unroll thread!"
          className="relative inline-block cursor-pointer select-none group"
        >
          <svg
            width="180"
            height="180"
            viewBox="0 0 180 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`mx-auto transition-transform duration-500 drop-shadow-md ${
              unwound ? "rotate-12 scale-105" : "hover:scale-105 group-hover:-rotate-3"
            }`}
          >
            {/* Spool Top Flange */}
            <rect x="35" y="25" width="110" height="24" rx="12" fill="#2E1F27" />
            <ellipse cx="90" cy="37" rx="50" ry="8" fill="#422E38" />

            {/* Spool Core Column */}
            <rect x="55" y="45" width="70" height="90" fill="#6A5360" />

            {/* Wound Thread Body */}
            <rect x="52" y="55" width="76" height="70" rx="6" fill="#8B6375" />

            {/* Thread Strands Texture */}
            <line x1="52" y1="65" x2="128" y2="65" stroke="#9E6E85" strokeWidth="2" />
            <line x1="52" y1="75" x2="128" y2="75" stroke="#B07C94" strokeWidth="2.5" />
            <line x1="52" y1="85" x2="128" y2="85" stroke="#9E6E85" strokeWidth="2" />
            <line x1="52" y1="95" x2="128" y2="95" stroke="#B07C94" strokeWidth="2.5" />
            <line x1="52" y1="105" x2="128" y2="105" stroke="#9E6E85" strokeWidth="2" />

            {/* Pink Trailing Thread Wrapping */}
            <path
              d="M 52 110 C 65 116, 115 116, 128 110"
              stroke="#E8BFC1"
              strokeWidth="4.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 52 118 C 65 124, 115 124, 128 118"
              stroke="#E8BFC1"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />

            {/* Spool Bottom Flange */}
            <rect x="35" y="130" width="110" height="24" rx="12" fill="#2E1F27" />
            <ellipse cx="90" cy="142" rx="50" ry="8" fill="#422E38" />

            {/* Unraveled Thread Tail hanging down */}
            <path
              d={
                unwound
                  ? "M 128 122 C 145 130, 150 155, 140 175 C 130 190, 160 200, 170 195"
                  : "M 128 122 C 140 128, 142 145, 142 170"
              }
              stroke="#E8BFC1"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
              className="transition-all duration-700"
            />
          </svg>

          {/* Click hint */}
          <span className="block mt-2 font-accent text-xs text-brand-muted group-hover:text-brand-terracotta">
            {unwound ? "Thread unspooled! ✨" : "Click the spool to pull the thread 🧶"}
          </span>
        </div>

        {/* Text Section */}
        <div className="space-y-3">
          <span className="text-[11px] font-bold uppercase tracking-widest text-brand-muted/80 bg-brand-creamDark px-3 py-1 rounded-full">
            Error 404
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl font-extrabold tracking-tight text-[#2E1F27]">
            OUT OF THREAD
          </h1>

          <p className="text-sm sm:text-base text-brand-muted max-w-sm mx-auto leading-relaxed">
            We ran out before this page was sewn. It may have moved, or it was never stitched at all.
          </p>
        </div>

        {/* Back to Home Button */}
        <div>
          <Link href="/">
            <Button
              size="lg"
              className="clay-button bg-[#2E1F27] hover:bg-[#422E38] text-white px-8 py-3 rounded-full font-bold shadow-md hover:scale-105 transition-all"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              BACK TO HOME
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
