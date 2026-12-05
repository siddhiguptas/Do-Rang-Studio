import { Metadata } from "next";
import { getCategories, getFilteredProducts } from "@/features/products/queries";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeader } from "@/components/ui/section-header";
import { Palette, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/lib/config/brand";

export const revalidate = 60;

export interface ArtPageProps {
  searchParams: {
    category?: string;
  };
}

export async function generateMetadata({ searchParams }: ArtPageProps): Promise<Metadata> {
  const categorySlug = searchParams.category;

  const pageTitle = categorySlug
    ? `Handmade ${categorySlug.replace(/-/g, " ")} | Art Studio & Lippan Art`
    : "Art Studio — Charcoal Portraits, Pichwai & Traditional Lippan Art | Do Rang Studio";
  const pageDesc =
    "Soulful hand-drawn monochrome portraits, Kutch mud & mirror relief art, sacred Pichwai devotional paintings, and meditative mandalas created in India.";

  const canonicalUrl = `https://dorangstudio.in/art${
    categorySlug ? `?category=${categorySlug}` : ""
  }`;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: [
      "charcoal portrait sketch",
      "custom pencil portrait",
      "lippan art",
      "mud mirror art",
      "pichwai painting",
      "mandala art",
      "Do Rang Studio",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${pageTitle} | ${BRAND_CONFIG.defaultBrandName}`,
      description: pageDesc,
      url: canonicalUrl,
      siteName: BRAND_CONFIG.defaultBrandName,
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | ${BRAND_CONFIG.defaultBrandName}`,
      description: pageDesc,
    },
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

  // Structured Data (JSON-LD) for SEO
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Art Studio & Lippan Collection — Do Rang Studio",
    numberOfItems: products.length,
    itemListElement: products.map((product, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        image: product.images?.[0]?.image_url || "https://dorangstudio.in/og-image.jpg",
        offers: {
          "@type": "Offer",
          price: product.price,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://dorangstudio.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Art Studio",
        item: "https://dorangstudio.in/art",
      },
    ],
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16 space-y-6 sm:space-y-10">
      {/* Structured Data Script for Google Search Indexing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-art-tint text-brand-terracotta text-xs font-semibold border border-art-border shadow-xs">
          <Palette className="w-3.5 h-3.5" />
          <span>Fine Art, Portraits & Lippan Studio</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-brand-brown tracking-tight leading-tight">
          Art Studio
        </h1>

        <p className="font-accent text-xl sm:text-2xl text-brand-terracotta">
          Soulful portraits, sacred Pichwai & meditative mandalas.
        </p>

        <p className="text-xs sm:text-base text-brand-muted leading-relaxed font-normal max-w-2xl mx-auto">
          Drawn by hand on archival paper. Capturing likeness, gaze, and heritage through graphite, vine charcoal, acrylics, and gold leaf. Some pieces are available for immediate purchase, while others are displayed as portfolio inspirations for custom commissions.
        </p>
      </div>

      {/* Dynamic Category Navigation Strip */}
      <nav aria-label="Art studio categories" className="pt-2">
        <div className="flex items-center justify-start sm:justify-center sm:flex-wrap gap-2 sm:gap-2.5 py-1 overflow-x-auto sm:overflow-visible no-scrollbar px-4 sm:px-0">
          <Link
            href="/art"
            className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs active:scale-95 shrink-0 ${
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
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs active:scale-95 shrink-0 ${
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
      </nav>

      {/* Art Portfolio Gallery Grid */}
      {products.length === 0 ? (
        <div className="rounded-3xl sm:rounded-4xl border border-dashed border-art-border bg-art-tint/40 p-8 sm:p-16 text-center max-w-lg mx-auto shadow-xs">
          <Palette className="w-10 sm:w-12 h-10 sm:h-12 text-brand-terracotta mx-auto mb-4 opacity-60" />
          <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-brown">
            No artworks currently listed in this category
          </h3>
          <p className="text-xs text-brand-muted mt-2 leading-relaxed">
            Our artist is continuously creating at the easel. You can commission a portrait from your treasured personal photographs!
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
              Commission a Custom Portrait
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <div className="mb-4 sm:mb-6 flex items-center justify-between text-xs text-brand-muted">
            <span>
              Showing <strong className="text-brand-brown">{products.length}</strong> of{" "}
              <strong className="text-brand-brown">{totalCount}</strong> artworks
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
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
    </main>
  );
}
