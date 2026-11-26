import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";

export function PipeCleanerShowcase() {
  const categories = [
    {
      title: "Velvety Fuzzy Bouquets",
      description: "Everlasting tulips, sunflowers & daisies wrapped in Korean Kraft sheets.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfukTTEMTsGWdHJ2-E3KDCNv-1pIL-4NsCwW9n4SpR_g&s",
      count: "Bouquets & Stems",
    },
    {
      title: "Mini Flower Pots & Desktops",
      description: "Fuzzy blossoms nestled in miniature ceramic pots with faux moss.",
      image: "https://bloomsbyzeba.in/wp-content/uploads/2026/06/Rainbow-Blooms-Pot-1-Copy.webp",
      count: "Desk Blooms",
    },
    {
      title: "Cute Animal Figurines",
      description: "Handcrafted fuzzy bees, bunnies, teddy charms, and playful companions.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz8zy-IQ-kjDBID0KGli4OLPQrtyIC89NYf_RmxKebqg&s=10",
      count: "Mini Keepsakes",
    },
    {
      title: "Festive Hampers & Accents",
      description: "Bespoke gift arrangements, hair accessories, and bendable craft decor.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqo1uJL27siuVu_byuZXOMr5PY6sc6YBejGLmQLGdXvg&s=10",
      count: "Handmade Decor",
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
            <Button variant="art" size="md" className="clay-button bg-[#EBCB80] text-brand-brown hover:bg-[#dfbd6b] border border-[#C9A356]">
              <Sparkles className="w-3.5 h-3.5 mr-1 text-brand-terracotta" />
              Explore All Pipe Cleaner Crafts <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <TiltCard key={cat.title} maxTilt={8} className="h-full">
            <Link
              href="/pipe-cleaner"
              className="group block relative h-full rounded-3xl overflow-hidden bg-brand-creamLight border border-brand-border/80 shadow-soft hover:shadow-hover transition-all"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-brand-creamDark relative">
                <img
                  src={cat.image}
                  alt={cat.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/80 via-brand-brown/20 to-transparent flex flex-col justify-end p-5 text-white">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-brand-yellow">
                    {cat.count}
                  </span>
                  <h3 className="font-serif text-lg font-bold mt-0.5 leading-snug group-hover:text-brand-yellow transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-brand-cream/80 mt-1 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </div>
            </Link>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}
