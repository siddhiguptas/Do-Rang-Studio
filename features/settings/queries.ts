import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { normalizeWhatsAppNumber, stripWrappingQuotes } from "@/lib/utils";
import { SiteSettings, FAQItem, DepartmentType } from "@/types";

export interface ResolvedStoreSettings {
  brandName: string;
  tagline: string;
  whatsappNumber: string;
  instagramUrl: string;
  instagramHandle: string;
  emailAddress: string | null;
  announcementText: string;
  isAnnouncementActive: boolean;
  isAcceptingCommissions: boolean;
}

/**
 * Extracts a clean @handle from any Instagram profile or share URL.
 */
export function extractInstagramHandle(
  url?: string | null,
  fallbackHandle: string = BRAND_CONFIG.instagramHandle
): string {
  if (!url) return fallbackHandle;
  try {
    const parsed = new URL(url);
    const segment = parsed.pathname.split("/").filter(Boolean)[0];
    if (segment && !["p", "reel", "stories", "explore"].includes(segment)) {
      return `@${segment.replace(/^@/, "")}`;
    }
  } catch {
    // Ignore malformed URLs and fall back cleanly
  }
  return fallbackHandle;
}

const fetchCachedSiteSettings = unstable_cache(
  async (): Promise<SiteSettings | null> => {
    try {
      const supabase = createPublicClient();
      const { data, error } = await supabase
        .from("site_settings")
        .select("*")
        .limit(1)
        .single();

      if (error || !data) {
        return null;
      }

      return data;
    } catch {
      return null;
    }
  },
  ["site-settings"],
  {
    revalidate: 3600,
    tags: ["site-settings"],
  }
);

/**
 * Fetches cached dynamic site settings from Supabase (refreshed hourly or instantly on admin save).
 */
export async function getSiteSettings(): Promise<SiteSettings | null> {
  return fetchCachedSiteSettings();
}

/**
 * Returns normalized storefront settings with BRAND_CONFIG defaults cleanly merged.
 */
export async function getResolvedStoreSettings(): Promise<ResolvedStoreSettings> {
  const settings = await getSiteSettings();
  const instagramUrl =
    stripWrappingQuotes(settings?.instagram_url) || BRAND_CONFIG.instagramUrl;
  const cleanWhatsapp = normalizeWhatsAppNumber(
    settings?.whatsapp_number,
    BRAND_CONFIG.whatsappNumber
  );

  return {
    brandName: stripWrappingQuotes(settings?.brand_name) || BRAND_CONFIG.defaultBrandName,
    tagline: stripWrappingQuotes(settings?.tagline) || BRAND_CONFIG.tagline,
    whatsappNumber: cleanWhatsapp,
    instagramUrl,
    instagramHandle: extractInstagramHandle(instagramUrl, BRAND_CONFIG.instagramHandle),
    emailAddress: stripWrappingQuotes(settings?.email_address) || "contact@dorangstudio.com",
    announcementText:
      stripWrappingQuotes(settings?.announcement_text) ||
      "Two makers, one little world of creativity • Custom orders welcomed",
    isAnnouncementActive: settings?.is_announcement_active ?? true,
    isAcceptingCommissions: settings?.is_accepting_commissions ?? true,
  };
}

/**
 * Fetches active FAQ items optionally filtered by department (cached via Next.js Data Cache)
 */
export async function getFaqItems(department?: DepartmentType): Promise<FAQItem[]> {
  return unstable_cache(
    async () => {
      const supabase = createPublicClient();

      let query = supabase
        .from("faq_items")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (department) {
        query = query.eq("department", department);
      }

      const { data, error } = await query;
      if (error) {
        console.error("Error fetching FAQ items:", error);
        return [];
      }

      return data || [];
    },
    ["faq-items", department || "all"],
    { revalidate: 300, tags: ["faqs"] }
  )();
}
