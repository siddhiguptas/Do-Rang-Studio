import { getPublishedProducts } from "@/features/products/queries";
import { getResolvedStoreSettings } from "@/features/settings/queries";
import { HeroSection } from "@/components/home/hero-section";
import { MeetTheMakers } from "@/components/home/meet-the-makers";
import { CrochetShowcase } from "@/components/home/crochet-showcase";
import { PipeCleanerShowcase } from "@/components/home/pipecleaner-showcase";
import { ArtShowcase } from "@/components/home/art-showcase";
import { FeaturedCreations } from "@/components/home/featured-creations";
import { CustomCommissionsCta } from "@/components/home/custom-commissions-cta";
import { HandmadeProcess } from "@/components/home/handmade-process";
import { NewArrivals } from "@/components/home/new-arrivals";
import { InstagramShowcase } from "@/components/home/instagram-showcase";
import { InteractiveStitchToy } from "@/components/home/interactive-stitch-toy";

export const revalidate = 60; // Revalidate dynamic catalog every 60 seconds

export default async function HomePage() {
  // Parallel server-side data fetching from Supabase
  const [featuredProducts, recentProducts, settings] = await Promise.all([
    getPublishedProducts({ isFeatured: true, limit: 8 }),
    getPublishedProducts({ limit: 4 }),
    getResolvedStoreSettings(),
  ]);

  return (
    <div className="space-y-4 pb-0">
      {/* A. Hero Section */}
      <HeroSection />

      {/* B. Interactive "Try It" Stitch & Sketch Toy */}
      <InteractiveStitchToy />

      {/* C. Meet Our Two Makers */}
      <MeetTheMakers />

      {/* D. Crochet Corner Showcase */}
      <CrochetShowcase />

      {/* E. Pipe Cleaner Crafts Showcase */}
      <PipeCleanerShowcase />

      {/* F. Art Studio & Lippan Art Showcase */}
      <ArtShowcase />

      {/* G. Featured Creations (Dynamic Supabase Data) */}
      <FeaturedCreations products={featuredProducts} />

      {/* H. Custom Commissions */}
      <CustomCommissionsCta />

      {/* I. Handmade Process (4-Step Flow) */}
      <HandmadeProcess />

      {/* J. New Arrivals */}
      <NewArrivals products={recentProducts} />

      {/* K. Instagram Showcase */}
      <InstagramShowcase
        instagramUrl={settings.instagramUrl}
        instagramHandle={settings.instagramHandle}
      />
    </div>
  );
}
