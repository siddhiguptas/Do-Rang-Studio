import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/features/products/queries";
import { ImageGallery } from "@/components/products/image-gallery";
import { ProductActions } from "@/components/products/product-actions";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Sparkles, Flower2, Palette, ShieldCheck, Heart } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const revalidate = 60;

export interface ProductDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const product = await getProductBySlug(params.slug);
  if (!product) {
    return { title: "Creation Not Found | Do Rang Studio" };
  }

  const primaryImage =
    product.images && product.images.length > 0 ? product.images[0].image_url : undefined;

  return {
    title: `${product.name} — Do Rang Studio`,
    description: product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: primaryImage ? [primaryImage] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = await getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  const isCrochet = product.department === "crochet";
  const relatedProducts = await getRelatedProducts(
    product.id,
    product.department,
    product.category_id,
    4
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images?.map((img) => img.image_url) || [],
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability:
        product.availability === "sold_out"
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      url: `https://dorangstudio.in/shop/${product.slug}`,
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 pb-12 sm:pb-16 space-y-4 sm:space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      {/* Back to Department Breadcrumb */}
      <div>
        <Link
          href={isCrochet ? "/crochet" : "/art"}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted hover:text-brand-brown transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to {isCrochet ? "Crochet Corner" : "Art Studio"}
        </Link>
      </div>

      {/* Main Product Showcase (2-Column Responsive Layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Image Gallery (7 cols on desktop) */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <ImageGallery images={product.images || []} productName={product.name} />
        </div>

        {/* Right Column: Story, Specs & Purchasing Actions (5 cols on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Category & Department Tag */}
          <div className="flex items-center gap-2">
            <Badge
              variant={isCrochet ? "crochet" : "art"}
              className="inline-flex items-center gap-1.5"
            >
              {isCrochet ? <Flower2 className="w-3.5 h-3.5" /> : <Palette className="w-3.5 h-3.5" />}
              <span>{isCrochet ? "Crochet Corner" : "Art Studio"}</span>
            </Badge>
            {product.category && (
              <span className="text-xs text-brand-muted">
                • {product.category.name}
              </span>
            )}
          </div>

          {/* Product Title */}
          <div>
            {product.creator_label &&
            !product.creator_label.toLowerCase().includes("mummy") &&
            !product.creator_label.toLowerCase().includes("beti") &&
            !product.creator_label.toLowerCase().includes("mother") &&
            !product.creator_label.toLowerCase().includes("daughter") ? (
              <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-1">
                {product.creator_label}
              </span>
            ) : product.category?.name ? (
              <span className="text-xs uppercase tracking-widest text-brand-terracotta font-semibold block mb-1">
                {product.category.name}
              </span>
            ) : null}
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-brown leading-tight">
              {product.name}
            </h1>
          </div>

          {/* Product Description */}
          <p className="text-sm sm:text-base text-brand-muted leading-relaxed whitespace-pre-line font-normal">
            {product.description}
          </p>

          {/* Technical Specifications Accordion / Spec Blocks */}
          <div className="p-5 rounded-2xl bg-brand-creamLight border border-brand-border space-y-3 text-xs">
            {product.materials && (
              <div className="flex items-start gap-2">
                <span className="font-semibold text-brand-brown min-w-[90px]">
                  {isCrochet ? "Materials:" : "Medium:"}
                </span>
                <span className="text-brand-muted flex-1">{product.materials}</span>
              </div>
            )}

            {product.dimensions && (
              <div className="flex items-start gap-2">
                <span className="font-semibold text-brand-brown min-w-[90px]">
                  Dimensions:
                </span>
                <span className="text-brand-muted flex-1">{product.dimensions}</span>
              </div>
            )}

            {product.care_instructions && (
              <div className="flex items-start gap-2">
                <span className="font-semibold text-brand-brown min-w-[90px]">
                  Care Guide:
                </span>
                <span className="text-brand-muted flex-1">{product.care_instructions}</span>
              </div>
            )}

            {product.customization_available && (
              <div className="flex items-start gap-2">
                <span className="font-semibold text-brand-brown min-w-[90px]">
                  Customization:
                </span>
                <span className="text-brand-muted flex-1">
                  Colors and sizing can be customized on request over WhatsApp.
                </span>
              </div>
            )}
          </div>

          {/* Interactive Pricing, Variant Selection & Order Actions */}
          <ProductActions product={product} />
        </div>
      </div>

      {/* Related Creations Section */}
      {relatedProducts.length > 0 && (
        <section className="mt-10 sm:mt-12 pt-12 sm:pt-14 border-t border-brand-border">
          <SectionHeader
            eyebrow="More from This Wing"
            title={`Other ${isCrochet ? "Crochet Corner" : "Art Studio"} Creations`}
            subtitle="Handcrafted with the same patience and personal touch."
            align="left"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} showDepartmentBadge={false} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
