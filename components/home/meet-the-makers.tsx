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
          {/* Maker 1: The Daughter */}
          <div className="rounded-3xl bg-brand-creamLight border border-crochet-border p-8 sm:p-10 shadow-soft flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-crochet-tint pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crochet-tint text-crochet-primary text-xs font-semibold mb-4 border border-crochet-border">
                <Flower2 className="w-3.5 h-3.5" />
                The Daughter • Crochet Artisan
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
                Crochet Corner
              </h3>

              <p className="font-accent text-xl text-crochet-primary mt-1">
                &ldquo;Giving yarn a second life as eternal blossoms.&rdquo;
              </p>

              <p className="mt-4 text-xs sm:text-sm text-brand-muted leading-relaxed">
                She discovered crochet as a meditative rhythm between busy university days. What began as a single tulip for a friend’s desk turned into an obsession with botanical accuracy, color blending, and tactile yarn crafts. Every petal, stem, and granny square is hand-stitched with combed milk cotton that holds its soft shape forever.
              </p>

              <div className="mt-6 pt-5 border-t border-brand-borderLight grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-semibold text-brand-brown block">Signature Medium:</span>
                  <span className="text-brand-muted">Milk cotton & floral wire</span>
                </div>
                <div>
                  <span className="font-semibold text-brand-brown block">Favorite Creations:</span>
                  <span className="text-brand-muted">Tulip bouquets & daisy bags</span>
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

          {/* Maker 2: The Mother */}
          <div className="rounded-3xl bg-brand-creamLight border border-art-border p-8 sm:p-10 shadow-soft flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-art-tint pointer-events-none" />

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-art-tint text-brand-terracotta text-xs font-semibold mb-4 border border-art-border">
                <Palette className="w-3.5 h-3.5" />
                The Mother • Fine Artist & Portraitist
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
                Art Studio
              </h3>

              <p className="font-accent text-xl text-brand-terracotta mt-1">
                &ldquo;Capturing light, soulful eyes, and ancient devotion.&rdquo;
              </p>

              <p className="mt-4 text-xs sm:text-sm text-brand-muted leading-relaxed">
                With over two decades of fine art practice, she believes that drawing is an act of listening. Whether layering General&apos;s compressed charcoal to capture the gentle smile in a grandfather&apos;s eyes, or painting traditional Pichwai cows adorned with pure gold foil, her artwork brings meditative stillness and sacred beauty into Indian homes.
              </p>

              <div className="mt-6 pt-5 border-t border-brand-borderLight grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="font-semibold text-brand-brown block">Signature Medium:</span>
                  <span className="text-brand-muted">Vine charcoal, graphite & gold leaf</span>
                </div>
                <div>
                  <span className="font-semibold text-brand-brown block">Favorite Creations:</span>
                  <span className="text-brand-muted">Custom portraits & Pichwai art</span>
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
