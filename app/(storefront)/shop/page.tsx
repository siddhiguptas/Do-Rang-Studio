import { Metadata } from "next";
import { getFilteredProducts, getCategories } from "@/features/products/queries";
import { ProductCard } from "@/components/products/product-card";
import { FilterToolbar } from "@/components/products/filter-toolbar";
import { SectionHeader } from "@/components/ui/section-header";
import { DepartmentType, ProductAvailability } from "@/types";
import { BRAND_CONFIG } from "@/lib/config/brand";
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

const CATEGORY_SEO_MAP: Record<string, { title: string; desc: string }> = {
  "hair-accessories": {
    title: "Handmade Crochet Hair Accessories — Scrunchies, Clips & Headbands",
    desc: "Shop handcrafted crochet hair accessories: ruffled scrunchies, floral hair clips, elegant headbands, hair bows, bun nets, and bandanas.",
  },
  "scrunchies": {
    title: "Handmade Crochet Scrunchies — Soft & Hair-Friendly",
    desc: "Delicate, snag-free crochet scrunchies hand-stitched with premium milk cotton yarn in vibrant floral and pastel colors.",
  },
  "headbands": {
    title: "Handmade Crochet Headbands & Floral Hairbands",
    desc: "Charming crochet headbands crafted with soft yarn and gentle flex bands. Perfect for festive wear, casual outings, and gifting.",
  },
  "hair-clips": {
    title: "Handcrafted Floral Hair Clips & Snap Barrettes",
    desc: "Cute handmade crochet flower clips and snap barrettes. Whimsical daisies, cherries, and roses crafted with love.",
  },
  "hair-bows": {
    title: "Handmade Crochet Hair Bows — Whimsical & Chic",
    desc: "Delicate hand-knitted ribbon hair bows and clips in aesthetic pastel shades, handmade in India.",
  },
  "bun-covers": {
    title: "Crochet Bun Covers & Traditional Juda Nets",
    desc: "Handcrafted crochet bun covers and floral juda nets for classical dance, weddings, and traditional hairstyles.",
  },
  "bandanas": {
    title: "Handmade Crochet Bandanas & Kerchiefs",
    desc: "Retro floral crochet bandanas and granny square hair kerchiefs crafted for effortless boho style.",
  },
  "floral-gajras": {
    title: "Forever Crochet Floral Gajras — Traditional Hair Garlands",
    desc: "Everlasting handmade jasmine and rose crochet gajras that never wither. Ideal for weddings, festivals, and puja celebrations.",
  },
  "crochet-flowers-and-bouquets": {
    title: "Handmade Everlasting Crochet Flower Bouquets",
    desc: "Perpetual handmade crochet bouquets with tulips, sunflowers, lavender, and roses wrapped in Korean Kraft sheets.",
  },
  "mini-bags-and-phone-pouches": {
    title: "Handmade Crochet Sling Bags & Phone Pouches",
    desc: "Daisy granny square sling bags, padded phone pouches, and mini coin bags crocheted with combed cotton yarn.",
  },
  "pencil-and-charcoal-portraits": {
    title: "Hand-Drawn Charcoal & Pencil Portraits from Photos",
    desc: "Expressive monochrome portrait sketches drawn by hand on archival Fabriano paper. Perfect personalized anniversary and birthday gifts.",
  },
  "lippan-art": {
    title: "Authentic Kutch Lippan Art & Mud Relief Mirrors",
    desc: "Traditional Indian mud and mirror relief artwork handcrafted with geometric patterns and diamond glass mirrors.",
  },
};

export async function generateMetadata({ searchParams }: ShopPageProps): Promise<Metadata> {
  const categorySlug = searchParams.category;
  const dept = searchParams.department;
  const query = searchParams.q;

  let pageTitle = "Shop Handmade Crochet, Hair Accessories & Fine Art";
  let pageDesc =
    "Explore Do Rang Studio's full handmade collection: everlasting crochet bouquets, hair accessories, scrunchies, phone pouches, and charcoal portraits. Made with love in India.";

  if (categorySlug && CATEGORY_SEO_MAP[categorySlug]) {
    pageTitle = CATEGORY_SEO_MAP[categorySlug].title;
    pageDesc = CATEGORY_SEO_MAP[categorySlug].desc;
  } else if (dept === "crochet") {
    pageTitle = "Crochet Corner — Handmade Bouquets, Bags & Hair Accessories";
    pageDesc = "Everlasting blooms, whimsical bags & cozy threads hand-stitched by mother & daughter with milk cotton yarn.";
  } else if (dept === "pipecleaner") {
    pageTitle = "Pipe Cleaner Crafts — Fuzzy Flower Bouquets & Keepsakes";
    pageDesc = "Velvety fuzzy bouquets, miniature desk flower pots, and adorable bendable craft companions.";
  } else if (dept === "art") {
    pageTitle = "Art Studio — Charcoal Portraits, Pichwai & Lippan Mirrors";
    pageDesc = "Soulful hand-drawn portraits on archival paper and authentic Indian traditional heritage art.";
  } else if (query) {
    pageTitle = `Handmade "${query}" Creations`;
    pageDesc = `Discover handcrafted ${query} pieces made with genuine love and patience at Do Rang Studio.`;
  }

  const canonicalUrl = `https://dorangstudio.in/shop${
    categorySlug ? `?category=${categorySlug}` : dept ? `?department=${dept}` : ""
  }`;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: [
      "handmade crochet India",
      "crochet hair accessories",
      "handmade scrunchies",
      "floral hair clips",
      "crochet bouquet",
      "charcoal portraits",
      "lippan art",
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

  // Structured Data (JSON-LD) for SEO
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Do Rang Studio Handmade Collection",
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
        name: "Shop",
        item: "https://dorangstudio.in/shop",
      },
    ],
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16">
      {/* Structured Data Script for Google Search Indexing */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Page Heading */}
      <SectionHeader
        eyebrow="The Full Handmade Collection"
        title="Explore All Studio Creations"
        subtitle="Browse across everlasting crochet bouquets, hair accessories, phone slings, fine charcoal portraits, and sacred traditional art. Every piece is handmade in India."
        className="mb-8 sm:mb-10"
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
        <div className="rounded-3xl sm:rounded-4xl border border-dashed border-brand-border bg-brand-creamLight p-8 sm:p-16 text-center max-w-lg mx-auto shadow-xs">
          <div className="w-12 h-12 rounded-full bg-brand-creamDark border border-brand-border mx-auto flex items-center justify-center text-brand-terracotta mb-4">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-serif text-lg sm:text-xl font-bold text-brand-brown">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-brand-borderLight flex items-center justify-center gap-3"
        >
          {currentPage > 1 && (
            <Link
              href={`/shop?${new URLSearchParams({
                ...searchParams,
                page: String(currentPage - 1),
              }).toString()}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-brand-border bg-white text-xs font-semibold text-brand-brown hover:bg-brand-creamDark transition-colors"
              aria-label="Go to previous page"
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
              aria-label="Go to next page"
            >
              Next <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </nav>
      )}
    </main>
  );
}
