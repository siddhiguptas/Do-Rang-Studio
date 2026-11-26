import { getFilteredProducts, getCategories } from "@/features/products/queries";
import { ProductCard } from "@/components/products/product-card";
import { FilterToolbar } from "@/components/products/filter-toolbar";
import { SectionHeader } from "@/components/ui/section-header";
import { DepartmentType, ProductAvailability } from "@/types";
import Link from "next/link";
import { Sparkles, ArrowLeft, ArrowRight } from "lucide-react";

export const revalidate = 60;

export interface ShopPageProps {
  searchParams: {
    department?: DepartmentType;
    category?: string;
    availability?: ProductAvailability;
    q?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: "newest" | "price_asc" | "price_desc";
    page?: string;
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const currentPage = parseInt(searchParams.page || "1", 10);
  const minPriceNum = searchParams.minPrice ? parseFloat(searchParams.minPrice) : undefined;
  const maxPriceNum = searchParams.maxPrice ? parseFloat(searchParams.maxPrice) : undefined;

  // Fetch categories (all, for rich client filtering) and paginated products concurrently
  const [categories, result] = await Promise.all([
    getCategories(),
    getFilteredProducts({
      department: searchParams.department,
      categorySlug: searchParams.category,
      availability: searchParams.availability,
      searchQuery: searchParams.q,
      minPrice: minPriceNum,
      maxPrice: maxPriceNum,
      sortBy: searchParams.sort || "newest",
      page: currentPage,
      pageSize: 12,
    }),
  ]);

  const { products, totalCount, totalPages } = result;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Page Heading */}
      <SectionHeader
        eyebrow="The Full Handmade Collection"
        title="Explore All Studio Creations"
        subtitle="Browse across everlasting crochet bouquets, phone slings, fine charcoal portraits, and sacred traditional art. Every piece is handmade in India."
      />

      {/* Filter Toolbar */}
      <FilterToolbar
        categories={categories}
        currentDepartment={searchParams.department}
        currentCategory={searchParams.category}
        currentAvailability={searchParams.availability}
        currentSort={searchParams.sort}
        currentSearch={searchParams.q}
      />

      {/* Results Count Strip */}
      <div className="mb-6 flex items-center justify-between text-xs text-brand-muted">
        <span>
          Showing <strong className="text-brand-brown">{products.length}</strong> of{" "}
          <strong className="text-brand-brown">{totalCount}</strong> handmade creations
        </span>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="rounded-4xl border border-dashed border-brand-border bg-brand-creamLight p-16 text-center max-w-lg mx-auto shadow-xs">
          <div className="w-12 h-12 rounded-full bg-brand-creamDark border border-brand-border mx-auto flex items-center justify-center text-brand-terracotta mb-4">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-xl font-bold text-brand-brown">
            No creations match your filter
          </h3>
          <p className="text-xs text-brand-muted mt-2 leading-relaxed">
            Try adjusting your category, availability, or search query. We also accept custom bespoke requests!
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/shop"
              className="px-5 py-2.5 rounded-full bg-brand-brown text-white text-xs font-semibold hover:bg-black transition-colors"
            >
              Reset Filters
            </Link>
            <Link
              href="/commissions"
              className="px-5 py-2.5 rounded-full bg-brand-creamDark border border-brand-border text-xs font-semibold text-brand-brown hover:bg-brand-cream transition-colors"
            >
              Request Custom Creation
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-16 pt-8 border-t border-brand-borderLight flex items-center justify-center gap-3">
          {currentPage > 1 && (
            <Link
              href={`/shop?${new URLSearchParams({
                ...searchParams,
                page: String(currentPage - 1),
              }).toString()}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-brand-border bg-white text-xs font-semibold text-brand-brown hover:bg-brand-creamDark transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Previous
            </Link>
          )}

          <span className="text-xs text-brand-muted px-3">
            Page {currentPage} of {totalPages}
          </span>

          {currentPage < totalPages && (
            <Link
              href={`/shop?${new URLSearchParams({
                ...searchParams,
                page: String(currentPage + 1),
              }).toString()}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-brand-border bg-white text-xs font-semibold text-brand-brown hover:bg-brand-creamDark transition-colors"
            >
              Next <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
