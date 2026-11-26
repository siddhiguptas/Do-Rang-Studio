"use client";

import React, { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Category, ProductAvailability } from "@/types";
import { Flower2, Clock, ArrowUpDown, X, Tag } from "lucide-react";
import {
  StudioDropdown,
  StudioDropdownEntry,
} from "@/components/ui/studio-dropdown";

export interface CrochetFilterToolbarProps {
  categories: Category[];
  currentCategory?: string;
  currentAvailability?: ProductAvailability;
  currentSort?: string;
}

export function CrochetFilterToolbar({
  categories,
  currentCategory,
  currentAvailability,
  currentSort = "newest",
}: CrochetFilterToolbarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page");
    router.push(`/crochet?${params.toString()}`);
  };

  const handleClearAll = () => {
    router.push("/crochet");
  };

  const isHairCategoryActive = [
    "hair-accessories",
    "scrunchies",
    "headbands",
    "hairbands",
    "hair-clips",
    "clips",
    "cliffs",
    "hair-bows",
    "bun-covers",
    "bandanas",
    "floral-gajras",
  ].includes(currentCategory || "");

  const hasActiveFilters = Boolean(
    currentCategory || currentAvailability || (currentSort && currentSort !== "newest")
  );

  // Top-level categories (excluding subcategories & pipe cleaner)
  const topCategories = useMemo(
    () =>
      categories.filter(
        (cat) => !cat.slug.includes("pipe-cleaner") && !cat.parent_id && cat.slug !== "hair-accessories"
      ),
    [categories]
  );

  // Dropdown items hierarchy
  const categoryEntries: StudioDropdownEntry[] = useMemo(() => {
    return [
      { value: "all", label: "All Crochet Works" },
      ...topCategories.map((c) => ({ value: c.slug, label: c.name })),
      {
        group: "🌸 Hair Accessories & Styles",
        items: [
          { value: "hair-accessories", label: "All Hair Accessories" },
          { value: "scrunchies", label: "↳ Scrunchies", isSubItem: true },
          { value: "headbands", label: "↳ Headbands & Hairbands", isSubItem: true },
          { value: "hair-clips", label: "↳ Clips & Barrettes", isSubItem: true },
          { value: "hair-bows", label: "↳ Hair Bows", isSubItem: true },
          { value: "bun-covers", label: "↳ Bun Covers & Juda Nets", isSubItem: true },
          { value: "bandanas", label: "↳ Bandanas & Kerchiefs", isSubItem: true },
          { value: "floral-gajras", label: "↳ Floral Gajras", isSubItem: true },
        ],
      },
    ];
  }, [topCategories]);

  const availabilityEntries: StudioDropdownEntry[] = [
    { value: "all", label: "Any Availability" },
    { value: "ready_to_ship", label: "Ready to Ship" },
    { value: "made_to_order", label: "Made to Order" },
    { value: "one_of_a_kind", label: "One of a Kind" },
    { value: "commission_only", label: "Commission Only" },
  ];

  const sortEntries: StudioDropdownEntry[] = [
    { value: "newest", label: "Sort: Newest First" },
    { value: "price_asc", label: "Price: Low to High" },
    { value: "price_desc", label: "Price: High to Low" },
  ];

  return (
    <nav aria-label="Crochet categories and filters" className="space-y-3 sm:space-y-4 pt-1 sm:pt-2">
      {/* Category Pills Strip - Smooth horizontal scroll on mobile */}
      <div className="flex items-center sm:justify-center gap-1.5 sm:gap-2.5 overflow-x-auto no-scrollbar py-1">
        <button
          type="button"
          onClick={() => updateParam("category", null)}
          className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs active:scale-95 cursor-pointer shrink-0 ${
            !currentCategory
              ? "bg-crochet-primary text-white shadow-soft"
              : "bg-brand-creamLight border border-brand-border text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark"
          }`}
        >
          All Crochet Works
        </button>

        {topCategories.map((cat) => {
          const isSelected = currentCategory === cat.slug;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateParam("category", cat.slug)}
              className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs active:scale-95 cursor-pointer shrink-0 ${
                isSelected
                  ? "bg-crochet-primary text-white shadow-soft"
                  : "bg-brand-creamLight border border-brand-border text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark"
              }`}
            >
              {cat.name}
            </button>
          );
        })}

        {/* Main Hair Accessories Pill Button */}
        <button
          type="button"
          onClick={() => updateParam("category", "hair-accessories")}
          className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs active:scale-95 cursor-pointer inline-flex items-center gap-1.5 shrink-0 ${
            isHairCategoryActive
              ? "bg-crochet-primary text-white shadow-soft"
              : "bg-brand-creamLight border border-brand-border text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark"
          }`}
        >
          <span>🌸 Hair Accessories</span>
        </button>
      </div>

      {/* Elegant 3-Dropdown Filter Toolbar matching Image 2 */}
      <div className="flex items-center justify-start sm:justify-center gap-2 sm:gap-2.5 pt-1 sm:pt-2 pb-1 overflow-x-auto no-scrollbar">
        {/* Category & Style Dropdown */}
        <StudioDropdown
          value={currentCategory || "all"}
          onChange={(val) => updateParam("category", val)}
          entries={categoryEntries}
          placeholder="All Crochet Works"
          icon={<Tag className="w-3.5 h-3.5" />}
        />

        {/* Availability Dropdown */}
        <StudioDropdown
          value={currentAvailability || "all"}
          onChange={(val) => updateParam("availability", val)}
          entries={availabilityEntries}
          placeholder="Any Availability"
          icon={<Clock className="w-3.5 h-3.5" />}
        />

        {/* Sort Dropdown */}
        <StudioDropdown
          value={currentSort || "newest"}
          onChange={(val) => updateParam("sort", val)}
          entries={sortEntries}
          placeholder="Sort: Newest First"
          icon={<ArrowUpDown className="w-3.5 h-3.5" />}
        />

        {/* Clear Filters */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-1 text-xs text-brand-terracotta hover:underline px-2 py-1 cursor-pointer transition-colors whitespace-nowrap shrink-0"
            aria-label="Reset all filters"
          >
            <X className="w-3.5 h-3.5" /> Clear all
          </button>
        )}
      </div>
    </nav>
  );
}
