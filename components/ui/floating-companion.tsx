"use client";

import React, { useState } from "react";
import { YarnMascot } from "./yarn-mascot";
import { X, MessageCircle, Flower2 } from "lucide-react";

export function FloatingCompanion() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        title="Open Woolly Companion"
        className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-brand-creamLight border-2 border-brand-sage shadow-card flex items-center justify-center text-crochet-primary hover:scale-110 active:scale-95 transition-all group"
      >
        <Flower2 className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 hidden sm:flex flex-col items-end pointer-events-auto">
      <div className="relative group">
        {/* Dismiss mini button */}
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Close companion"
          className="absolute -top-1 -right-1 z-50 w-5 h-5 rounded-full bg-brand-cream border border-brand-border text-brand-muted hover:text-brand-brown hover:scale-110 flex items-center justify-center text-[10px] shadow-xs"
        >
          <X className="w-3 h-3" />
        </button>

        {/* Small Interactive Woolly Mascot */}
        <div className="bg-brand-creamLight/90 backdrop-blur-md p-2 rounded-3xl border border-brand-sage/50 shadow-card hover:shadow-hover transition-all">
          <YarnMascot size="sm" showSpeechBubble={false} />
        </div>
      </div>
    </div>
  );
}
