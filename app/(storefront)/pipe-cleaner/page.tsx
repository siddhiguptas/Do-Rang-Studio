import { Metadata } from "next";
import { getCategories, getFilteredProducts } from "@/features/products/queries";
import { ProductCard } from "@/components/products/product-card";
import { Sparkles, ArrowRight, Heart } from "lucide-react";
import Link from "next/link";
import { BRAND_CONFIG } from "@/lib/config/brand";

export const revalidate = 60;

export interface PipeCleanerPageProps {
  searchParams: {
    category?: string;
  };
}

export async function generateMetadata({ searchParams }: PipeCleanerPageProps): Promise<Metadata> {
  const categorySlug = searchParams.category;

  const pageTitle = categorySlug
    ? `Handmade ${categorySlug.replace(/-/g, " ")} | Pipe Cleaner Crafts`
    : "Pipe Cleaner Crafts & Fuzzy Forever Bouquets | Do Rang Studio";
  const pageDesc =
    "Discover velvety soft pipe cleaner flower bouquets, tulips, sunflowers, mini desk flower pots, and cute animal figurines handcrafted in India.";

  const canonicalUrl = `https://dorangstudio.in/pipe-cleaner${
    categorySlug ? `?category=${categorySlug}` : ""
  }`;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: [
      "pipe cleaner crafts",
      "pipe cleaner flowers",
      "chenille stem bouquet",
      "fuzzy tulip bouquet",
      "desk flower pot",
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

export default async function PipeCleanerPage({ searchParams }: PipeCleanerPageProps) {
  const selectedCategorySlug = searchParams.category;

  // Retrieve products and dynamic categories for pipe cleaner crafts
  const [categories, result] = await Promise.all([
    getCategories("pipecleaner"),
    getFilteredProducts({
      department: "pipecleaner",
      categorySlug: selectedCategorySlug || undefined,
      pageSize: 24,
    }),
  ]);

  // If no category selected and department returns empty, fallback to general search
  let products = result.products;
  if (products.length === 0 && !selectedCategorySlug) {
    const fallback = await getFilteredProducts({
      searchQuery: "pipe cleaner",
      pageSize: 24,
    });
    products = fallback.products;
  }

  const subcategories = [
    { name: "All Pipe Cleaner", slug: "" },
    ...categories.map((c) => ({ name: c.name, slug: c.slug })),
  ];

  // Structured Data (JSON-LD) for SEO
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pipe Cleaner Crafts Collection — Do Rang Studio",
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
        name: "Pipe Cleaner Crafts",
        item: "https://dorangstudio.in/pipe-cleaner",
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-yellow/30 text-brand-yellowDark text-xs font-semibold border border-brand-yellow/60 shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-brand-terracotta" />
          <span>Fuzzy Chenille Craft Wing</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-brand-brown tracking-tight leading-tight">
          Pipe Cleaner Crafts & Bouquets
        </h1>

        <p className="font-accent text-xl sm:text-2xl text-brand-terracotta">
          Velvety soft flora, bendable blossoms & miniature keepsakes.
        </p>

        <p className="text-xs sm:text-base text-brand-muted leading-relaxed font-normal max-w-2xl mx-auto">
          Crafted with premium fuzzy chenille stems and flexible wire hearts. From cheerful tulip and sunflower bouquets that stay vibrant forever, to tiny animal companions, potted desk flowers, and customized festive gift hampers.
        </p>
      </div>

      {/* Dynamic Category Navigation Strip */}
      <nav aria-label="Pipe cleaner categories" className="pt-2">
        <div className="flex items-center justify-start sm:justify-center sm:flex-wrap gap-2 sm:gap-2.5 py-1 overflow-x-auto sm:overflow-visible no-scrollbar px-4 sm:px-0">
          {subcategories.map((sub, index) => {
            const isSelected = (!selectedCategorySlug && index === 0) || selectedCategorySlug === sub.slug;
            return (
              <Link
                key={sub.slug}
                href={index === 0 ? "/pipe-cleaner" : `/pipe-cleaner?category=${sub.slug}`}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs active:scale-95 shrink-0 ${
                  isSelected
                    ? "bg-[#A07931] text-white shadow-soft"
                    : "bg-brand-creamLight border border-brand-border text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark"
                }`}
              >
                {sub.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="rounded-3xl sm:rounded-4xl border border-dashed border-[#C9A356] bg-brand-yellow/10 p-8 sm:p-16 text-center max-w-lg mx-auto shadow-xs">
          <Sparkles className="w-10 sm:w-12 h-10 sm:h-12 text-brand-yellowDark mx-auto mb-4 opacity-70" />
          <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-brown">
            More Pipe Cleaner Creations Coming Soon!
          </h3>
          <p className="text-xs text-brand-muted mt-2 leading-relaxed">
            We are handcrafting new fuzzy bouquets, tulip bundles, and mini figurines in the studio. You can also commission a personalized color arrangement!
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/pipe-cleaner"
              className="px-5 py-2.5 rounded-full bg-brand-brown text-white text-xs font-semibold hover:bg-black transition-colors"
            >
              View All Pipe Cleaner Works
            </Link>
            <Link
              href="/custom-orders?dept=crochet"
              className="px-5 py-2.5 rounded-full border border-brand-border text-brand-brown text-xs font-semibold hover:bg-white transition-colors"
            >
              Custom Bouquet Request →
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Custom Commission Promotion */}
      <div className="rounded-3xl sm:rounded-4xl p-6 sm:p-12 bg-gradient-to-br from-brand-yellow/20 via-brand-creamLight to-brand-cream border border-brand-border text-center max-w-4xl mx-auto space-y-4 shadow-soft">
        <Heart className="w-8 h-8 text-brand-terracotta mx-auto fill-brand-terracotta/20" />
        <h3 className="font-serif text-xl sm:text-3xl font-bold text-brand-brown">
          Want a Custom Pipe Cleaner Bouquet or Mascot?
        </h3>
        <p className="text-xs sm:text-sm text-brand-muted max-w-lg mx-auto leading-relaxed">
          Tell us your favorite flowers, dream color theme, or miniature animal companion idea. We bend, twist, and wrap each creation to order!
        </p>
        <div className="pt-2">
          <Link
            href="/custom-orders"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-brown text-white text-xs font-bold hover:bg-black shadow-md hover:scale-105 active:scale-95 transition-all"
          >
            <span>Request a Custom Creation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
