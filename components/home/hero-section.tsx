"use client";

import Link from "next/link";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { Button } from "@/components/ui/button";
import { Flower2, Palette, ArrowRight, Sparkles, Heart } from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";
import { YarnMascot } from "@/components/ui/yarn-mascot";
import { CraftSticker } from "@/components/ui/floating-stickers";
import { InteractiveThread } from "@/components/ui/interactive-thread";
import { AnimatedPencil } from "@/components/ui/animated-pencil";

export function HeroSection() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-12 sm:pb-20 max-w-7xl mx-auto overflow-hidden">
      {/* Whimsical Floating Craft Stickers (Background Layer) */}
      <div className="absolute top-6 left-4 sm:left-12 pointer-events-auto hidden md:block">
        <CraftSticker label="100% Combed Cotton" icon="flower" variant="sage" rotation={-6} />
      </div>
      <div className="absolute top-10 right-4 sm:right-12 pointer-events-auto hidden md:block">
        <CraftSticker label="Archival Fabriano Paper" icon="palette" variant="yellow" rotation={5} />
      </div>
      <div className="absolute bottom-28 left-6 pointer-events-auto hidden lg:block">
        <CraftSticker label="Zero Factory Machines" icon="scissors" variant="pink" rotation={-4} />
      </div>
      <div className="absolute bottom-24 right-8 pointer-events-auto hidden lg:block">
        <CraftSticker label="Made by Maa & Beti" icon="heart" variant="terracotta" rotation={4} />
      </div>

      {/* Editorial Header */}
      <div className="text-center max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Floating Animated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-creamLight border border-brand-border text-xs text-brand-brown shadow-soft animate-gentle-float">
          <Heart className="w-3.5 h-3.5 text-brand-terracotta fill-brand-terracotta animate-pulse" />
          <span className="font-medium tracking-wide">Mother & Daughter Handcrafted Creative Studio</span>
          <span className="text-[10px] bg-brand-sage/40 text-brand-sageDark font-semibold px-2 py-0.5 rounded-full ml-1">
            Handmade in India
          </span>
        </div>

        {/* Major Brand Heading with Animated Pencil Accent */}
        <div className="relative inline-block">
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-brand-brown leading-[1.08]">
            Two makers, <br />
            <span className="font-accent font-normal text-3xl sm:text-5xl md:text-6xl text-brand-terracotta inline-block mt-1 animate-wiggle">
              one little world of creativity.
            </span>
          </h1>

          {/* Beti's Animated Pencil Sketching right beside the title */}
          <div className="hidden sm:block absolute -right-24 top-6 pointer-events-auto">
            <AnimatedPencil size="sm" />
          </div>
        </div>

        <p className="text-sm sm:text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed font-normal">
          Welcome to <span className="font-semibold text-brand-brown">{BRAND_CONFIG.defaultBrandName}</span>.
          Discover handcrafted everlasting crochet & pipe cleaner bouquets and charming accessories, alongside fine hand-drawn graphite portraits, sketches, and traditional Lippan mirror art.
        </p>

        {/* Three Primary Action Buttons with 3D Tactile Feedback */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Link href="/crochet">
            <Button
              variant="crochet"
              size="lg"
              className="clay-button group shadow-soft hover:shadow-hover text-white transition-all"
            >
              <Flower2 className="w-4 h-4 mr-1.5 text-white group-hover:rotate-45 transition-transform" />
              Crochet Corner
            </Button>
          </Link>
          <Link href="/pipe-cleaner">
            <Button
              variant="art"
              size="lg"
              className="clay-button group shadow-soft hover:shadow-hover text-brand-brown bg-[#EBCB80] hover:bg-[#dfbd6b] border border-[#C9A356] transition-all"
            >
              <Sparkles className="w-4 h-4 mr-1.5 text-brand-terracotta group-hover:scale-110 transition-transform" />
              Pipe Cleaner Crafts
            </Button>
          </Link>
          <Link href="/art">
            <Button
              variant="art"
              size="lg"
              className="clay-button group shadow-soft hover:shadow-hover text-white transition-all"
            >
              <Palette className="w-4 h-4 mr-1.5 text-white group-hover:scale-110 transition-transform" />
              Art Studio & Lippan
            </Button>
          </Link>
        </div>
      </div>

      {/* Connecting Wavy Yarn Thread Animation */}
      <InteractiveThread />

      {/* Visual Composition: 3D Interactive Triptych */}
      <div className="mt-4 sm:mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
        {/* Left: 3D Tilt Crochet Spotlight */}
        <div className="md:col-span-4">
          <TiltCard maxTilt={10} className="w-full">
            <div className="group relative rounded-3xl overflow-hidden bg-brand-creamDark border border-brand-border shadow-card aspect-[4/5] transform md:-rotate-1 transition-all duration-300 hover:shadow-hover">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkvhBPwpzGB59IjgrFRTrK1ri9sBDYQOdnZ3G214ykdA&s=10"
                alt="Handmade crochet tulips in pastel wrap"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/75 via-brand-brown/15 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[11px] uppercase tracking-wider text-crochet-accent font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-crochet-accent animate-ping" />
                  Handcrafted Stitches & Floral Art
                </span>
                <h3 className="font-serif text-2xl font-bold mt-1">
                  Everlasting Crochet Flora
                </h3>
                <p className="text-xs text-brand-cream/85 mt-1">
                  Milk cotton petals that never wilt or fade
                </p>
                <div className="mt-3">
                  <Link
                    href="/crochet"
                    className="inline-flex items-center text-xs font-semibold text-white/95 hover:text-white underline underline-offset-4"
                  >
                    Browse Bouquets & Pouches →
                  </Link>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Center: The Studio Story & Interactive Mascot Buddy */}
        <div className="md:col-span-4">
          <TiltCard maxTilt={6} className="w-full">
            <div className="rounded-3xl p-6 sm:p-8 bg-brand-creamLight/95 backdrop-blur-xs border-2 border-brand-border shadow-card text-center flex flex-col justify-between items-center aspect-auto md:aspect-[4/5] relative overflow-hidden group">
              {/* Cute Washi Tape at Top Corner */}
              <div className="washi-tape absolute -top-1.5 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded-sm text-[10px] font-sans font-bold text-brand-brown/80 tracking-wider">
                STUDIO PROMISE
              </div>

              {/* The Interactive Yarn Mascot "Woolly" */}
              <div className="my-auto flex flex-col items-center justify-center pt-2">
                <YarnMascot size="md" showSpeechBubble={true} />

                <h3 className="font-serif text-2xl font-bold text-brand-brown mt-3 leading-snug">
                  Crafted with patience, not mass production.
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed mt-2 max-w-xs">
                  Every flower stem, sling bag, charcoal portrait, and mandala is handmade by mother & daughter with genuine love.
                </p>
              </div>

              {/* Link to Story */}
              <div className="pt-4 border-t border-brand-borderLight w-full flex items-center justify-between px-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-terracotta hover:underline"
                >
                  Read Our Story <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-xs text-brand-muted font-accent">
                  Est. 2024
                </span>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Right: 3D Tilt Fine Art Spotlight */}
        <div className="md:col-span-4">
          <TiltCard maxTilt={10} className="w-full">
            <div className="group relative rounded-3xl overflow-hidden bg-brand-creamDark border border-brand-border shadow-card aspect-[4/5] transform md:rotate-1 transition-all duration-300 hover:shadow-hover">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkz8bJu-1pydWXjfSak0eoW8fscwR0GOQnhuyJ12o-wQ&s=10"
                alt="Fine hand-drawn portrait sketch on archival paper"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-brown/75 via-brand-brown/15 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[11px] uppercase tracking-wider text-brand-yellow font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-brand-yellow animate-ping" />
                  Fine Art & Soulful Portraits
                </span>
                <h3 className="font-serif text-2xl font-bold mt-1">
                  Soulful Graphite Portraits
                </h3>
                <p className="text-xs text-brand-cream/85 mt-1">
                  Hand-drawn from your treasured family photos
                </p>
                <div className="mt-3">
                  <Link
                    href="/art"
                    className="inline-flex items-center text-xs font-semibold text-white/95 hover:text-white underline underline-offset-4"
                  >
                    Browse Artwork & Portraits →
                  </Link>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
