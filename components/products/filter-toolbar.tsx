"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Category, DepartmentType, ProductAvailability } from "@/types";
import { Search, SlidersHorizontal, X, ArrowUpDown, Flower2, Palette, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface FilterToolbarProps {
  categories: Category[];
  currentDepartment?: DepartmentType;
  currentCategory?: string;
  currentAvailability?: ProductAvailability;
  currentSort?: string;
  currentSearch?: string;
}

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
    currentDepartment || currentCategory || currentAvailability || currentSearch || currentSort !== "newest"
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

  const isPipeCleanerActive = currentDepartment === "pipecleaner" || currentCategory === "pipe-cleaner-crafts";
  const isCrochetActive = currentDepartment === "crochet" && !isPipeCleanerActive;
  const isArtActive = currentDepartment === "art";
  const isAllActive = !currentDepartment && !isPipeCleanerActive;

  const departmentCategories = currentDepartment
    ? categories.filter((c) => c.department === currentDepartment)
    : categories;

  return (
    <div className="space-y-4 mb-10">
      {/* Top Search & Primary Department Tabs */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Department Pills */}
        <div className="inline-flex p-1.5 rounded-full bg-brand-creamDark border border-brand-border self-start md:self-auto overflow-x-auto max-w-full">
          <button
            onClick={() => setDepartmentOrCraft(null, null)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
              isAllActive
                ? "bg-brand-brown text-white shadow-xs"
                : "text-brand-muted hover:text-brand-brown"
            }`}
          >
            All Works
          </button>
          <button
            onClick={() => setDepartmentOrCraft("crochet", null)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap inline-flex items-center gap-1.5 ${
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
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap inline-flex items-center gap-1.5 ${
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
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap inline-flex items-center gap-1.5 ${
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
              className="w-full pl-9 pr-4 py-2 rounded-full border border-brand-border bg-white text-xs text-brand-brown placeholder:text-brand-muted/70 focus:outline-none focus:ring-1 focus:ring-brand-brown"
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
          {/* Dynamic Categories Dropdown */}
          <select
            value={currentCategory || "all"}
            onChange={(e) => updateParam("category", e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-brand-border bg-white text-xs text-brand-brown focus:outline-none"
          >
            <option value="all">All Categories</option>
            {departmentCategories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* Availability Filter */}
          <select
            value={currentAvailability || "all"}
            onChange={(e) => updateParam("availability", e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-brand-border bg-white text-xs text-brand-brown focus:outline-none"
          >
            <option value="all">Any Availability</option>
            <option value="ready_to_ship">Ready to Ship</option>
            <option value="made_to_order">Made to Order</option>
            <option value="one_of_a_kind">One of a Kind</option>
            <option value="commission_only">Commission Only</option>
          </select>

          {/* Sort Order */}
          <select
            value={currentSort}
            onChange={(e) => updateParam("sort", e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-brand-border bg-white text-xs text-brand-brown focus:outline-none"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={handleClearAll}
              className="inline-flex items-center gap-1 text-xs text-brand-terracotta hover:underline px-2 py-1"
            >
              <X className="w-3 h-3" /> Clear all
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
