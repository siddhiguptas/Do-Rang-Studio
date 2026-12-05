"use client";

import React, { createContext, useContext } from "react";
import { BRAND_CONFIG } from "@/lib/config/brand";
import type { ResolvedStoreSettings } from "@/features/settings/queries";

const DEFAULT_SETTINGS: ResolvedStoreSettings = {
  brandName: BRAND_CONFIG.defaultBrandName,
  tagline: BRAND_CONFIG.tagline,
  whatsappNumber: BRAND_CONFIG.whatsappNumber,
  instagramUrl: BRAND_CONFIG.instagramUrl,
  instagramHandle: BRAND_CONFIG.instagramHandle,
  emailAddress: "contact@dorangstudio.com",
  announcementText: "Two makers, one little world of creativity • Custom orders welcomed",
  isAnnouncementActive: true,
  isAcceptingCommissions: true,
};

const SiteSettingsContext = createContext<ResolvedStoreSettings>(DEFAULT_SETTINGS);

export function SiteSettingsProvider({
  settings,
  children,
}: {
  settings: ResolvedStoreSettings;
  children: React.ReactNode;
}) {
  return (
    <SiteSettingsContext.Provider value={settings}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

/**
 * Access live studio settings (WhatsApp number, Instagram link, brand copy)
 * synced from Supabase `/admin/settings`, with BRAND_CONFIG defaults.
 */
export function useSiteSettings(): ResolvedStoreSettings {
  return useContext(SiteSettingsContext);
}
