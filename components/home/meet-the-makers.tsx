import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { ArrowRight, Flower2, Palette, Sparkles } from "lucide-react";

export function MeetTheMakers() {
  return (
    <section className="py-16 sm:py-24 bg-[#EFE8DA]/50 border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Two Makers, One Heart"
          title="Meet the Mother & Daughter Behind Do Rang"
          subtitle="Our studio was born at a shared dining table where balls of colorful milk cotton yarn met sticks of charcoal and drawing paper."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Maker 1: The Mother (Mummy) */}
          <div className="rounded-3xl bg-brand-creamLight border border-crochet-border p-8 sm:p-10 shadow-soft flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-crochet-tint pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crochet-tint text-crochet-primary text-xs font-semibold mb-4 border border-crochet-border">
                <Flower2 className="w-3.5 h-3.5" />
                The Mother (Mummy) • Knitting & Crochet Artisan
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
                Crochet Corner
              </h3>

              <p className="font-accent text-xl text-crochet-primary mt-1">
                &ldquo;Giving yarn a second life as everlasting blossoms & cozy crafts.&rdquo;
              </p>

              <p className="mt-4 text-xs sm:text-sm text-brand-muted leading-relaxed">
                With gentle hands and decades of knitting and crochet mastery, Mummy transforms simple skeins of combed milk cotton into perpetual flora that never fade. Every single petal, daisy pouch, and warm knit creation is crafted loop by loop with motherly care, patience, and love.
              </p>

              <div className="mt-6 pt-5 border-t border-brand-borderLight grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-semibold text-brand-brown block">Signature Medium:</span>
                  <span className="text-brand-muted">Combed milk cotton & knitting wool</span>
                </div>
                <div>
                  <span className="font-semibold text-brand-brown block">Favorite Creations:</span>
                  <span className="text-brand-muted">Perpetual bouquets & handmade bags</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-brand-borderLight flex items-center justify-between">
              <Link
                href="/crochet"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-crochet-primary hover:text-[#5E6D50] transition-colors"
              >
                Browse Crochet Works <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/commissions?dept=crochet"
                className="text-xs text-brand-muted hover:text-brand-brown underline"
              >
                Custom bouquet request →
              </Link>
            </div>
          </div>

          {/* Maker 2: The Daughter (Beti) */}
          <div className="rounded-3xl bg-brand-creamLight border border-art-border p-8 sm:p-10 shadow-soft flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-art-tint pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-art-tint text-brand-terracotta text-xs font-semibold mb-4 border border-art-border">
                <Palette className="w-3.5 h-3.5" />
                The Daughter (Beti) • Fine Artist & Portraitist
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
                Art Studio
              </h3>

              <p className="font-accent text-xl text-brand-terracotta mt-1">
                &ldquo;Capturing light, expressive eyes, and heartfelt memories.&rdquo;
              </p>

              <p className="mt-4 text-xs sm:text-sm text-brand-muted leading-relaxed">
                Blessed with a sensitive artistic eye, the daughter brings photographs to life on paper. Armed with artist-grade graphite and vine charcoal on archival Fabriano sheets, she specializes in custom pencil portraits, detailed sketches, and traditional devotional art that preserve treasured moments forever.
              </p>

              <div className="mt-6 pt-5 border-t border-brand-borderLight grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-semibold text-brand-brown block">Signature Medium:</span>
                  <span className="text-brand-muted">Vine charcoal, graphite & Fabriano paper</span>
                </div>
                <div>
                  <span className="font-semibold text-brand-brown block">Favorite Creations:</span>
                  <span className="text-brand-muted">Custom portraits & pencil sketches</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-brand-borderLight flex items-center justify-between">
              <Link
                href="/art"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-terracotta hover:text-brand-terracottaDark transition-colors"
              >
                Browse Art Studio <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/commissions?dept=art"
                className="text-xs text-brand-muted hover:text-brand-brown underline"
              >
                Commission a portrait →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
