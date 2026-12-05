import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/ui/brand-logo";
import { Heart, Sparkles, Scissors, Palette, Coffee, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Our Story — Two Makers, One Little World | Do Rang Studio",
  description:
    "Meet the mother-daughter duo behind Do Rang Studio. Everlasting crochet & pipe cleaner crafts handcrafted by Mummy; charcoal portraits, pencil sketches, and Lippan art drawn by Beti.",
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16 space-y-12 sm:space-y-14">
      {/* 1. The Story of the Two Makers */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="warm" className="mb-2">
          <Heart className="w-3.5 h-3.5 mr-1 text-brand-terracotta fill-brand-terracotta" />
          The Story of Do Rang Studio
        </Badge>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand-brown leading-tight">
          Two Generations. Three Mediums. One Shared Table.
        </h1>
        <p className="text-sm sm:text-base text-brand-muted leading-relaxed">
          &ldquo;Do Rang&rdquo; translates to <em>Two Colors</em>. It represents the quiet harmony between two creative makers sharing the same workspace — one working with soft skeins of cotton yarn and velvety pipe cleaners, and the other working with sticks of graphite, charcoal, and mirror-relief Lippan art.
        </p>
      </section>

      {/* 2. Meet the Two Makers (Side by Side Editorial Presentation) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mother (Mummy) — Crochet & Pipe Cleaner Crafts */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-brand-sand shadow-soft flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-crochet-light flex items-center justify-center text-crochet-primary">
              <Scissors className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-crochet-primary bg-crochet-light px-3 py-1 rounded-full">
              Mother (Mummy) • Crochet & Pipe Cleaner Crafts
            </span>
            <h2 className="font-serif text-2xl font-bold text-brand-brown">
              Stitches of Love & Botanical Warmth
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              With decades of knitting and crochet mastery, Mummy transforms simple skeins of soft milk cotton yarn and vibrant velvety pipe cleaners into perpetual blossoms that never wilt. From intricate lavender sprigs and fuzzy tulip bouquets to cozy pouches and hair accessories, each piece is individually crafted loop by loop with motherly care.
            </p>
          </div>

          <div className="pt-4 border-t border-brand-sand/60 flex flex-wrap items-center gap-3">
            <Link
              href="/crochet"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-crochet-primary hover:underline"
            >
              <span>Crochet Creations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <span className="text-brand-border">•</span>
            <Link
              href="/pipe-cleaner"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B3741E] hover:underline"
            >
              <span>Pipe Cleaner Crafts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Daughter (Beti) — Fine Art & Lippan Studio */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-brand-sand shadow-soft flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-art-light flex items-center justify-center text-art-primary">
              <Palette className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-art-primary bg-art-light px-3 py-1 rounded-full">
              Daughter (Beti) • Fine Art, Portraits & Lippan Art
            </span>
            <h2 className="font-serif text-2xl font-bold text-brand-brown">
              Strokes of Memory & Sacred Mirrors
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              With deep artistic passion and an eye for emotion, the daughter brings photographs and traditional heritage to life. Capturing soulful eyes, gentle smiles, and cherished family moments through graphite and charcoal portraits, alongside handcrafted traditional Kutch Lippan mud-and-mirror relief art murals, her works are born out of hours of quiet dedication.
            </p>
          </div>

          <div className="pt-4 border-t border-brand-sand/60">
            <Link
              href="/art"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-art-primary hover:underline"
            >
              <span>Explore Art & Lippan Studio</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. The Joy of Making Things by Hand */}
      <section className="bg-brand-cream/60 rounded-3xl border border-brand-sand p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-4">
        <Sparkles className="w-7 h-7 text-brand-terracotta mx-auto mb-1" />
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
          The Meditative Joy of the Handmade
        </h2>
        <p className="text-xs sm:text-sm text-brand-muted leading-relaxed max-w-xl mx-auto">
          In a world of fast mass-manufacturing, we choose slow, deliberate craftsmanship. Every petal is wired by hand; every charcoal shadow is blended with finger and tortillon. When you bring a creation home, you are receiving real hours of love and attention.
        </p>
      </section>

      {/* 4. Their Workspace & Creative Journey */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted">
            <Coffee className="w-4 h-4 text-brand-terracotta" />
            <span>The Daily Routine</span>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
            Our Studio Atmosphere
          </h3>
          <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
            Our workspace is filled with cups of warm chai, scattered yarn swatches, floral tape, sketchbooks, and soft morning sunlight. We discuss customer color ideas over breakfast and spend our afternoons packaging each box securely with handwritten notes.
          </p>
          <div className="pt-2">
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-creamDark text-brand-brown text-xs font-bold hover:bg-brand-sand transition-colors"
            >
              <span>Read Studio Journal Notes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-white border border-brand-sand shadow-soft space-y-4">
          <h4 className="font-serif text-lg font-bold text-brand-brown">
            Our Honest Studio Principles
          </h4>
          <ul className="space-y-3 text-xs text-brand-muted">
            <li className="flex items-start gap-2.5">
              <span className="text-brand-terracotta font-bold">•</span>
              <span><strong>100% Family Crafted:</strong> We never outsource our crochet or artwork to third parties.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-brand-terracotta font-bold">•</span>
              <span><strong>Direct Personal Contact:</strong> Every WhatsApp order is answered personally by us.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-brand-terracotta font-bold">•</span>
              <span><strong>All-India Courier Packaging:</strong> Secure bubble wrapping and sturdy craft cartons so every bouquet and framed piece arrives pristine.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="rounded-3xl bg-brand-brown text-white p-8 sm:p-10 text-center space-y-4">
        <h3 className="font-serif text-2xl font-bold">
          Would you like something crafted just for you?
        </h3>
        <p className="text-xs sm:text-sm text-brand-cream/80 max-w-md mx-auto">
          Share your favorite flower bouquet idea or tell us about a portrait you would like drawn from a photo.
        </p>
        <div className="pt-2">
          <Link
            href="/custom-orders"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-md"
          >
            <span>Request a Custom Order</span>
            <Sparkles className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
