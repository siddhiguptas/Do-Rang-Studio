import Link from "next/link";
import { ProductWithRelations } from "@/types";
import { ProductCard } from "@/components/products/product-card";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export interface FeaturedCreationsProps {
  products: ProductWithRelations[];
}

export function FeaturedCreations({ products }: FeaturedCreationsProps) {
  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Curated from Our Worktable"
        title="Featured Studio Pieces"
        subtitle="A selection of our most cherished handmade crochet works and portrait sketches, crafted with love and attention to detail."
        action={
          <Link href="/shop">
            <Button variant="outline" size="md">
              View All Creations ({products.length}) <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        }
      />

      {products.length === 0 ? (
        /* Elegant Empty State (No hardcoded fake items) */
        <div className="rounded-3xl border border-dashed border-brand-border bg-brand-creamLight p-12 text-center max-w-lg mx-auto shadow-xs">
          <div className="w-12 h-12 rounded-full bg-brand-creamDark border border-brand-border mx-auto flex items-center justify-center text-brand-muted mb-3">
            <Sparkles className="w-5 h-5 text-brand-terracotta" />
          </div>
          <h3 className="font-serif text-lg font-bold text-brand-brown">
            Fresh Creations Being Handcrafted
          </h3>
          <p className="text-xs text-brand-muted mt-2 max-w-xs mx-auto leading-relaxed">
            New crochet bouquets and portrait sketches will appear here once published from the studio desk.
          </p>
          <div className="mt-5">
            <Link href="/commissions">
              <Button variant="terracotta" size="sm">
                Request a Custom Creation
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
