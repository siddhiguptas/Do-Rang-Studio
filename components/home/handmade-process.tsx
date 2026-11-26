import { SectionHeader } from "@/components/ui/section-header";
import { MessageSquareHeart, Layers, Scissors, PackageCheck } from "lucide-react";

export function HandmadeProcess() {
  const steps = [
    {
      number: "01",
      icon: MessageSquareHeart,
      title: "Story & Discussion",
      description:
        "Every piece begins with a personal conversation. We understand your colors, occasion, and emotional intent over WhatsApp.",
    },
    {
      number: "02",
      icon: Layers,
      title: "Honest Materials",
      description:
        "We source combed milk cotton yarn that won't pill, and heavy archival Italian paper that preserves graphite for generations.",
    },
    {
      number: "03",
      icon: Scissors,
      title: "Patient Crafting",
      description:
        "Stitch by stitch, stroke by stroke. A 5-stem bouquet takes 12 hours of hook-work; a portrait takes days of fine charcoal shading.",
    },
    {
      number: "04",
      icon: PackageCheck,
      title: "Hand-Packed with Care",
      description:
        "Carefully nestled in eco-friendly Kraft wrapping, sealed with wax and a handwritten note from the mother-daughter duo.",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#EFE8DA]/40 border-y border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Art of Patience"
          title="From Worktable to Your Hands"
          subtitle="We deliberately reject rush-orders and automated factories. Here is how every single creation is thoughtfully brought to life."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-3xl bg-brand-creamLight border border-brand-border p-7 shadow-soft flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-accent text-3xl font-bold text-brand-terracotta">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-brand-creamDark border border-brand-border flex items-center justify-center text-brand-brown">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-brand-brown">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs text-brand-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
