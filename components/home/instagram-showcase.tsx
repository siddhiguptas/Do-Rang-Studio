import { BRAND_CONFIG } from "@/lib/config/brand";
import { SectionHeader } from "@/components/ui/section-header";
import { Instagram, ArrowUpRight } from "lucide-react";

export interface InstagramShowcaseProps {
  instagramUrl?: string;
  instagramHandle?: string;
}

export function InstagramShowcase({
  instagramUrl = BRAND_CONFIG.instagramUrl,
  instagramHandle = BRAND_CONFIG.instagramHandle,
}: InstagramShowcaseProps) {
  const showcasePosts = [
    {
      image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80",
      caption: "Wrapping our signature pastel tulip bouquets on Sunday morning. 🌸",
      likes: "Crochet Corner",
    },
    {
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
      caption: "Mapping charcoal skin tones with a tortillon blending stump. 🎨",
      likes: "Art Studio",
    },
    {
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80",
      caption: "Joining nine retro daisy granny squares into a cross-body bag. 🌼",
      likes: "Crochet Corner",
    },
    {
      image: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=600&q=80",
      caption: "Finishing touches of gold leaf foil on traditional Pichwai sacred art. ✨",
      likes: "Art Studio",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF5F1] border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Follow Our Daily Journey"
          title={`Moments from ${instagramHandle}`}
          subtitle="Behind-the-scenes sketches, yarn dyeing notes, and packaging timelapses shared with our little community on Instagram."
          action={
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-brand-cream border border-brand-border text-brand-brown hover:bg-brand-brown hover:text-white transition-colors shadow-xs"
            >
              <Instagram className="w-3.5 h-3.5" />
              Follow on Instagram <ArrowUpRight className="w-3 h-3" />
            </a>
          }
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {showcasePosts.map((post, idx) => (
            <a
              key={idx}
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-3xl overflow-hidden relative aspect-square bg-brand-creamDark border border-brand-border shadow-soft block"
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-brown/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] font-bold text-brand-yellow uppercase tracking-wider block">
                  {post.likes}
                </span>
                <p className="text-xs line-clamp-2 mt-1 leading-snug">
                  {post.caption}
                </p>
                <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-white/90">
                  <Instagram className="w-3 h-3" />
                  <span>View Post</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
