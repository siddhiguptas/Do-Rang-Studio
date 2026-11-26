"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface StudioDropdownOption {
  value: string;
  label: string;
  isSubItem?: boolean;
  badge?: string;
}

export interface StudioDropdownGroup {
  group: string;
  items: StudioDropdownOption[];
}

export type StudioDropdownEntry = StudioDropdownOption | StudioDropdownGroup;

function isGroup(entry: StudioDropdownEntry): entry is StudioDropdownGroup {
  return "group" in entry && Array.isArray((entry as StudioDropdownGroup).items);
}

export interface StudioDropdownProps {
  value: string;
  onChange: (value: string) => void;
  entries: StudioDropdownEntry[];
  placeholder?: string;
  icon?: React.ReactNode;
  align?: "left" | "right";
  className?: string;
  minMenuWidth?: string;
}

export function StudioDropdown({
  value,
  onChange,
  entries,
  placeholder = "Select...",
  icon,
  align = "left",
  className,
  minMenuWidth = "min-w-[220px]",
}: StudioDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Determine current active label
  const selectedLabel = React.useMemo(() => {
    for (const entry of entries) {
      if (isGroup(entry)) {
        const match = entry.items.find((item) => item.value === value);
        if (match) return match.label.replace(/^↳\s*/, "");
      } else {
        if (entry.value === value) return entry.label.replace(/^↳\s*/, "");
      }
    }
    return placeholder;
  }, [entries, value, placeholder]);

  const isDefaultSelected = value === "all" || value === "newest" || !value;

  // Handle clicking outside & Escape key to dismiss
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (val: string) => {
    onChange(val);
    setIsOpen(false);
  };

  return (
    <div ref={dropdownRef} className="relative inline-block text-left">
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-medium transition-all shadow-xs cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-brand-brown/20 ${
          !isDefaultSelected
            ? "bg-brand-creamLight border-brand-brown/40 text-brand-brown font-semibold shadow-soft"
            : "bg-white border-brand-border text-brand-brown/90 hover:border-brand-brown/30 hover:bg-brand-creamLight/40"
        } ${className || ""}`}
      >
        {icon && <span className="text-brand-muted shrink-0 flex items-center">{icon}</span>}
        <span className="truncate max-w-[200px] sm:max-w-[240px] tracking-tight">
          {selectedLabel}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-brand-muted shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-brand-brown" : ""
          }`}
        />
      </button>

      {/* Floating Dropdown Menu */}
      {isOpen && (
        <div
          role="listbox"
          className={`absolute top-full mt-1.5 py-1.5 bg-white/98 backdrop-blur-md rounded-2xl border border-brand-border shadow-xl z-50 ${minMenuWidth} max-w-xs max-h-80 overflow-y-auto animate-in fade-in-0 zoom-in-95 duration-150 ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          {entries.map((entry, idx) => {
            if (isGroup(entry)) {
              return (
                <div key={entry.group || idx} className="py-1">
                  <div className="px-3 pt-2 pb-1 text-[10px] font-bold tracking-wider uppercase text-brand-muted/70 flex items-center gap-1.5 border-t border-brand-borderLight first:border-t-0 first:pt-0.5">
                    <span>{entry.group}</span>
                  </div>
                  <div className="space-y-0.5 px-1">
                    {entry.items.map((item) => {
                      const isSelected = item.value === value;
                      return (
                        <button
                          key={item.value}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => handleSelect(item.value)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 ${
                            item.isSubItem ? "pl-5 text-[11px]" : ""
                          } ${
                            isSelected
                              ? "bg-brand-creamLight text-brand-brown font-semibold"
                              : "text-brand-brown/90 hover:bg-brand-creamLight/60 hover:text-brand-brown"
                          }`}
                        >
                          <span className="flex items-center gap-1.5 truncate">
                            {item.isSubItem && (
                              <span className="text-brand-muted/60 text-[10px]">↳</span>
                            )}
                            <span className="truncate">{item.label.replace(/^↳\s*/, "")}</span>
                          </span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-crochet-primary shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            }

            // Standalone option
            const isSelected = entry.value === value;
            return (
              <div key={entry.value} className="px-1 py-0.5">
                <button
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(entry.value)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 ${
                    isSelected
                      ? "bg-brand-creamLight text-brand-brown font-semibold"
                      : "text-brand-brown/90 hover:bg-brand-creamLight/60 hover:text-brand-brown"
                  }`}
                >
                  <span className="truncate">{entry.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-crochet-primary shrink-0" />}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
