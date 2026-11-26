import { createClient } from "@/lib/supabase/server";
import { JournalPostWithRelations, JournalPostType } from "@/types";

/**
 * Fetches published creative journal posts with images and optional linked product
 */
export async function getPublishedJournalPosts(
  postType?: JournalPostType
): Promise<JournalPostWithRelations[]> {
  const supabase = await createClient();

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
}

/**
 * Fetches single journal post by slug
 */
export async function getJournalPostBySlug(
  slug: string
): Promise<JournalPostWithRelations | null> {
  const supabase = await createClient();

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
}
