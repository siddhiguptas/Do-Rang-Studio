"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { JournalPostType, JournalPostWithRelations } from "@/types";

export type JournalPostPayload = {
  title: string;
  slug?: string;
  content: string;
  post_type: JournalPostType;
  product_id?: string | null;
  is_published?: boolean;
  images: {
    image_url: string;
    caption?: string | null;
  }[];
};

function generateSlug(text: string): string {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const randomSuffix = Math.random().toString(36).substring(2, 6);
  return `${base}-${randomSuffix}`;
}

export async function getAllJournalPostsAdmin(): Promise<JournalPostWithRelations[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("journal_posts")
    .select(`
      *,
      images:journal_images(*),
      product:products(id, name, slug, price, department)
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching admin journal posts:", error);
    return [];
  }

  return (data as unknown as JournalPostWithRelations[]) || [];
}

export async function createJournalPost(payload: JournalPostPayload) {
  const supabase = await createClient();

  const slug = payload.slug?.trim() || generateSlug(payload.title);

  const { data: post, error: postError } = await supabase
    .from("journal_posts")
    .insert({
      title: payload.title.trim(),
      slug,
      content: payload.content.trim(),
      post_type: payload.post_type,
      product_id: payload.product_id || null,
      is_published: payload.is_published ?? true,
      published_at: new Date().toISOString(),
    })
    .select("id, slug")
    .single();

  if (postError || !post) {
    console.error("Failed to create journal post:", postError);
    return { success: false, error: postError?.message || "Failed to create post" };
  }

  if (payload.images && payload.images.length > 0) {
    const imagesToInsert = payload.images.map((img, idx) => ({
      journal_post_id: post.id,
      image_url: img.image_url,
      caption: img.caption || null,
      sort_order: idx,
    }));

    await supabase.from("journal_images").insert(imagesToInsert);
  }

  revalidateTag("journal");
  revalidatePath("/journal");
  revalidatePath("/admin/journal");
  revalidatePath("/");

  return { success: true, postId: post.id, slug: post.slug };
}

export async function deleteJournalPost(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("journal_posts").delete().eq("id", id);

  if (error) {
    console.error("Failed to delete journal post:", error);
    return { success: false, error: error.message };
  }

  revalidateTag("journal");
  revalidatePath("/journal");
  revalidatePath("/admin/journal");
  return { success: true };
}
