import { ContactForm } from "./contact-form";
import { Badge } from "@/components/ui/badge";
import { getResolvedStoreSettings } from "@/features/settings/queries";
import { createWhatsAppUrl } from "@/lib/utils";
import { MessageCircle, Mail, MapPin, Sparkles, Heart } from "lucide-react";

export const metadata = {
  title: "Contact Us | Do Rang Studio",
  description:
    "Get in touch with the mother-daughter creators at Do Rang Studio for crochet inquiries, portrait questions, or general help.",
};

export default async function ContactPage() {
  const { whatsappNumber, emailAddress } = await getResolvedStoreSettings();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16">
      <div className="text-center mb-12 max-w-2xl mx-auto">
        <Badge variant="warm" className="mb-3">
          <Sparkles className="w-3.5 h-3.5 mr-1 text-brand-terracotta" />
          Get in Touch
        </Badge>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand-brown">
          Say Hello to the Studio
        </h1>
        <p className="mt-3 text-xs sm:text-sm text-brand-muted leading-relaxed">
          Have a question about a crochet piece, custom portrait, care instructions, or delivery? We would love to hear from you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Info Column */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white rounded-3xl border border-brand-sand p-6 shadow-soft space-y-4">
            <h3 className="font-serif text-lg font-bold text-brand-brown">
              Studio Direct
            </h3>

            <div className="space-y-3.5 text-xs">
              <a
                href={createWhatsAppUrl(whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 p-3 rounded-2xl bg-[#EAF9EE] border border-[#B2E8C2] text-[#136C3D] hover:bg-[#D5F4DE] transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-[#1EBE5D] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">WhatsApp Studio</span>
                  <span className="text-[11px] text-[#136C3D]">Direct creator chat</span>
                </div>
              </a>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-brand-cream/50 border border-brand-sand text-brand-brown">
                <Mail className="w-5 h-5 text-brand-terracotta flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Email Inquiries</span>
                  <span className="text-[11px] text-brand-muted">
                    {emailAddress || "contact@dorangstudio.com"}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-2xl bg-brand-cream/50 border border-brand-sand text-brand-brown">
                <MapPin className="w-5 h-5 text-crochet-primary flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Studio Location</span>
                  <span className="text-[11px] text-brand-muted">All-India Courier Dispatch</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-brand-cream/60 border border-brand-sand text-xs text-brand-muted space-y-2">
            <h4 className="font-serif text-sm font-bold text-brand-brown flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-brand-terracotta fill-brand-terracotta" />
              <span>Personal Attention</span>
            </h4>
            <p className="leading-relaxed">
              We are a genuine family craft studio, not an automated warehouse. We read every message and respond thoughtfully.
            </p>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="md:col-span-2">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
