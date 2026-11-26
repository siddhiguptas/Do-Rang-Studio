import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CrochetShowcase() {
  const categories = [
    {
      title: "Everlasting Bouquets",
      description: "Tulips, sunflowers, lavender & roses hand-wrapped with floral wire.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZtji2BP1kuMmyM4dPNXEoBObyDBRqvPbx3IfQyV7dEg&s=10",
      count: "Bouquets & Stems",
      slug: "crochet-flowers-and-bouquets",
    },
    {
      title: "Charming Bags & Pouches",
      description: "Daisy granny square sling bags and padded phone pouches.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX9rvHw2xgnyFmSfhRzNsaX8LaXdGu7JNfW82Xu147XQ&s=10",
      count: "Wearable Crafts",
      slug: "mini-bags-and-phone-pouches",
    },
    {
      title: "Hair Accessories & Jewellery",
      description: "Handmade floral hair clips, ruffled scrunchies and earrings.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa0MB7gWWxADEQV8cDkCYRRWxk5Gj6kd61_EDJcn7xiA&s=10",
      count: "Daily Delights",
      slug: "hair-accessories",
    },
    {
      title: "Plush Amigurumi & Charms",
      description: "Handmade miniature companion keychains and keepsakes.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMsLnqTt0Hly6lpCssj_uZ2Q3FIDoWbvJHqI7YUzM99w&s=10",
      count: "Little Companions",
      slug: "keychains-and-charms",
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
        {categories.map((cat) => (
          <Link
            key={cat.title}
            href={`/crochet?category=${cat.slug}`}
            className="group rounded-3xl bg-brand-creamLight border border-crochet-border/80 overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col"
          >
            <div className="aspect-[4/3] bg-[#F7F4EE] p-3 sm:p-3.5 overflow-hidden relative flex items-center justify-center">
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-2xl drop-shadow-xs transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-crochet-primary shadow-xs z-10 border border-brand-sand/60">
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
