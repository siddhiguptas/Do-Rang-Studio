import { getPublishedProducts } from "@/features/products/queries";
import { getPublishedJournalPosts } from "@/features/journal/queries";
import { getSiteSettings } from "@/features/settings/queries";
import { HeroSection } from "@/components/home/hero-section";
import { MeetTheMakers } from "@/components/home/meet-the-makers";
import { CrochetShowcase } from "@/components/home/crochet-showcase";
import { PipeCleanerShowcase } from "@/components/home/pipecleaner-showcase";
import { ArtShowcase } from "@/components/home/art-showcase";
import { FeaturedCreations } from "@/components/home/featured-creations";
import { CreativeJournalPreview } from "@/components/home/creative-journal-preview";
import { CustomCommissionsCta } from "@/components/home/custom-commissions-cta";
import { HandmadeProcess } from "@/components/home/handmade-process";
import { NewArrivals } from "@/components/home/new-arrivals";
import { InstagramShowcase } from "@/components/home/instagram-showcase";
import { InteractiveStitchToy } from "@/components/home/interactive-stitch-toy";

export const revalidate = 60; // Revalidate dynamic catalog every 60 seconds

export default async function HomePage() {
  // Parallel server-side data fetching from Supabase
  const [featuredProducts, recentProducts, journalPosts, siteSettings] = await Promise.all([
    getPublishedProducts({ isFeatured: true, limit: 8 }),
    getPublishedProducts({ limit: 4 }),
    getPublishedJournalPosts(),
    getSiteSettings(),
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

      {/* E. Featured Creations (Dynamic Supabase Data) */}
      <FeaturedCreations products={featuredProducts} />

      {/* F. The Creative Journal (Dynamic Supabase Posts) */}
      <CreativeJournalPreview posts={journalPosts.slice(0, 3)} />

      {/* G. Custom Commissions */}
      <CustomCommissionsCta />

      {/* H. Handmade Process (4-Step Flow) */}
      <HandmadeProcess />

      {/* I. New Arrivals */}
      <NewArrivals products={recentProducts} />

      {/* J. Instagram Showcase */}
      <InstagramShowcase instagramUrl={siteSettings?.instagram_url || undefined} />
    </div>
  );
}
