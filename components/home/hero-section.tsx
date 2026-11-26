import Link from "next/link";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { Button } from "@/components/ui/button";
import { Flower2, Palette, ArrowRight, Sparkles, Heart } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-6 sm:pt-12 pb-16 sm:pb-24 max-w-7xl mx-auto overflow-hidden">
      {/* Editorial Header */}
      <div className="text-center max-w-4xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-creamDark border border-brand-border text-xs text-brand-brown shadow-xs animate-gentle-float">
          <Heart className="w-3.5 h-3.5 text-brand-terracotta fill-brand-terracotta" />
          <span className="font-medium tracking-wide">Mother & Daughter Handcrafted Creative Studio</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-brand-brown leading-[1.08]">
          Two makers, <br />
          <span className="font-accent font-normal text-3xl sm:text-5xl md:text-6xl text-brand-terracotta block mt-1">
            one little world of creativity.
          </span>
        </h1>

        <p className="text-sm sm:text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed font-normal">
          Welcome to <span className="font-semibold text-brand-brown">{BRAND_CONFIG.defaultBrandName}</span>. 
          Discover handcrafted perpetual crochet flora and accessories alongside fine hand-drawn portraits, pencil sketches, and sacred devotional art.
        </p>

        {/* Dual Primary Action Buttons */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link href="/crochet">
            <Button variant="crochet" size="lg" className="shadow-soft">
              <Flower2 className="w-4 h-4 mr-1 text-white" />
              Explore Crochet Corner
            </Button>
          </Link>
          <Link href="/art">
            <Button variant="art" size="lg" className="shadow-soft">
              <Palette className="w-4 h-4 mr-1 text-white" />
              Explore Art Studio
            </Button>
          </Link>
        </div>
      </div>

      {/* Visual Photography Composition (Pinterest Editorial Triptych) */}
      <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center">
        {/* Left: Crochet Spotlight */}
        <div className="md:col-span-4 group relative rounded-3xl overflow-hidden bg-brand-creamDark border border-brand-border shadow-card aspect-[4/5] transform md:-rotate-1 transition-all duration-500 hover:rotate-0 hover:scale-102">
          <img
            src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=80"
            alt="Handmade crochet tulips in pastel wrap"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
            <span className="text-[11px] uppercase tracking-wider text-crochet-accent font-semibold">
              The Daughter&apos;s Stitches
            </span>
            <h3 className="font-serif text-xl font-bold mt-1">
              Everlasting Crochet Bouquets
            </h3>
            <p className="text-xs text-brand-cream/80 mt-1 line-clamp-1">
              Cotton petals that never fade or wilt
            </p>
          </div>
        </div>

        {/* Center: The Studio Story & Essence */}
        <div className="md:col-span-4 rounded-3xl p-8 sm:p-10 bg-brand-creamLight border border-brand-border shadow-card text-center flex flex-col justify-between aspect-auto md:aspect-[4/5]">
          <div className="space-y-4 my-auto">
            <div className="w-12 h-12 rounded-full bg-brand-creamDark border border-brand-border mx-auto flex items-center justify-center text-brand-terracotta">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="font-accent text-2xl text-brand-terracotta block">
              Handmade in India
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown leading-snug">
              Crafted with patience, not mass production.
            </h3>
            <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
              Every flower stem, sling bag, charcoal portrait, and mandala is created in our home studio. Zero middlemen, genuine family care.
            </p>
          </div>
          <div className="pt-4 border-t border-brand-borderLight">
            <Link
              href="/story"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-terracotta hover:underline"
            >
              Read Our Story & Journey <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right: Fine Art Spotlight */}
        <div className="md:col-span-4 group relative rounded-3xl overflow-hidden bg-brand-creamDark border border-brand-border shadow-card aspect-[4/5] transform md:rotate-1 transition-all duration-500 hover:rotate-0 hover:scale-102">
          <img
            src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80"
            alt="Fine hand-drawn portrait sketch on archival paper"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
            <span className="text-[11px] uppercase tracking-wider text-brand-yellow font-semibold">
              The Mother&apos;s Strokes
            </span>
            <h3 className="font-serif text-xl font-bold mt-1">
              Soulful Charcoal Portraits
            </h3>
            <p className="text-xs text-brand-cream/80 mt-1 line-clamp-1">
              Hand-drawn from your treasured photographs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
