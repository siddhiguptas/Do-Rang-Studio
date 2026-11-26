import { getCategories, getFilteredProducts } from "@/features/products/queries";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Flower2, Sparkles, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";

export const revalidate = 60;

export interface CrochetPageProps {
  searchParams: {
    category?: string;
  };
}

export default async function CrochetCornerPage({ searchParams }: CrochetPageProps) {
  const selectedCategorySlug = searchParams.category;

  // Retrieve dynamic crochet categories & products from Supabase
  const [categories, result] = await Promise.all([
    getCategories("crochet"),
    getFilteredProducts({
      department: "crochet",
      categorySlug: selectedCategorySlug,
      pageSize: 24,
    }),
  ]);

  const { products, totalCount } = result;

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
  ].includes(selectedCategorySlug || "");

  const hairSubsections = [
    { label: "All Hair Accessories", slug: "hair-accessories" },
    { label: "Scrunchies", slug: "scrunchies" },
    { label: "Headbands & Hairbands", slug: "headbands" },
    { label: "Clips & Barrettes", slug: "hair-clips" },
    { label: "Hair Bows", slug: "hair-bows" },
    { label: "Bun Covers & Juda Nets", slug: "bun-covers" },
    { label: "Bandanas & Kerchiefs", slug: "bandanas" },
    { label: "Floral Gajras", slug: "floral-gajras" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-crochet-tint text-crochet-primary text-xs font-semibold border border-crochet-border shadow-xs">
          <Flower2 className="w-3.5 h-3.5" />
          <span>Handcrafted Yarn & Floral Stitches</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-brand-brown tracking-tight leading-tight">
          Crochet Corner
        </h1>

        <p className="font-accent text-2xl text-crochet-primary">
          Everlasting blooms, whimsical bags & cozy threads.
        </p>

        <p className="text-sm sm:text-base text-brand-muted leading-relaxed font-normal">
          Crafted with combed milk cotton yarn and flexible wire structures. From perpetual bouquets that never fade, to retro granny square phone slings, delicate floral hair clips, and adorable bag charms.
        </p>
      </div>

      {/* Dynamic Category Navigation Strip (Database-Driven) */}
      <div className="pt-2">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-1">
          <Link
            href="/crochet"
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs hover:scale-105 active:scale-95 ${
              !selectedCategorySlug
                ? "bg-crochet-primary text-white shadow-soft"
                : "bg-brand-creamLight border border-brand-border text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark"
            }`}
          >
            All Crochet Works
          </Link>

          {categories
            .filter((cat) => !cat.slug.includes("pipe-cleaner") && !cat.parent_id)
            .map((cat) => {
              const isSelected =
                selectedCategorySlug === cat.slug ||
                (cat.slug === "hair-accessories" && isHairCategoryActive);
            return (
              <Link
                key={cat.id}
                href={`/crochet?category=${cat.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs hover:scale-105 active:scale-95 ${
                  isSelected
                    ? "bg-crochet-primary text-white shadow-soft"
                    : "bg-brand-creamLight border border-brand-border text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>

        {/* Dedicated Hair Accessories Sub-sections Filter */}
        {isHairCategoryActive && (
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 pt-3 max-w-4xl mx-auto animate-in fade-in duration-300">
            <span className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider mr-1">
              Styles:
            </span>
            {hairSubsections.map((sub) => {
              const isSubSelected =
                (sub.slug === "hair-accessories" && selectedCategorySlug === "hair-accessories") ||
                selectedCategorySlug === sub.slug;
              return (
                <Link
                  key={sub.slug}
                  href={`/crochet?category=${sub.slug}`}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all shadow-2xs hover:scale-105 active:scale-95 ${
                    isSubSelected
                      ? "bg-crochet-primary text-white shadow-xs font-semibold"
                      : "bg-white/90 border border-crochet-border text-brand-brown hover:bg-crochet-tint"
                  }`}
                >
                  {sub.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="rounded-4xl border border-dashed border-crochet-border bg-crochet-tint/40 p-16 text-center max-w-lg mx-auto shadow-xs">
          <Flower2 className="w-12 h-12 text-crochet-primary mx-auto mb-4 opacity-60" />
          <h3 className="font-serif text-xl font-bold text-brand-brown">
            No crochet creations currently listed in this category
          </h3>
          <p className="text-xs text-brand-muted mt-2 leading-relaxed">
            New handmade blooms and bags are crafted regularly in our studio. You can also request a bespoke crochet creation tailored to your colors!
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/crochet"
              className="px-5 py-2.5 rounded-full bg-crochet-primary text-white text-xs font-semibold hover:bg-[#68765A] transition-colors"
            >
              View All Crochet
            </Link>
            <Link
              href="/commissions?dept=crochet"
              className="px-5 py-2.5 rounded-full bg-white border border-brand-border text-xs font-semibold text-brand-brown hover:bg-brand-creamDark transition-colors"
            >
              Request Custom Bouquet
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-6 flex items-center justify-between text-xs text-brand-muted">
            <span>
              Showing <strong className="text-brand-brown">{products.length}</strong> of{" "}
              <strong className="text-brand-brown">{totalCount}</strong> crochet pieces
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showDepartmentBadge={false}
              />
            ))}
          </div>
        </div>
      )}

      {/* Custom Crochet Commissions Banner */}
      <div className="mt-16 rounded-3xl bg-crochet-tint border border-crochet-border p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-accent text-xl text-crochet-primary block">
            Custom Yarn Creations
          </span>
          <h3 className="font-serif text-2xl font-bold text-brand-brown mt-0.5">
            Planning a Wedding Bouquet or Unique Bag?
          </h3>
          <p className="text-xs sm:text-sm text-brand-muted mt-1 max-w-xl">
            Choose your flower types, wrap style, and exact color palette. We stitch each stem with patience.
          </p>
        </div>
        <Link
          href="/commissions?dept=crochet"
          className="px-6 py-3 rounded-full bg-crochet-primary text-white text-xs font-semibold hover:bg-[#68765A] transition-colors shadow-soft whitespace-nowrap inline-flex items-center gap-1.5"
        >
          Request Custom Bouquet <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
