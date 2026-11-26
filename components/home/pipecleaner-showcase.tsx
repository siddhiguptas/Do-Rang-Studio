import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function PipeCleanerShowcase() {
  const categories = [
    {
      title: "Velvety Fuzzy Bouquets",
      description: "Everlasting tulips, sunflowers & daisies wrapped in Korean Kraft sheets.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfukTTEMTsGWdHJ2-E3KDCNv-1pIL-4NsCwW9n4SpR_g&s",
      count: "Bouquets & Stems",
      slug: "pipe-cleaner-flower-bouquets",
    },
    {
      title: "Mini Flower Pots & Desktops",
      description: "Fuzzy blossoms nestled in miniature ceramic pots with faux moss.",
      image: "https://bloomsbyzeba.in/wp-content/uploads/2026/06/Rainbow-Blooms-Pot-1-Copy.webp",
      count: "Desk Blooms",
      slug: "pipe-cleaner-flower-pots-planters",
    },
    {
      title: "Cute Animal Figurines",
      description: "Handcrafted fuzzy bees, bunnies, teddy charms, and playful companions.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz8zy-IQ-kjDBID0KGli4OLPQrtyIC89NYf_RmxKebqg&s=10",
      count: "Mini Keepsakes",
      slug: "pipe-cleaner-keychains-charms",
    },
    {
      title: "Festive Hampers & Accents",
      description: "Bespoke gift arrangements, hair accessories, and bendable craft decor.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqo1uJL27siuVu_byuZXOMr5PY6sc6YBejGLmQLGdXvg&s=10",
      count: "Handmade Decor",
      slug: "pipe-cleaner-diyas-festive-decor",
    },
  ];

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Fuzzy, Cheerful & Everlasting"
        title="Pipe Cleaner Crafts & Bouquets"
        subtitle="Crafted with plush chenille stems and flexible wire hearts. Velvety floral bouquets that never wilt, adorable desk pots, and vibrant handcrafted keepsakes."
        action={
          <Link href="/pipe-cleaner">
            <Button
              variant="art"
              size="md"
              className="clay-button bg-[#EBCB80] text-brand-brown hover:bg-[#dfbd6b] border border-[#C9A356]"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1 text-brand-terracotta" />
              Explore All Pipe Cleaner Crafts <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.title}
            href={`/pipe-cleaner?category=${cat.slug}`}
            className="group rounded-3xl bg-brand-creamLight border border-[#E0D0A5]/80 overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col"
          >
            <div className="aspect-[4/3] bg-[#F7F4EE] p-3 sm:p-3.5 overflow-hidden relative flex items-center justify-center">
              <img
                src={cat.image}
                alt={cat.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain rounded-2xl drop-shadow-xs transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/95 text-[#A07931] shadow-xs z-10 border border-brand-sand/60">
                {cat.count}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-brown group-hover:text-[#A07931] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-brand-muted mt-1.5 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-brand-borderLight text-xs font-semibold text-[#A07931] flex items-center justify-between">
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
