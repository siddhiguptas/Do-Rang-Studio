"use client";

import React, { useState } from "react";
import { FAQItem, DepartmentType } from "@/types";
import { ChevronDown, Sparkles, MessageCircle, Flower2, Palette, Package } from "lucide-react";
import { useSiteSettings } from "@/components/providers/site-settings-provider";
import { createWhatsAppUrl } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FAQItem[] }) {
  const { whatsappNumber } = useSiteSettings();
  const [selectedDept, setSelectedDept] = useState<string>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredItems = items.filter((item) => {
    if (selectedDept === "all") return true;
    return item.department === selectedDept;
  });

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
      {/* Category Tabs */}
      <div className="flex items-center justify-center flex-wrap gap-2 text-xs">
        <button
          type="button"
          onClick={() => setSelectedDept("all")}
          className={`px-4 py-2 rounded-full font-semibold transition-all ${
            selectedDept === "all"
              ? "bg-brand-brown text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-brown border border-brand-sand"
          }`}
        >
          All Questions ({items.length})
        </button>
        <button
          type="button"
          onClick={() => setSelectedDept("crochet")}
          className={`px-4 py-2 rounded-full font-semibold transition-all inline-flex items-center gap-1.5 ${
            selectedDept === "crochet"
              ? "bg-crochet-primary text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-crochet-primary border border-brand-sand"
          }`}
        >
          <Flower2 className="w-3.5 h-3.5" />
          <span>Crochet Corner</span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedDept("art")}
          className={`px-4 py-2 rounded-full font-semibold transition-all inline-flex items-center gap-1.5 ${
            selectedDept === "art"
              ? "bg-art-primary text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-art-primary border border-brand-sand"
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Art Studio</span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedDept("other")}
          className={`px-4 py-2 rounded-full font-semibold transition-all inline-flex items-center gap-1.5 ${
            selectedDept === "other"
              ? "bg-brand-terracotta text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-terracotta border border-brand-sand"
          }`}
        >
          <Package className="w-3.5 h-3.5" />
          <span>Ordering & Delivery</span>
        </button>
      </div>

      {/* Accordion List */}
      {filteredItems.length === 0 ? (
        <div className="p-10 rounded-3xl bg-white border border-brand-sand text-center text-brand-muted text-xs">
          No questions found in this category.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const isOpen = !!openIds[item.id];

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-brand-sand overflow-hidden shadow-soft transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-brand-cream/30 transition-colors"
                >
                  <span className="font-serif text-sm sm:text-base font-bold text-brand-brown">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-brand-muted transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? "rotate-180 text-brand-terracotta" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-brand-muted leading-relaxed border-t border-brand-sand/50 bg-brand-cream/20 whitespace-pre-line animate-fadeIn">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* WhatsApp Support Card */}
      <div className="rounded-3xl bg-brand-cream/60 border border-brand-sand p-6 text-center space-y-3">
        <h4 className="font-serif text-base font-bold text-brand-brown">
          Have a question not answered here?
        </h4>
        <p className="text-xs text-brand-muted max-w-md mx-auto">
          We are always happy to help with custom size requests, gift wrapping, or estimated timelines.
        </p>
        <div>
          <a
            href={createWhatsAppUrl(whatsappNumber)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white text-xs font-bold hover:bg-[#20BA5C] transition-all shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat Directly on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
