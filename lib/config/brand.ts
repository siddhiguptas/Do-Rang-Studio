/**
 * Global Brand Configuration Fallbacks
 * Configurable brand identity matching Do Rang Studio
 */
export const BRAND_CONFIG = {
  defaultBrandName: process.env.NEXT_PUBLIC_DEFAULT_BRAND_NAME || "Do Rang Studio",
  tagline: "Two makers, one little world of creativity.",
  subTagline: "Handcrafted Crochet Blooms • Soulful Charcoal Portraits • Sacred Art",
  whatsappNumber: process.env.NEXT_PUBLIC_DEFAULT_WHATSAPP_NUMBER || "919876543210",
  instagramUrl: "https://instagram.com/dorangstudio",
  pinterestUrl: "https://pinterest.com/dorangstudio",
  currencySymbol: "₹",
  departments: {
    crochet: {
      id: "crochet",
      name: "Crochet Corner",
      makerTitle: "Mother's Crochet & Knitting Studio",
      makerRole: "The Mother (Mummy) — Yarn Artisan & Knitting Craftsman",
      description: "Everlasting crochet bouquets, whimsical phone bags, floral hair accessories, and cozy knit creations crafted stitch by stitch with soft combed milk cotton.",
      accentColor: "#C6D0B8",
      darkColor: "#7E8C6E",
      badgeText: "Hand-Stitched",
    },
    art: {
      id: "art",
      name: "Art Studio",
      makerTitle: "Daughter's Fine Art Studio",
      makerRole: "The Daughter (Beti) — Portraitist, Sketch Artist & Illustrator",
      description: "Realistic charcoal & graphite portraits, expressive pencil sketches, Pichwai devotional paintings, and meditative sacred mandalas.",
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
