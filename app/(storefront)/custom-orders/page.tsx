import { CustomOrderForm } from "./custom-order-form";
import { Badge } from "@/components/ui/badge";
import { Heart, Sparkles, Clock, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Custom Orders & Bespoke Commissions | Do Rang Studio",
  description:
    "Request custom handmade crochet bouquets, personalized accessories, fine charcoal portraits, or traditional artwork directly from our studio.",
};

export default function CustomOrdersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16">
      {/* Editorial Header */}
      <div className="text-center mb-10 max-w-2xl mx-auto">
        <Badge variant="warm" className="mb-3">
          <Sparkles className="w-3.5 h-3.5 mr-1 text-brand-terracotta" />
          Bespoke Custom Inquiries
        </Badge>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand-brown">
          Request a Custom Creation
        </h1>
        <p className="mt-3 text-xs sm:text-sm text-brand-muted leading-relaxed">
          Whether you want an everlasting bouquet crafted in wedding colors or a cherished portrait sketched in fine charcoal, we would love to bring your vision to life.
        </p>
      </div>

      {/* Main Interactive Form */}
      <CustomOrderForm />

      {/* Trust & Craft Process Bar */}
      <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        <div className="p-5 rounded-3xl bg-brand-cream/60 border border-brand-sand">
          <Heart className="w-5 h-5 text-brand-terracotta mx-auto mb-2" />
          <h4 className="font-serif text-xs font-bold text-brand-brown">
            Direct Collaboration
          </h4>
          <p className="text-[11px] text-brand-muted mt-1 leading-relaxed">
            We confirm colors, reference photos, and final details with you personally on WhatsApp.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-brand-cream/60 border border-brand-sand">
          <Clock className="w-5 h-5 text-crochet-primary mx-auto mb-2" />
          <h4 className="font-serif text-xs font-bold text-brand-brown">
            Thoughtful Timelines
          </h4>
          <p className="text-[11px] text-brand-muted mt-1 leading-relaxed">
            Crafted stitch by stitch & stroke by stroke. Average production is 4–10 days.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-brand-cream/60 border border-brand-sand">
          <ShieldCheck className="w-5 h-5 text-emerald-700 mx-auto mb-2" />
          <h4 className="font-serif text-xs font-bold text-brand-brown">
            Direct & Transparent
          </h4>
          <p className="text-[11px] text-brand-muted mt-1 leading-relaxed">
            No surprise fees. Final arrangements and safe courier dispatch confirmed directly.
          </p>
        </div>
      </div>
    </div>
  );
}
