"use client";

import React, { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Category, ProductAvailability } from "@/types";
import { Clock, ArrowUpDown, X, Sparkles } from "lucide-react";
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

  // Sub-category / Style options (Only populated when viewing a category with multiple sub-styles)
  const subCategoryOptions: StudioDropdownEntry[] = useMemo(() => {
    if (isHairCategoryActive) {
      return [
        { value: "hair-accessories", label: "All Hair Styles" },
        { value: "scrunchies", label: "Scrunchies" },
        { value: "headbands", label: "Headbands & Hairbands" },
        { value: "hair-clips", label: "Clips & Barrettes" },
        { value: "hair-bows", label: "Hair Bows" },
        { value: "bun-covers", label: "Bun Covers & Juda Nets" },
        { value: "bandanas", label: "Bandanas & Kerchiefs" },
        { value: "floral-gajras", label: "Floral Gajras" },
      ];
    }

    // Dynamic support for any future parent category with children
    if (currentCategory) {
      const parentCat = categories.find((c) => c.slug === currentCategory);
      if (parentCat) {
        const childCats = categories.filter((c) => c.parent_id === parentCat.id);
        if (childCats.length > 0) {
          return [
            { value: parentCat.slug, label: `All ${parentCat.name}` },
            ...childCats.map((c) => ({ value: c.slug, label: c.name })),
          ];
        }
      }
    }

    return [];
  }, [isHairCategoryActive, currentCategory, categories]);

  const hasSubOptions = subCategoryOptions.length > 0;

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
      {/* Category Pills Strip - Cleanly wrapped on desktop, smooth touch swipe starting from left on mobile */}
      <div className="flex items-center justify-start sm:justify-center sm:flex-wrap gap-1.5 sm:gap-2.5 overflow-x-auto sm:overflow-visible no-scrollbar py-1 px-4 sm:px-0">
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

      {/* Filter Toolbar (Aligned & Centered) */}
      <div className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3 pt-2 pb-1">
        {/* Sub-styles Dropdown - ONLY VISIBLE when selecting Hair Accessories or a category with sub-options */}
        {hasSubOptions && (
          <div className="animate-in fade-in zoom-in-95 duration-200">
            <StudioDropdown
              value={currentCategory || "hair-accessories"}
              onChange={(val) => updateParam("category", val)}
              entries={subCategoryOptions}
              placeholder="All Hair Styles"
              icon={<Sparkles className="w-3.5 h-3.5 text-crochet-primary" />}
            />
          </div>
        )}

        {/* Availability Dropdown - ALWAYS VISIBLE */}
        <StudioDropdown
          value={currentAvailability || "all"}
          onChange={(val) => updateParam("availability", val)}
          entries={availabilityEntries}
          placeholder="Any Availability"
          icon={<Clock className="w-3.5 h-3.5" />}
        />

        {/* Sort Dropdown - ALWAYS VISIBLE */}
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
            className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-brand-border/60 bg-white/70 hover:bg-white text-xs font-medium text-brand-terracotta hover:text-brand-brown transition-all cursor-pointer shadow-xs whitespace-nowrap active:scale-95"
            aria-label="Reset all filters"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear all</span>
          </button>
        )}
      </div>
    </nav>
  );
}
