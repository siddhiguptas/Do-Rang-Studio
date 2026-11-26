"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, X } from "lucide-react";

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

    // Prevent background scrolling on mobile when bottom sheet is open
    const originalOverflow = document.body.style.overflow;
    if (window.innerWidth < 640) {
      document.body.style.overflow = "hidden";
    }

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
      document.body.style.overflow = originalOverflow;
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
        aria-label={`${placeholder}: ${selectedLabel}`}
        className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full border text-xs font-medium transition-all shadow-xs cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-brand-brown/20 whitespace-nowrap active:scale-95 ${
          !isDefaultSelected
            ? "bg-brand-creamLight border-brand-brown/40 text-brand-brown font-semibold shadow-soft"
            : "bg-white border-brand-border text-brand-brown/90 hover:border-brand-brown/30 hover:bg-brand-creamLight/40"
        } ${className || ""}`}
      >
        {icon && <span className="text-brand-muted shrink-0 flex items-center">{icon}</span>}
        <span className="truncate max-w-[130px] sm:max-w-[220px] tracking-tight">
          {selectedLabel}
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-brand-muted shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-brand-brown" : ""
          }`}
        />
      </button>

      {/* Desktop / Tablet Floating Dropdown Menu (>= 640px) */}
      {isOpen && (
        <div
          role="listbox"
          className={`hidden sm:block absolute top-full mt-1.5 py-2 bg-white rounded-2xl border border-brand-border shadow-2xl z-[100] ${minMenuWidth} max-w-xs max-h-80 overflow-y-auto animate-in fade-in-0 zoom-in-95 duration-150 ${
            align === "right" ? "right-0" : "left-0"
          }`}
          style={{ backgroundColor: "#FFFFFF" }}
        >
          {entries.map((entry, idx) => {
            if (isGroup(entry)) {
              return (
                <div key={entry.group || idx} className="py-1">
                  <div className="px-3 pt-2 pb-1 text-[10px] font-bold tracking-wider uppercase text-brand-terracotta flex items-center gap-1.5 border-t border-brand-borderLight first:border-t-0 first:pt-0.5">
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
                          className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                            item.isSubItem ? "pl-5 text-[11px]" : ""
                          } ${
                            isSelected
                              ? "bg-brand-cream text-brand-brown font-bold"
                              : "text-brand-brown font-medium hover:bg-brand-creamLight hover:text-brand-brown"
                          }`}
                        >
                          <span className="flex items-center gap-1.5 truncate">
                            {item.isSubItem && (
                              <span className="text-brand-muted text-[10px]">↳</span>
                            )}
                            <span className="truncate">{item.label.replace(/^↳\s*/, "")}</span>
                          </span>
                          {isSelected && (
                            <Check className="w-3.5 h-3.5 text-crochet-primary shrink-0 stroke-[2.5]" />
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
                  className={`w-full text-left px-2.5 py-1.5 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                    isSelected
                      ? "bg-brand-cream text-brand-brown font-bold"
                      : "text-brand-brown font-medium hover:bg-brand-creamLight hover:text-brand-brown"
                  }`}
                >
                  <span className="truncate">{entry.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-crochet-primary shrink-0 stroke-[2.5]" />}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Mobile Smartphone Bottom Sheet Drawer (< 640px) */}
      {isOpen && (
        <div className="sm:hidden fixed inset-0 z-50">
          {/* Dark Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200"
          />

          {/* Bottom Sheet */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label={placeholder}
            className="fixed inset-x-0 bottom-0 bg-white rounded-t-3xl max-h-[82vh] flex flex-col p-4 shadow-2xl animate-in slide-in-from-bottom duration-250 z-10"
          >
            {/* Pull Bar Handle */}
            <div className="w-10 h-1 bg-brand-border rounded-full mx-auto mb-3 shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-brand-borderLight shrink-0">
              <div className="flex items-center gap-2">
                {icon && <span className="text-brand-brown">{icon}</span>}
                <h3 className="font-serif text-base font-bold text-brand-brown">
                  {placeholder}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-brand-creamDark flex items-center justify-center text-brand-brown hover:bg-brand-border transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Options List */}
            <div className="overflow-y-auto flex-1 overscroll-contain py-2 space-y-1 divide-y divide-brand-borderLight/40">
              {entries.map((entry, idx) => {
                if (isGroup(entry)) {
                  return (
                    <div key={entry.group || idx} className="pt-2 first:pt-0">
                      <div className="px-2 pt-1 pb-1.5 text-[11px] font-bold tracking-wider uppercase text-brand-terracotta flex items-center gap-1.5">
                        <span>{entry.group}</span>
                      </div>
                      <div className="space-y-1">
                        {entry.items.map((item) => {
                          const isSelected = item.value === value;
                          return (
                            <button
                              key={item.value}
                              type="button"
                              onClick={() => handleSelect(item.value)}
                              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-between gap-2 min-h-[44px] ${
                                item.isSubItem ? "pl-6 text-xs" : ""
                              } ${
                                isSelected
                                  ? "bg-brand-cream text-brand-brown font-bold"
                                  : "text-brand-brown font-medium hover:bg-brand-creamLight active:bg-brand-creamDark"
                              }`}
                            >
                              <span className="flex items-center gap-2 truncate">
                                {item.isSubItem && (
                                  <span className="text-brand-muted/70 text-xs">↳</span>
                                )}
                                <span className="truncate">{item.label.replace(/^↳\s*/, "")}</span>
                              </span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-crochet-primary shrink-0" />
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
                  <div key={entry.value} className="pt-1 first:pt-0">
                    <button
                      type="button"
                      onClick={() => handleSelect(entry.value)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-colors flex items-center justify-between gap-2 min-h-[44px] ${
                        isSelected
                          ? "bg-brand-creamLight text-brand-brown font-bold"
                          : "text-brand-brown/90 hover:bg-brand-creamLight/40 active:bg-brand-creamDark"
                      }`}
                    >
                      <span className="truncate">{entry.label}</span>
                      {isSelected && <Check className="w-4 h-4 text-crochet-primary shrink-0" />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
