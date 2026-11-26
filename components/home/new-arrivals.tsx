import Link from "next/link";
import { ProductWithRelations } from "@/types";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeader } from "@/components/ui/section-header";
import { ArrowRight } from "lucide-react";

export interface NewArrivalsProps {
  products: ProductWithRelations[];
}

export function NewArrivals({ products }: NewArrivalsProps) {
  if (products.length === 0) return null;

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Freshly Completed"
        title="Latest Creations from the Studio"
        subtitle="The newest works fresh off the crochet hook and drawing easel, ready for their new homes."
        action={
          <Link href="/creations">
            <span className="text-xs font-semibold text-brand-terracotta hover:underline inline-flex items-center gap-1">
              Shop entire catalog <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
