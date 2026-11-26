import Link from "next/link";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { BrandLogo } from "@/components/ui/brand-logo";
import {
  Heart,
  MessageCircle,
  Instagram,
  Sparkles,
  ShieldCheck,
  Flower2,
  Palette,
  ShoppingBag,
  BookOpen,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#EFE8DA] border-t border-brand-border mt-24">
      {/* Brand Trust Strip */}
      <div className="border-b border-brand-border/60 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-brand-terracotta">
              <Heart className="w-4 h-4 fill-brand-terracotta" />
            </div>
            <div>
              <span className="font-serif text-sm font-semibold text-brand-brown block leading-tight">
                Two Generations, 100% Handmade
              </span>
              <span className="text-[11px] text-brand-muted">Crafted stitch by stitch & stroke by stroke</span>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-crochet-primary">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <span className="font-serif text-sm font-semibold text-brand-brown block leading-tight">
                Direct WhatsApp Communication
              </span>
              <span className="text-[11px] text-brand-muted">No automated checkouts, speak directly with the creators</span>
            </div>
          </div>

          <div className="flex items-center justify-center sm:justify-start gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-emerald-700">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="font-serif text-sm font-semibold text-brand-brown block leading-tight">
                All-India Safe Courier Delivery
              </span>
              <span className="text-[11px] text-brand-muted">Securely boxed with personalized care</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-3">
              <BrandLogo size="lg" showText={true} />
            </Link>
            <p className="font-accent text-lg text-brand-terracotta mt-1">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-xs text-brand-muted mt-3 leading-relaxed">
              A mother-daughter creative sanctuary. Everlasting crochet & pipe cleaner crafts handcrafted by Mummy;
              fine charcoal portraits, pencil sketches, and Lippan art drawn by Beti.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BRAND_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-brand-brown hover:bg-brand-brown hover:text-white transition-colors"
                title="Instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-brand-cream flex items-center justify-center text-emerald-700 hover:bg-emerald-700 hover:text-white transition-colors"
                title="WhatsApp"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Department Links */}
          <div>
            <h4 className="text-xs uppercase font-semibold tracking-wider text-brand-brown">
              Departments
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-brand-muted">
              <li>
                <Link
                  href="/crochet"
                  className="hover:text-crochet-primary transition-colors inline-flex items-center gap-2"
                >
                  <Flower2 className="w-3.5 h-3.5 text-crochet-primary flex-shrink-0" />
                  <span>Crochet Corner (Bouquets & Pouches)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/pipe-cleaner"
                  className="hover:text-[#B3741E] transition-colors inline-flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#B3741E] flex-shrink-0" />
                  <span>Pipe Cleaner Crafts (Blooms & Pots)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/art"
                  className="hover:text-art-primary transition-colors inline-flex items-center gap-2"
                >
                  <Palette className="w-3.5 h-3.5 text-art-primary flex-shrink-0" />
                  <span>Art Studio & Lippan Art (Portraits & Murals)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="hover:text-brand-brown transition-colors inline-flex items-center gap-2"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-brand-brown flex-shrink-0" />
                  <span>Shop All Handmade Works</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/journal"
                  className="hover:text-brand-brown transition-colors inline-flex items-center gap-2"
                >
                  <BookOpen className="w-3.5 h-3.5 text-brand-brown flex-shrink-0" />
                  <span>The Creative Journal (Sketches & WIP)</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/custom-orders"
                  className="hover:text-brand-brown transition-colors inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-brand-terracotta flex-shrink-0" />
                  <span>Custom Commission Inquiries</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Info & FAQ */}
          <div>
            <h4 className="text-xs uppercase font-semibold tracking-wider text-brand-brown">
              Customer Care & FAQ
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-brand-muted">
              <li>
                <Link href="/about" className="hover:text-brand-brown transition-colors">
                  Meet the Two Makers (Our Story)
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-brand-brown transition-colors">
                  Frequently Asked Questions (FAQ)
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-brown transition-colors">
                  Contact Studio Directly
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-brown transition-colors">
                  Handmade Care Guide & Preservation
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-brand-brown transition-colors">
                  Studio Owner Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* WhatsApp Direct Connect */}
          <div>
            <h4 className="text-xs uppercase font-semibold tracking-wider text-brand-brown">
              Direct Contact
            </h4>
            <p className="text-xs text-brand-muted mt-3 leading-relaxed">
              Have a question about bouquet sizes, photo suitability for portrait sketches, or wedding orders?
            </p>
            <div className="mt-4">
              <a
                href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  "Hello Do Rang Studio! I have an inquiry about your handmade creations."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2.5 bg-emerald-700 text-white rounded-full hover:bg-emerald-800 transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Directly on WhatsApp
              </a>
            </div>
            <span className="text-[10px] text-brand-muted block mt-2">
              Typically replies within a few hours
            </span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-brand-border/60 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-muted gap-3">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.defaultBrandName}. Handcrafted with love by Mother & Daughter in India.
          </p>
          <div className="flex items-center gap-4 text-xs">
            <span>₹0 Platform Cost • Pure Family Artistry</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
