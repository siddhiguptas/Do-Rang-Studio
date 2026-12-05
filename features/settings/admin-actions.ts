"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { normalizeWhatsAppNumber, stripWrappingQuotes } from "@/lib/utils";

export type SiteSettingsPayload = {
  brand_name: string;
  tagline: string;
  whatsapp_number: string;
  email_address?: string | null;
  instagram_url?: string | null;
  youtube_url?: string | null;
  pinterest_url?: string | null;
  announcement_text: string;
  is_announcement_active: boolean;
  hero_title: string;
  hero_subtitle: string;
  hero_image_url?: string | null;
  footer_text: string;
  commission_notice?: string | null;
  is_accepting_commissions: boolean;
};

export async function getSiteSettingsAdmin() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .limit(1)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

export async function updateSiteSettings(payload: SiteSettingsPayload) {
  const supabase = await createClient();

  const sanitizedPayload: SiteSettingsPayload = {
    ...payload,
    brand_name: stripWrappingQuotes(payload.brand_name) || "Do Rang Studio",
    tagline: stripWrappingQuotes(payload.tagline),
    whatsapp_number: normalizeWhatsAppNumber(payload.whatsapp_number),
    email_address: stripWrappingQuotes(payload.email_address) || null,
    instagram_url: stripWrappingQuotes(payload.instagram_url) || null,
    announcement_text: stripWrappingQuotes(payload.announcement_text),
    footer_text: stripWrappingQuotes(payload.footer_text),
  };

  // Find existing settings row ID
  const { data: existing } = await supabase
    .from("site_settings")
    .select("id")
    .limit(1)
    .single();

  let error;
  if (existing?.id) {
    const res = await supabase
      .from("site_settings")
      .update({
        ...sanitizedPayload,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id);
    error = res.error;
  } else {
    const res = await supabase
      .from("site_settings")
      .insert({
        ...sanitizedPayload,
        updated_at: new Date().toISOString(),
      });
    error = res.error;
  }

  if (error) {
    console.error("Failed to update site settings:", error);
    return { success: false, error: error.message };
  }

  revalidateTag("site-settings");
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");

  return { success: true };
}
