import Link from "next/link";
import { getResolvedStoreSettings } from "@/features/settings/queries";
import { createWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Sparkles, Upload, ArrowRight, Flower2, Palette } from "lucide-react";

export async function CustomCommissionsCta() {
  const { whatsappNumber } = await getResolvedStoreSettings();
  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-4xl bg-gradient-to-br from-[#F4EEE2] via-[#EFE7D8] to-[#E8DFC9] border border-brand-border p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-card">
        {/* Subtle decorative background organic shape */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-pink/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-sage/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-brand-border text-xs text-brand-brown shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-brand-terracotta" />
            <span className="font-medium tracking-wide">Bespoke Family Creations</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-brand-brown leading-tight">
            Have a cherished vision in mind? <br />
            <span className="font-accent text-3xl sm:text-5xl text-brand-terracotta block mt-1">
              Let&apos;s create something together.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-brand-muted max-w-xl mx-auto leading-relaxed">
            Whether you desire a custom wedding bouquet in soft yarn or velvety pipe cleaners, a lifelike charcoal portrait from an old family photograph, or a traditional Lippan mirror mural, we welcome personal commissions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-lg mx-auto pt-2">
            <div className="p-4 rounded-2xl bg-white/75 border border-brand-border/80">
              <span className="text-xs font-bold text-crochet-primary flex items-center gap-1.5 mb-0.5">
                <Flower2 className="w-4 h-4 text-crochet-primary flex-shrink-0" />
                <span>Crochet & Pipe Cleaner Crafts</span>
              </span>
              <p className="text-[11px] text-brand-muted">
                Custom yarn & pipe cleaner bouquets, fuzzy desk pots, personalized color palettes, and monogrammed bags.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/75 border border-brand-border/80">
              <span className="text-xs font-bold text-brand-terracotta flex items-center gap-1.5 mb-0.5">
                <Palette className="w-4 h-4 text-brand-terracotta flex-shrink-0" />
                <span>Portrait & Lippan Art Commissions</span>
              </span>
              <p className="text-[11px] text-brand-muted">
                Single or family faces in charcoal & pencil, traditional Kutch Lippan mirror murals, and sacred Pichwai art.
              </p>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link href="/commissions">
              <Button variant="terracotta" size="lg" className="shadow-soft">
                Submit Custom Request <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <a
              href={createWhatsAppUrl(
                whatsappNumber,
                "Hello Do Rang Studio! I would like to discuss a custom commission idea."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm hover:bg-[#20BA5C] transition-all shadow-soft"
            >
              <MessageCircle className="w-4 h-4" />
              Discuss on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
