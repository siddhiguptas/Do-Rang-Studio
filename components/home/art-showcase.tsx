import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function ArtShowcase() {
  const artMediums = [
    {
      title: "Charcoal & Graphite Portraits",
      subtitle: "Drawn from your photographs",
      description: "Expressive monochrome portraiture capturing the soul and likeness on heavy archival Fabriano paper.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmt_FG7YlR7Dnd1UI84BOj_ICNNtLhYakY-ee5hItuNQ&s=10",
      tag: "Fine Hand-Drawn",
      slug: "pencil-and-charcoal-portraits",
    },
    {
      title: "Traditional Lippan Art & Mirrors",
      subtitle: "Kutch mud & mirror relief",
      description: "Authentic mud relief patterns adorned with shimmering diamond glass mirrors that reflect natural ambient light.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvbAZE3LvyJ8Sjbd8vo7hqJ7o3RFnEcc4agfkbqYChFw&s=10",
      tag: "Mud & Mirror Art",
      slug: "lippan-art",
    },
    {
      title: "Sacred Pichwai & Devotional Art",
      subtitle: "Traditional Indian heritage",
      description: "Intricately detailed devotional paintings of Shrinathji, sacred Kamdhenu cows, and festive lotus motifs.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREGK0z0K7xZbvtoAr4BuduJHYQWIsFcRwoIee-HCfWlg&s=10",
      tag: "Traditional Art",
      slug: "devotional-and-traditional-art",
    },
    {
      title: "Intricate Sacred Mandalas",
      subtitle: "Meditative geometric patterns",
      description: "Hand-inked symmetry and layered concentric rings drawn with fine technical pigment pens.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1CnGLItVUU3OfQkTt7j4PSAhd3teAW3No1HZIe4O_yA&s=10",
      tag: "Meditative Ink",
      slug: "mandala-art",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FAF5F1] border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Fine Lines & Timeless Depth"
          title="Art Studio Gallery"
          subtitle="Every sketch, Lippan mirror panel, and painting is crafted with patience on archival surfaces. Original hand-drawn and sculpted labors of love."
          action={
            <Link href="/art">
              <Button variant="art" size="md">
                View Full Art Portfolio <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artMediums.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl bg-brand-creamLight border border-art-border overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 flex flex-col"
            >
              <Link
                href={`/art?category=${item.slug}`}
                className="aspect-[4/3] bg-[#F7F4EE] p-3 sm:p-3.5 overflow-hidden relative flex items-center justify-center block"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain rounded-2xl drop-shadow-xs transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-brand-brown text-white shadow-xs z-10 border border-brand-brown/40">
                  {item.tag}
                </span>
              </Link>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-medium text-brand-terracotta uppercase tracking-wider block mb-1">
                    {item.subtitle}
                  </span>
                  <Link href={`/art?category=${item.slug}`}>
                    <h3 className="font-serif text-xl font-bold text-brand-brown group-hover:text-brand-terracotta transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-brand-muted mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-brand-borderLight flex items-center justify-between">
                  <Link
                    href={`/commissions?dept=art`}
                    className="text-xs font-semibold text-brand-terracotta hover:underline"
                  >
                    Commission this style →
                  </Link>
                  <Link
                    href={`/art?category=${item.slug}`}
                    className="text-xs font-medium text-brand-muted hover:text-brand-brown"
                  >
                    View gallery
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
