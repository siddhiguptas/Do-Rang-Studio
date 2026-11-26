"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-brand-brown/40 backdrop-blur-xs transition-opacity duration-300">
      <div
        className={cn(
          "w-full max-w-lg bg-brand-creamLight rounded-3xl border border-brand-border shadow-card p-6 sm:p-8 relative overflow-hidden transition-all duration-300 transform scale-100",
          className
        )}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {title && (
          <h3 className="font-serif text-2xl font-semibold text-brand-brown mb-4 pr-8">
            {title}
          </h3>
        )}

        <div>{children}</div>
      </div>
    </div>
  );
}
