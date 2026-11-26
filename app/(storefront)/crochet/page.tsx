import { Metadata } from "next";
import { getCategories, getFilteredProducts } from "@/features/products/queries";
import { ProductCard } from "@/components/products/product-card";
import { CrochetFilterToolbar } from "@/components/products/crochet-filter-toolbar";
import { Flower2 } from "lucide-react";
import Link from "next/link";
import { ProductAvailability } from "@/types";
import { BRAND_CONFIG } from "@/lib/config/brand";

export const revalidate = 60;

export interface CrochetPageProps {
  searchParams: {
    category?: string;
    availability?: ProductAvailability;
    sort?: "newest" | "price_asc" | "price_desc";
  };
}

const CROCHET_SEO_MAP: Record<string, { title: string; desc: string }> = {
  "hair-accessories": {
    title: "Handmade Crochet Hair Accessories — Scrunchies, Clips & Gajras",
    desc: "Discover delicate crochet hair accessories: ruffled scrunchies, floral hair clips, gentle headbands, hair bows, and everlasting floral gajras handmade in India.",
  },
  "scrunchies": {
    title: "Handmade Crochet Scrunchies — Soft Milk Cotton Hair Ties",
    desc: "Snag-free, gentle handmade crochet scrunchies. Crafted in floral ruffles and aesthetic pastels for daily wear and styling.",
  },
  "headbands": {
    title: "Handmade Crochet Headbands & Floral Hairbands",
    desc: "Soft combed cotton crochet headbands with flexible comfort bands. Beautiful floral motifs for celebrations and daily charm.",
  },
  "hair-clips": {
    title: "Handcrafted Floral Hair Clips & Daisy Barrettes",
    desc: "Charming handmade crochet flower clips and snap barrettes. Whimsical daisies, roses, and cherries hand-stitched with love.",
  },
  "hair-bows": {
    title: "Handmade Crochet Hair Bows & Aesthetic Ribbon Clips",
    desc: "Aesthetic hand-knitted ribbon hair bows and clips in pastel tones, handmade by mother & daughter.",
  },
  "bun-covers": {
    title: "Crochet Bun Covers & Traditional Hair Juda Nets",
    desc: "Handcrafted crochet bun covers and floral juda nets for Bharatanatyam, weddings, and traditional hairstyles.",
  },
  "bandanas": {
    title: "Handmade Crochet Bandanas & Granny Square Kerchiefs",
    desc: "Retro floral crochet bandanas and cottagecore hair kerchiefs crafted for lightweight, breathable style.",
  },
  "floral-gajras": {
    title: "Forever Crochet Jasmine & Rose Gajras",
    desc: "Everlasting handmade jasmine and rose crochet gajras that never fade or wilt. Ideal for festivals, puja, and wedding celebrations.",
  },
  "crochet-flowers-and-bouquets": {
    title: "Handmade Everlasting Crochet Flower Bouquets — Tulips & Sunflowers",
    desc: "Perpetual handmade crochet bouquets with tulips, daisies, sunflowers, and lavender wrapped in Korean Kraft sheets.",
  },
  "mini-bags-and-phone-pouches": {
    title: "Handmade Crochet Phone Slings & Granny Square Bags",
    desc: "Daisy granny square sling bags and padded phone pouches crocheted with combed milk cotton yarn.",
  },
  "crochet-jewellery": {
    title: "Handcrafted Crochet Jewellery & Floral Earrings",
    desc: "Delicate crochet floral earrings, choker necklaces, and wearable yarn jewellery handmade in India.",
  },
};

export async function generateMetadata({ searchParams }: CrochetPageProps): Promise<Metadata> {
  const categorySlug = searchParams.category;

  let pageTitle = "Crochet Corner — Handmade Everlasting Bouquets, Bags & Hair Accessories";
  let pageDesc =
    "Handcrafted with combed milk cotton yarn and flexible wire structures. Discover everlasting flower bouquets, daisy phone slings, delicate floral hair clips, and cute scrunchies.";

  if (categorySlug && CROCHET_SEO_MAP[categorySlug]) {
    pageTitle = CROCHET_SEO_MAP[categorySlug].title;
    pageDesc = CROCHET_SEO_MAP[categorySlug].desc;
  }

  const canonicalUrl = `https://dorangstudio.in/crochet${
    categorySlug ? `?category=${categorySlug}` : ""
  }`;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: [
      "crochet hair accessories",
      "handmade scrunchies",
      "crochet flower clips",
      "crochet bouquet India",
      "crochet headbands",
      "crochet gajra",
      "crochet bags",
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

export default async function CrochetCornerPage({ searchParams }: CrochetPageProps) {
  const selectedCategorySlug = searchParams.category;

  // Retrieve dynamic crochet categories & products from Supabase
  const [categories, result] = await Promise.all([
    getCategories("crochet"),
    getFilteredProducts({
      department: "crochet",
      categorySlug: selectedCategorySlug,
      availability: searchParams.availability,
      sortBy: searchParams.sort || "newest",
      pageSize: 24,
    }),
  ]);

  const { products, totalCount } = result;

  // Structured Data (JSON-LD) for SEO
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Crochet Corner Collection — Do Rang Studio",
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
        name: "Crochet Corner",
        item: "https://dorangstudio.in/crochet",
      },
      ...(selectedCategorySlug
        ? [
            {
              "@type": "ListItem",
              position: 3,
              name: selectedCategorySlug.replace(/-/g, " "),
              item: `https://dorangstudio.in/crochet?category=${selectedCategorySlug}`,
            },
          ]
        : []),
    ],
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-8 sm:space-y-10">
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-crochet-tint text-crochet-primary text-xs font-semibold border border-crochet-border shadow-xs">
          <Flower2 className="w-3.5 h-3.5" />
          <span>Handcrafted Yarn & Floral Stitches</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-brand-brown tracking-tight leading-tight">
          Crochet Corner
        </h1>

        <p className="font-accent text-xl sm:text-2xl text-crochet-primary">
          Everlasting blooms, whimsical bags & cozy threads.
        </p>

        <p className="text-xs sm:text-base text-brand-muted leading-relaxed font-normal max-w-2xl mx-auto">
          Crafted with combed milk cotton yarn and flexible wire structures. From perpetual bouquets that never fade, to retro granny square phone slings, delicate floral hair clips, and adorable bag charms.
        </p>
      </div>

      {/* Database-Driven Dynamic Category & Filter Toolbar */}
      <CrochetFilterToolbar
        categories={categories}
        currentCategory={selectedCategorySlug}
        currentAvailability={searchParams.availability}
        currentSort={searchParams.sort}
      />

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="rounded-3xl sm:rounded-4xl border border-dashed border-crochet-border bg-crochet-tint/40 p-8 sm:p-16 text-center max-w-lg mx-auto shadow-xs">
          <Flower2 className="w-10 sm:w-12 h-10 sm:h-12 text-crochet-primary mx-auto mb-4 opacity-60" />
          <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-brown">
            No crochet creations currently listed in this category
          </h3>
          <p className="text-xs text-brand-muted mt-2 leading-relaxed">
            New handmade blooms, clips, and bags are crafted regularly in our studio. You can also request a bespoke crochet creation tailored to your colors!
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
          <div className="mb-4 sm:mb-6 flex items-center justify-between text-xs text-brand-muted">
            <span>
              Showing <strong className="text-brand-brown">{products.length}</strong> of{" "}
              <strong className="text-brand-brown">{totalCount}</strong> crochet pieces
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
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
