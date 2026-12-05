import type { Metadata } from "next";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { getResolvedStoreSettings } from "@/features/settings/queries";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${BRAND_CONFIG.defaultBrandName} — Two makers, one little world of creativity`,
    template: `%s | ${BRAND_CONFIG.defaultBrandName}`,
  },
  description:
    "A mother-daughter creative studio celebrating handmade artistry. Hand-stitched crochet bouquets, whimsical phone bags, fine charcoal portraits, pencil sketches, and sacred mandala art.",
  keywords: [
    "crochet bouquet",
    "handmade crochet bags",
    "custom portrait sketch",
    "charcoal portrait",
    "mandala art",
    "Do Rang Studio",
    "handmade gifts India",
  ],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getResolvedStoreSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.brandName,
    description:
      "A mother-daughter creative studio celebrating handmade artistry. Hand-stitched crochet bouquets, whimsical phone bags, fine charcoal portraits, pencil sketches, and sacred mandala art.",
    url: "https://dorangstudio.in",
    telephone: `+${settings.whatsappNumber}`,
    priceRange: "₹₹",
    founder: [
      { "@type": "Person", name: "Mother (Knitting & Crochet Artisan)" },
      { "@type": "Person", name: "Daughter (Sketch & Portrait Artist)" },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-brand-cream text-brand-brown selection:bg-brand-sage/40 selection:text-brand-brown font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
