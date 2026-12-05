import { getFaqItems } from "@/features/settings/queries";
import { FaqAccordion } from "./faq-accordion";
import { SectionHeader } from "@/components/ui/section-header";

export const revalidate = 60;

export const metadata = {
  title: "Frequently Asked Questions | Do Rang Studio",
  description:
    "Common questions about custom orders, handmade crochet bouquet care, portrait commission process, and courier delivery across India.",
};

export default async function FaqPage() {
  const faqs = await getFaqItems();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16">
      <SectionHeader
        eyebrow="Help & Information"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our handmade process, custom commissions, timelines, and all-India courier delivery."
        className="mb-8 sm:mb-10"
      />

      <FaqAccordion items={faqs} />
    </div>
  );
}
