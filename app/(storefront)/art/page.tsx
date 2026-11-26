import { getCategories, getFilteredProducts } from "@/features/products/queries";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeader } from "@/components/ui/section-header";
import { Palette, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export const revalidate = 60;

export interface ArtPageProps {
  searchParams: {
    category?: string;
  };
}

export default async function ArtStudioPage({ searchParams }: ArtPageProps) {
  const selectedCategorySlug = searchParams.category;

  // Retrieve dynamic art categories & products from Supabase
  const [categories, result] = await Promise.all([
    getCategories("art"),
    getFilteredProducts({
      department: "art",
      categorySlug: selectedCategorySlug,
      pageSize: 24,
    }),
  ]);

  const { products, totalCount } = result;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-art-tint text-brand-terracotta text-xs font-semibold border border-art-border shadow-xs">
          <Palette className="w-3.5 h-3.5" />
          <span>The Daughter&apos;s (Beti&apos;s) Fine Art Wing</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl font-bold text-brand-brown tracking-tight leading-tight">
          Art Studio
        </h1>

        <p className="font-accent text-2xl text-brand-terracotta">
          Soulful portraits, sacred Pichwai & meditative mandalas.
        </p>

        <p className="text-sm sm:text-base text-brand-muted leading-relaxed font-normal">
          Drawn by hand on archival paper. Capturing likeness, gaze, and heritage through graphite, vine charcoal, acrylics, and gold leaf. Some pieces are available for immediate purchase, while others are displayed as portfolio inspirations for custom commissions.
        </p>
      </div>

      {/* Dynamic Category Navigation Strip (Database-Driven) */}
      <div className="pt-2">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-1">
          <Link
            href="/art"
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs hover:scale-105 active:scale-95 ${
              !selectedCategorySlug
                ? "bg-brand-brown text-white shadow-soft"
                : "bg-brand-creamLight border border-brand-border text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark"
            }`}
          >
            All Artworks
          </Link>

          {categories.map((cat) => {
            const isSelected = selectedCategorySlug === cat.slug;
            return (
              <Link
                key={cat.id}
                href={`/art?category=${cat.slug}`}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs hover:scale-105 active:scale-95 ${
                  isSelected
                    ? "bg-brand-brown text-white shadow-soft"
                    : "bg-brand-creamLight border border-brand-border text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Art Portfolio Gallery Grid */}
      {products.length === 0 ? (
        <div className="rounded-4xl border border-dashed border-art-border bg-art-tint/40 p-16 text-center max-w-lg mx-auto shadow-xs">
          <Palette className="w-12 h-12 text-brand-terracotta mx-auto mb-4 opacity-60" />
          <h3 className="font-serif text-xl font-bold text-brand-brown">
            No artworks currently listed in this category
          </h3>
          <p className="text-xs text-brand-muted mt-2 leading-relaxed">
            The mother is continuously drawing at her easel. You can commission a portrait from your treasured personal photographs!
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/art"
              className="px-5 py-2.5 rounded-full bg-brand-brown text-white text-xs font-semibold hover:bg-black transition-colors"
            >
              View All Artworks
            </Link>
            <Link
              href="/commissions?dept=art"
              className="px-5 py-2.5 rounded-full bg-white border border-brand-border text-xs font-semibold text-brand-brown hover:bg-brand-creamDark transition-colors"
            >
              Commission a Portrait
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-6 flex items-center justify-between text-xs text-brand-muted">
            <span>
              Showing <strong className="text-brand-brown">{products.length}</strong> of{" "}
              <strong className="text-brand-brown">{totalCount}</strong> artistic creations
            </span>
            <span className="text-[11px] italic text-brand-muted/80">
              *Includes original pieces & commission inspirations
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                aspectRatio="portrait"
                showDepartmentBadge={false}
              />
            ))}
          </div>
        </div>
      )}

      {/* Custom Portrait Commissions Banner */}
      <div className="mt-16 rounded-3xl bg-art-tint border border-art-border p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="font-accent text-xl text-brand-terracotta block">
            Bespoke Portraiture
          </span>
          <h3 className="font-serif text-2xl font-bold text-brand-brown mt-0.5">
            Turn a Family Photograph into a Lifelong Charcoal Memory
          </h3>
          <p className="text-xs sm:text-sm text-brand-muted mt-1 max-w-xl">
            Ideal for anniversaries, birthdays, memorials, and celebratory milestones. Drawn on 250gsm Fabriano archival paper.
          </p>
        </div>
        <Link
          href="/commissions?dept=art"
          className="px-6 py-3 rounded-full bg-brand-brown text-white text-xs font-semibold hover:bg-black transition-colors shadow-soft whitespace-nowrap inline-flex items-center gap-1.5"
        >
          Commission a Portrait <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
