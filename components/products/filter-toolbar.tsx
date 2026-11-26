"use client";

import React, { useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Category, DepartmentType, ProductAvailability } from "@/types";
import {
  Search,
  SlidersHorizontal,
  X,
  ArrowUpDown,
  Flower2,
  Palette,
  Sparkles,
  Tag,
  Clock,
} from "lucide-react";
import {
  StudioDropdown,
  StudioDropdownEntry,
} from "@/components/ui/studio-dropdown";

export interface FilterToolbarProps {
  categories: Category[];
  currentDepartment?: DepartmentType;
  currentCategory?: string;
  currentAvailability?: ProductAvailability;
  currentSort?: string;
  currentSearch?: string;
}

export const HAIR_ACCESSORIES_SUBSECTIONS = [
  { label: "All Hair Accessories", slug: "hair-accessories" },
  { label: "Scrunchies", slug: "scrunchies" },
  { label: "Headbands & Hairbands", slug: "headbands" },
  { label: "Clips & Barrettes", slug: "hair-clips" },
  { label: "Hair Bows", slug: "hair-bows" },
  { label: "Bun Covers & Juda Nets", slug: "bun-covers" },
  { label: "Bandanas & Kerchiefs", slug: "bandanas" },
  { label: "Floral Gajras", slug: "floral-gajras" },
];

export function FilterToolbar({
  categories,
  currentDepartment,
  currentCategory,
  currentAvailability,
  currentSort = "newest",
  currentSearch = "",
}: FilterToolbarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(currentSearch);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.delete("page"); // reset to page 1 on filter change
    router.push(`/shop?${params.toString()}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateParam("q", search.trim() ? search.trim() : null);
  };

  const handleClearAll = () => {
    setSearch("");
    router.push("/shop");
  };

  const hasActiveFilters = Boolean(
    currentDepartment ||
      currentCategory ||
      currentAvailability ||
      currentSearch ||
      currentSort !== "newest"
  );

  const setDepartmentOrCraft = (dept: string | null, cat: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (dept) params.set("department", dept);
    else params.delete("department");
    if (cat) params.set("category", cat);
    else params.delete("category");
    params.delete("page");
    router.push(`/shop?${params.toString()}`);
  };

  const isPipeCleanerActive =
    currentDepartment === "pipecleaner" || currentCategory === "pipe-cleaner-crafts";
  const isCrochetActive = currentDepartment === "crochet" && !isPipeCleanerActive;
  const isArtActive = currentDepartment === "art";
  const isAllActive = !currentDepartment && !isPipeCleanerActive;

  // Selected value resolver for shared categories on "All Works"
  const selectedCategoryValue = useMemo(() => {
    if (!currentCategory || currentCategory === "all") return "all";
    if (isAllActive) {
      if (
        ["keychains", "keychains-and-charms", "pipe-cleaner-keychains-charms"].includes(
          currentCategory
        )
      ) {
        return "keychains";
      }
      if (
        [
          "bouquets",
          "flowers",
          "crochet-flowers-and-bouquets",
          "pipe-cleaner-flower-bouquets",
        ].includes(currentCategory)
      ) {
        return "bouquets";
      }
      if (["home-decor", "pipe-cleaner-home-decor"].includes(currentCategory)) {
        return "home-decor";
      }
      if (
        [
          "festive-decor",
          "pipe-cleaner-diyas-festive-decor",
          "diyas-festive-decor",
          "festive-and-decorative-art",
        ].includes(currentCategory)
      ) {
        return "festive-decor";
      }
      if (
        [
          "wearables",
          "wearable-accessories",
          "pipe-cleaner-wearable-accessories",
        ].includes(currentCategory)
      ) {
        return "wearables";
      }
    }
    return currentCategory;
  }, [currentCategory, isAllActive]);

  // Clean categorized lists per department without duplication
  const crochetCategories = useMemo(
    () => categories.filter((c) => c.department === "crochet" && c.slug !== "pipe-cleaner-crafts"),
    [categories]
  );

  const pipeCleanerCategories = useMemo(
    () => categories.filter((c) => c.department === "pipecleaner"),
    [categories]
  );

  const artCategories = useMemo(
    () => categories.filter((c) => c.department === "art"),
    [categories]
  );

  // Build entries for the Category StudioDropdown
  const categoryEntries: StudioDropdownEntry[] = useMemo(() => {
    if (isAllActive) {
      return [
        { value: "all", label: "All Categories" },
        {
          group: "✨ Shared Across Crafts",
          items: [
            { value: "keychains", label: "Keychains & Charms" },
            { value: "bouquets", label: "Flower Bouquets" },
            { value: "home-decor", label: "Home Décor" },
            { value: "festive-decor", label: "Festive & Sacred Décor" },
            { value: "wearables", label: "Wearable Accessories & Jewellery" },
          ],
        },
        {
          group: "🧶 Crochet Corner",
          items: [
            { value: "mini-bags-and-phone-pouches", label: "Mini Bags and Phone Pouches" },
            { value: "hair-accessories", label: "Hair Accessories (All Styles)" },
            { value: "scrunchies", label: "↳ Scrunchies", isSubItem: true },
            { value: "headbands", label: "↳ Headbands & Hairbands", isSubItem: true },
            { value: "hair-clips", label: "↳ Clips & Barrettes", isSubItem: true },
            { value: "hair-bows", label: "↳ Hair Bows", isSubItem: true },
            { value: "bun-covers", label: "↳ Bun Covers & Juda Nets", isSubItem: true },
            { value: "bandanas", label: "↳ Bandanas & Kerchiefs", isSubItem: true },
            { value: "floral-gajras", label: "↳ Floral Gajras", isSubItem: true },
            { value: "crochet-jewellery", label: "Crochet Jewellery" },
            { value: "mini-creations", label: "Mini Creations" },
            { value: "other-crochet-creations", label: "Other Crochet Creations" },
          ],
        },
        {
          group: "✨ Pipe Cleaner Crafts",
          items: [
            { value: "pipe-cleaner-flower-pots-planters", label: "Flower Pots & Planters" },
            { value: "pipe-cleaner-diyas-festive-decor", label: "Diyas & Festive Décor" },
            { value: "pipe-cleaner-wearable-accessories", label: "Wearable Accessories" },
          ],
        },
        {
          group: "🎨 Art Studio & Lippan",
          items: [
            { value: "pencil-and-charcoal-portraits", label: "Pencil & Charcoal Portraits" },
            { value: "detailed-eye-sketches", label: "Detailed Eye Sketches" },
            { value: "paintings-and-illustrations", label: "Paintings & Illustrations" },
            { value: "mandala-art", label: "Mandala Art" },
            { value: "lippan-art", label: "Lippan Art & Mirror Work" },
            { value: "devotional-and-traditional-art", label: "Devotional & Traditional Art" },
            { value: "customized-portraits", label: "Customized Portraits" },
            { value: "other-art-forms", label: "Other Art Forms" },
          ],
        },
      ];
    }

    if (isCrochetActive) {
      const topLevelCrochet = crochetCategories
        .filter((cat) => !cat.parent_id && cat.slug !== "hair-accessories")
        .map((cat) => ({ value: cat.slug, label: cat.name }));

      return [
        { value: "all", label: "All Crochet Works" },
        ...topLevelCrochet,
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
    }

    if (isPipeCleanerActive) {
      return [
        { value: "all", label: "All Pipe Cleaner Works" },
        ...(pipeCleanerCategories.length > 0
          ? pipeCleanerCategories.map((cat) => ({ value: cat.slug, label: cat.name }))
          : [
              { value: "pipe-cleaner-flower-bouquets", label: "Flower Bouquets" },
              { value: "pipe-cleaner-keychains-charms", label: "Keychains & Charms" },
              { value: "pipe-cleaner-diyas-festive-decor", label: "Diyas & Festive Décor" },
              { value: "pipe-cleaner-flower-pots-planters", label: "Flower Pots & Planters" },
              { value: "pipe-cleaner-home-decor", label: "Home Décor" },
              { value: "pipe-cleaner-wearable-accessories", label: "Wearable Accessories" },
            ]),
      ];
    }

    if (isArtActive) {
      return [
        { value: "all", label: "All Art Studio Works" },
        ...artCategories.map((cat) => ({ value: cat.slug, label: cat.name })),
      ];
    }

    return [{ value: "all", label: "All Categories" }];
  }, [
    isAllActive,
    isCrochetActive,
    isPipeCleanerActive,
    isArtActive,
    crochetCategories,
    pipeCleanerCategories,
    artCategories,
  ]);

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
    <div className="space-y-4 mb-10">
      {/* Top Search & Primary Department Tabs */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Department Pills */}
        <div className="inline-flex p-1.5 rounded-full bg-brand-creamDark border border-brand-border self-start md:self-auto overflow-x-auto max-w-full">
          <button
            onClick={() => setDepartmentOrCraft(null, null)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              isAllActive
                ? "bg-brand-brown text-white shadow-xs"
                : "text-brand-muted hover:text-brand-brown"
            }`}
          >
            All Works
          </button>
          <button
            onClick={() => setDepartmentOrCraft("crochet", null)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
              isCrochetActive
                ? "bg-crochet-primary text-white shadow-xs"
                : "text-brand-muted hover:text-crochet-primary"
            }`}
          >
            <Flower2 className="w-3.5 h-3.5" />
            <span>Crochet Corner</span>
          </button>
          <button
            onClick={() => setDepartmentOrCraft("pipecleaner", null)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
              isPipeCleanerActive
                ? "bg-[#D99A45] text-white shadow-xs"
                : "text-brand-muted hover:text-[#D99A45]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pipe Cleaner Crafts</span>
          </button>
          <button
            onClick={() => setDepartmentOrCraft("art", null)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer ${
              isArtActive
                ? "bg-art-primary text-white shadow-xs"
                : "text-brand-muted hover:text-art-primary"
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Art Studio & Lippan</span>
          </button>
        </div>

        {/* Search Bar & Mobile Filter Trigger */}
        <div className="flex items-center gap-2">
          <form onSubmit={handleSearchSubmit} className="relative flex-1 sm:w-64">
            <input
              type="text"
              placeholder="Search flowers, portraits, bags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-full border border-brand-border bg-white text-xs text-brand-brown placeholder:text-brand-muted/70 focus:outline-none focus:ring-1 focus:ring-brand-brown shadow-xs"
            />
            <Search className="w-3.5 h-3.5 text-brand-muted absolute left-3 top-1/2 -translate-y-1/2" />
          </form>

          <button
            onClick={() => setIsMobileFiltersOpen(!isMobileFiltersOpen)}
            className="md:hidden p-2 rounded-full bg-brand-creamDark border border-brand-border text-brand-brown"
            aria-label="Toggle filters"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Secondary Dynamic Filter Strip (Desktop & Mobile Drawer) */}
      <div
        className={`${
          isMobileFiltersOpen ? "block" : "hidden"
        } md:flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-brand-borderLight`}
      >
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Studio Category Dropdown */}
          <StudioDropdown
            value={selectedCategoryValue}
            onChange={(val) => updateParam("category", val)}
            entries={categoryEntries}
            placeholder={
              isCrochetActive
                ? "All Crochet Works"
                : isPipeCleanerActive
                ? "All Pipe Cleaner Works"
                : isArtActive
                ? "All Art Studio Works"
                : "All Categories"
            }
            icon={<Tag className="w-3.5 h-3.5" />}
          />

          {/* Studio Availability Dropdown */}
          <StudioDropdown
            value={currentAvailability || "all"}
            onChange={(val) => updateParam("availability", val)}
            entries={availabilityEntries}
            placeholder="Any Availability"
            icon={<Clock className="w-3.5 h-3.5" />}
          />

          {/* Studio Sort Dropdown */}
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
              onClick={handleClearAll}
              className="inline-flex items-center gap-1 text-xs text-brand-terracotta hover:underline px-2 py-1 cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" /> Clear all
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
