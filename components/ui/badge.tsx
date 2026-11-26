import * as React from "react";
import { cn } from "@/lib/utils";
import { ProductAvailability } from "@/types";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "default"
    | "crochet"
    | "art"
    | "terracotta"
    | "yellow"
    | "pink"
    | "warm"
    | "ready_to_ship"
    | "made_to_order"
    | "one_of_a_kind"
    | "commission_only"
    | "sold_out";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-brand-creamDark text-brand-muted border-brand-border",
    crochet: "bg-crochet-tint text-crochet-primary border-crochet-border font-medium",
    art: "bg-art-tint text-brand-brown border-art-border font-medium",
    terracotta: "bg-[#F7ECE6] text-brand-terracotta border-[#ECD5C8]",
    warm: "bg-[#F7ECE6] text-brand-terracotta border-[#ECD5C8]",
    yellow: "bg-[#FCF7EB] text-brand-yellowDark border-[#F4E3BF]",
    pink: "bg-[#FAF0F1] text-brand-pinkDark border-[#F0D5D7]",
    ready_to_ship: "bg-emerald-50 text-emerald-800 border-emerald-200",
    made_to_order: "bg-[#F2F5ED] text-crochet-primary border-[#D6DFCD]",
    one_of_a_kind: "bg-[#FCF7EB] text-amber-900 border-amber-200",
    commission_only: "bg-[#FAF0F1] text-brand-pinkDark border-[#F0D5D7]",
    sold_out: "bg-gray-100 text-gray-500 border-gray-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] tracking-wide border transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export function formatAvailabilityLabel(availability: ProductAvailability): string {
  switch (availability) {
    case "ready_to_ship":
      return "Ready to Ship";
    case "made_to_order":
      return "Made to Order";
    case "one_of_a_kind":
      return "One of a Kind";
    case "commission_only":
      return "Commission Only";
    case "sold_out":
      return "Sold Out";
  }
}
