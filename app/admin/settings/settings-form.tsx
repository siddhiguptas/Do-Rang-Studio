"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { updateSiteSettings, type SiteSettingsPayload } from "@/features/settings/admin-actions";
import {
  Settings,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
  Instagram,
  Mail,
  Sparkles,
  Megaphone,
} from "lucide-react";

export function SiteSettingsForm({
  initialSettings,
}: {
  initialSettings: SiteSettingsPayload | null;
}) {
  const router = useRouter();

  const [brandName, setBrandName] = useState(initialSettings?.brand_name || "Do Rang Studio");
  const [tagline, setTagline] = useState(
    initialSettings?.tagline || "Two makers, one little world of creativity"
  );
  const [whatsappNumber, setWhatsappNumber] = useState(
    initialSettings?.whatsapp_number || "917309260482"
  );
  const [emailAddress, setEmailAddress] = useState(initialSettings?.email_address || "");
  const [instagramUrl, setInstagramUrl] = useState(
    initialSettings?.instagram_url ||
      "https://www.instagram.com/mummys_crochet.corner?utm_source=qr&avpt=M2tsd3oyMTQwZDBn"
  );
  const [announcementText, setAnnouncementText] = useState(
    initialSettings?.announcement_text ||
      "Two makers, one little world of creativity • Custom orders welcomed"
  );
  const [isAnnouncementActive, setIsAnnouncementActive] = useState(
    initialSettings?.is_announcement_active ?? true
  );
  const [heroTitle, setHeroTitle] = useState(
    initialSettings?.hero_title || "Handmade Crochet, Pipe Cleaner Crafts & Fine Art from Two Generations"
  );
  const [heroSubtitle, setHeroSubtitle] = useState(
    initialSettings?.hero_subtitle ||
      "Everlasting crochet & pipe cleaner blooms by mother. Cherished charcoal portraits, sketches & Lippan art by daughter."
  );
  const [footerText, setFooterText] = useState(
    initialSettings?.footer_text ||
      "Handcrafted with love in our family studio. All creations packaged with personalized care."
  );
  const [isAcceptingCommissions, setIsAcceptingCommissions] = useState(
    initialSettings?.is_accepting_commissions ?? true
  );

  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const cleanWhatsapp = whatsappNumber.replace(/\D/g, "");
      if (cleanWhatsapp.length < 10) {
        setErrorMsg("Please enter a valid 10+ digit WhatsApp business number.");
        setIsSaving(false);
        return;
      }

      const res = await updateSiteSettings({
        brand_name: brandName.trim(),
        tagline: tagline.trim(),
        whatsapp_number: cleanWhatsapp,
        email_address: emailAddress.trim() || null,
        instagram_url: instagramUrl.trim() || null,
        announcement_text: announcementText.trim(),
        is_announcement_active: isAnnouncementActive,
        hero_title: heroTitle.trim(),
        hero_subtitle: heroSubtitle.trim(),
        footer_text: footerText.trim(),
        is_accepting_commissions: isAcceptingCommissions,
      });

      if (!res.success) {
        setErrorMsg(res.error || "Failed to update settings.");
      } else {
        setSuccessMsg("Settings updated! Changes will appear immediately on your website.");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("An unexpected error occurred.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="max-w-2xl mx-auto space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
          Website & Business Settings
        </h2>
        <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
          Update your store name, business WhatsApp number, announcement banner, and homepage texts.
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Main Settings Card */}
      <div className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-8 shadow-soft space-y-6">
        {/* Brand & Tagline */}
        <div className="space-y-4">
          <h3 className="font-serif text-base font-bold text-brand-brown border-b border-brand-sand pb-2">
            1. Brand Identity
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Brand Name
              </label>
              <input
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
              />
            </div>
          </div>
        </div>

        {/* WhatsApp & Contact */}
        <div className="space-y-4 pt-2">
          <h3 className="font-serif text-base font-bold text-brand-brown border-b border-brand-sand pb-2">
            2. Customer Communication
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                WhatsApp Business Number *
              </label>
              <div className="relative">
                <MessageCircle className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3.5" />
                <input
                  type="tel"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="917309260482"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta font-mono"
                />
              </div>
              <span className="text-[11px] text-brand-muted mt-1 block">
                Include country code (e.g. 917309260482). Used for all customer WhatsApp orders.
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Instagram URL
              </label>
              <div className="relative">
                <Instagram className="w-4 h-4 text-brand-terracotta absolute left-3.5 top-3.5" />
                <input
                  type="url"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  placeholder="https://www.instagram.com/mummys_crochet.corner?utm_source=qr&avpt=M2tsd3oyMTQwZDBn"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
              Contact Email (Optional)
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-brand-muted absolute left-3.5 top-3.5" />
              <input
                type="email"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                placeholder="studio@dorang.in"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
              />
            </div>
          </div>
        </div>

        {/* Announcement Banner */}
        <div className="space-y-4 pt-2">
          <div className="flex items-center justify-between border-b border-brand-sand pb-2">
            <h3 className="font-serif text-base font-bold text-brand-brown flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-amber-700" />
              <span>3. Top Announcement Banner</span>
            </h3>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isAnnouncementActive}
                onChange={(e) => setIsAnnouncementActive(e.target.checked)}
                className="rounded text-brand-terracotta focus:ring-brand-terracotta"
              />
              <span className="text-xs font-semibold text-brand-brown">
                Show Banner
              </span>
            </label>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
              Banner Message
            </label>
            <input
              type="text"
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
            />
          </div>
        </div>

        {/* Commissions Availability Toggle */}
        <div className="space-y-4 pt-2">
          <h3 className="font-serif text-base font-bold text-brand-brown border-b border-brand-sand pb-2">
            4. Custom Commissions
          </h3>

          <label className="flex items-start gap-3 p-4 rounded-2xl bg-brand-cream/50 border border-brand-sand cursor-pointer">
            <input
              type="checkbox"
              checked={isAcceptingCommissions}
              onChange={(e) => setIsAcceptingCommissions(e.target.checked)}
              className="mt-1 rounded text-brand-terracotta focus:ring-brand-terracotta"
            />
            <div>
              <span className="font-serif text-sm font-bold text-brand-brown block">
                Accepting Bespoke Commissions
              </span>
              <span className="text-xs text-brand-muted mt-0.5 block">
                When enabled, the custom order request form is active and customers can submit personalized requests.
              </span>
            </div>
          </label>
        </div>

        {/* Save Button */}
        <div className="pt-4 border-t border-brand-sand flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-md disabled:opacity-50"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving Website Settings...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Save All Settings</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
