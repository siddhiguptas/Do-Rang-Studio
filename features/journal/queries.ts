import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { JournalPostWithRelations, JournalPostType } from "@/types";

/**
 * Fetches published creative journal posts with images and optional linked product (cached ISR)
 */
export async function getPublishedJournalPosts(
  postType?: JournalPostType
): Promise<JournalPostWithRelations[]> {
  return unstable_cache(
    async () => {
      const supabase = createPublicClient();

      let query = supabase
        .from("journal_posts")
        .select(`
          *,
          images:journal_images(*),
          product:products(id, name, slug, price, department)
        `)
        .eq("is_published", true)
        .order("published_at", { ascending: false });

      if (postType) {
        query = query.eq("post_type", postType);
      }

      const { data, error } = await query;
      if (error) {
        console.error("Error fetching journal posts:", error);
        return [];
      }

      return (data as unknown as JournalPostWithRelations[]) || [];
    },
    ["journal-posts", postType || "all"],
    { revalidate: 60, tags: ["journal", "catalog"] }
  )();
}

/**
 * Fetches single journal post by slug (cached ISR)
 */
export async function getJournalPostBySlug(
  slug: string
): Promise<JournalPostWithRelations | null> {
  return unstable_cache(
    async () => {
      const supabase = createPublicClient();

      const { data, error } = await supabase
        .from("journal_posts")
        .select(`
          *,
          images:journal_images(*),
          product:products(id, name, slug, price, department)
        `)
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (error || !data) {
        return null;
      }

      return data as unknown as JournalPostWithRelations;
    },
    ["journal-post", slug],
    { revalidate: 60, tags: ["journal", "catalog"] }
  )();
}
