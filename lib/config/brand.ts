/**
 * Global Brand Configuration Fallbacks
 * Configurable brand identity matching Do Rang Studio
 */
export const BRAND_CONFIG = {
  defaultBrandName: process.env.NEXT_PUBLIC_DEFAULT_BRAND_NAME || "Do Rang Studio",
  tagline: "Two makers, one little world of creativity.",
  subTagline: "Handcrafted Crochet & Pipe Cleaner Blooms • Soulful Charcoal Portraits & Lippan Art",
  whatsappNumber: process.env.NEXT_PUBLIC_DEFAULT_WHATSAPP_NUMBER || "919876543210",
  instagramUrl: "https://instagram.com/dorangstudio",
  pinterestUrl: "https://pinterest.com/dorangstudio",
  currencySymbol: "₹",
  departments: {
    crochet: {
      id: "crochet",
      name: "Crochet & Pipe Cleaner Crafts",
      makerTitle: "Mother's Crochet & Craft Studio",
      makerRole: "The Mother (Mummy) — Yarn Artisan, Pipe Cleaner Craftsman & Knitter",
      description: "Everlasting crochet & pipe cleaner bouquets, fuzzy tulip pots, whimsical phone bags, floral hair accessories, and cozy knit creations crafted loop by loop with motherly care.",
      accentColor: "#C6D0B8",
      darkColor: "#7E8C6E",
      badgeText: "Hand-Crafted",
    },
    art: {
      id: "art",
      name: "Art Studio & Lippan Art",
      makerTitle: "Daughter's Fine Art & Lippan Studio",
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
