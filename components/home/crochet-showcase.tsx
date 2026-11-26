import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function CrochetShowcase() {
  const categories = [
    {
      title: "Everlasting Bouquets",
      description: "Tulips, sunflowers, lavender & roses hand-wrapped with floral wire.",
      image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80",
      count: "Bouquets & Stems",
    },
    {
      title: "Charming Bags & Pouches",
      description: "Daisy granny square sling bags and padded phone pouches.",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      count: "Wearable Crafts",
    },
    {
      title: "Hair Accessories & Jewellery",
      description: "Handmade floral hair clips, ruffled scrunchies and earrings.",
      image: "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=80",
      count: "Daily Delights",
    },
    {
      title: "Plush Amigurumi & Charms",
      description: "Handmade miniature companion keychains and keepsakes.",
      image: "https://images.unsplash.com/photo-1584992236310-6edddc08acff?auto=format&fit=crop&w=600&q=80",
      count: "Little Companions",
    },
  ];

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Soft, Playful & Warm"
        title="Crochet Corner Creations"
        subtitle="Every piece is hand-stitched with combed milk cotton yarn. Flowers that never wilt, bags that carry everyday joy, and accessories made to last."
        action={
          <Link href="/crochet">
            <Button variant="crochet" size="md">
              View All Crochet Corner Works <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, index) => (
          <Link
            key={cat.title}
            href={`/crochet?category=${encodeURIComponent(cat.title)}`}
            className="group rounded-3xl bg-brand-creamLight border border-crochet-border/80 overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col"
          >
            <div className="aspect-[4/3] bg-brand-creamDark overflow-hidden relative">
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/90 text-crochet-primary shadow-xs">
                {cat.count}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-brown group-hover:text-crochet-primary transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-brand-muted mt-1.5 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-brand-borderLight text-xs font-semibold text-crochet-primary flex items-center justify-between">
                <span>Explore Pieces</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
