import { normalizeWhatsAppNumber, stripWrappingQuotes } from "@/lib/utils";

/**
 * Global Brand Configuration Fallbacks
 * Configurable brand identity matching Do Rang Studio
 */
export const BRAND_CONFIG = {
  defaultBrandName:
    stripWrappingQuotes(process.env.NEXT_PUBLIC_DEFAULT_BRAND_NAME) || "Do Rang Studio",
  tagline: "Two makers, one little world of creativity.",
  subTagline: "Handcrafted Crochet & Pipe Cleaner Blooms • Soulful Charcoal Portraits & Lippan Art",
  whatsappNumber: normalizeWhatsAppNumber(
    process.env.NEXT_PUBLIC_DEFAULT_WHATSAPP_NUMBER,
    "917309260482"
  ),
  instagramUrl: "https://www.instagram.com/do_rang_studio/",
  instagramHandle: "@do_rang_studio",
  pinterestUrl: "https://pinterest.com/dorangstudio",
  currencySymbol: "₹",
  departments: {
    crochet: {
      id: "crochet",
      name: "Crochet Corner",
      makerTitle: "Handcrafted Crochet Studio",
      makerRole: "The Mother (Mummy) — Yarn Artisan, Knitter & Creator",
      description: "Everlasting hand-stitched crochet bouquets, granny square slings, mobile pouches, delicate hair accessories, and cozy knit treasures.",
      accentColor: "#C6D0B8",
      darkColor: "#7E8C6E",
      badgeText: "Hand-Stitched",
    },
    pipecleaner: {
      id: "pipecleaner",
      name: "Pipe Cleaner Crafts",
      makerTitle: "Pipe Cleaner Craft Wing",
      makerRole: "The Mother (Mummy) — Fuzzy Chenille Craftsman & Floral Sculptor",
      description: "Velvety fuzzy chenille flower bouquets, bendable tulips, desktop flower planters, cute keychains, festive diyas, and wearable flora.",
      accentColor: "#EAD7B0",
      darkColor: "#A07931",
      badgeText: "Velvety Craft",
    },
    art: {
      id: "art",
      name: "Art Studio & Lippan Art",
      makerTitle: "Fine Art & Lippan Studio",
      makerRole: "The Daughter (Beti) — Portraitist, Sketch Artist & Lippan Artisan",
      description: "Realistic charcoal & graphite portraits, expressive pencil sketches, traditional Lippan mud relief mirror murals, and meditative sacred Pichwai paintings.",
      accentColor: "#E8BFC1",
      darkColor: "#604E40",
      badgeText: "Fine Hand-Drawn",
    },
  },
  freeTierLimits: {
    maxImageUploadSizeMB: 2,
    targetCompressedWidth: 1400,
    webpQuality: 0.82,
  },
} as const;
