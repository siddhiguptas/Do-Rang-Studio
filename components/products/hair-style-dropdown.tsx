"use client";

import { useRouter } from "next/navigation";

export interface HairStyleDropdownProps {
  selectedCategory?: string;
  basePath?: string;
}

export function HairStyleDropdown({
  selectedCategory,
  basePath = "/crochet",
}: HairStyleDropdownProps) {
  const router = useRouter();

  const styles = [
    { label: "All Hair Styles", slug: "hair-accessories" },
    { label: "Scrunchies", slug: "scrunchies" },
    { label: "Headbands & Hairbands", slug: "headbands" },
    { label: "Clips & Barrettes", slug: "hair-clips" },
    { label: "Hair Bows", slug: "hair-bows" },
    { label: "Bun Covers & Juda Nets", slug: "bun-covers" },
    { label: "Bandanas & Kerchiefs", slug: "bandanas" },
    { label: "Floral Gajras", slug: "floral-gajras" },
  ];

  const currentVal = styles.some((s) => s.slug === selectedCategory)
    ? selectedCategory
    : "hair-accessories";

  return (
    <div className="flex items-center justify-center pt-3 animate-in fade-in duration-200">
      <select
        value={currentVal}
        onChange={(e) => router.push(`${basePath}?category=${e.target.value}`)}
        className="px-4 py-2 rounded-xl border border-brand-border bg-white text-xs font-semibold text-brand-brown focus:outline-none shadow-xs cursor-pointer hover:border-crochet-primary transition-colors"
      >
        {styles.map((s) => (
          <option key={s.slug} value={s.slug}>
            {s.label}
          </option>
        ))}
      </select>
    </div>
  );
}
