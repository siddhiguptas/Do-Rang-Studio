import { getAllFaqsAdmin } from "@/features/settings/faq-actions";
import { FaqManager } from "./faq-manager";

export const revalidate = 0;

export default async function AdminFaqPage() {
  const faqs = await getAllFaqsAdmin();

  return (
    <div className="py-2">
      <FaqManager initialFaqs={faqs} />
    </div>
  );
}
