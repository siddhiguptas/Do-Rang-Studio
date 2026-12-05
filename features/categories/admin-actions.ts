"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { DepartmentType } from "@/types";
import { DEFAULT_PIPE_CLEANER_CATEGORIES } from "@/features/products/queries";

export type AdminCategory = {
  id: string;
  name: string;
  slug: string;
  department: DepartmentType;
  description: string | null;
  parent_id: string | null;
  cover_image: string | null;
  sort_order: number;
  is_active: boolean;
  product_count?: number;
};

export type CategoryPayload = {
  name: string;
  slug?: string;
  department: DepartmentType;
  description?: string | null;
  parent_id?: string | null;
  cover_image?: string | null;
  sort_order?: number;
  is_active?: boolean;
};

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function getAllCategoriesAdmin(): Promise<AdminCategory[]> {
  const supabase = await createClient();

  const { data: categories, error } = await supabase
    .from("categories")
    .select(`
      id,
      name,
      slug,
      department,
      description,
      parent_id,
      cover_image,
      sort_order,
      is_active
    `)
    .order("department", { ascending: true })
    .order("sort_order", { ascending: true });

  if (error || !categories) {
    console.error("Error fetching categories:", error);
    return [];
  }

  // Count products in each category
  const { data: products } = await supabase
    .from("products")
    .select("category_id");

  const counts: Record<string, number> = {};
  if (products) {
    for (const p of products) {
      if (p.category_id) {
        counts[p.category_id] = (counts[p.category_id] || 0) + 1;
      }
    }
  }

  const result: AdminCategory[] = categories.map((c) => ({
    ...c,
    product_count: counts[c.id] || 0,
  }));

  if (!result.some((c) => c.department === "pipecleaner")) {
    const pcDefaults: AdminCategory[] = DEFAULT_PIPE_CLEANER_CATEGORIES.map((pc) => ({
      ...pc,
      product_count: 0,
    }));
    return [...result, ...pcDefaults];
  }

  return result;
}

export async function createCategory(payload: CategoryPayload) {
  const supabase = await createClient();

  const slug = payload.slug?.trim() || generateSlug(payload.name);

  const { data, error } = await supabase
    .from("categories")
    .insert({
      name: payload.name.trim(),
      slug,
      department: payload.department,
      description: payload.description?.trim() || null,
      parent_id: payload.parent_id || null,
      cover_image: payload.cover_image || null,
      sort_order: payload.sort_order ?? 0,
      is_active: payload.is_active ?? true,
    })
    .select("id")
    .single();

  if (error) {
    console.error("Failed to create category:", error);
    return { success: false, error: error.message };
  }

  revalidateTag("categories");
  revalidateTag("catalog");
  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/crochet");
  revalidatePath("/pipe-cleaner");
  revalidatePath("/art");

  return { success: true, categoryId: data?.id };
}

export async function updateCategory(id: string, payload: CategoryPayload) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("categories")
    .update({
      name: payload.name.trim(),
      department: payload.department,
      description: payload.description?.trim() || null,
      parent_id: payload.parent_id || null,
      cover_image: payload.cover_image || null,
      sort_order: payload.sort_order ?? 0,
      is_active: payload.is_active ?? true,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    console.error("Failed to update category:", error);
    return { success: false, error: error.message };
  }

  revalidateTag("categories");
  revalidateTag("catalog");
  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/crochet");
  revalidatePath("/pipe-cleaner");
  revalidatePath("/art");

  return { success: true };
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();

  // Products referencing this category will have category_id set to null automatically by DB schema ON DELETE SET NULL
  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) {
    console.error("Failed to delete category:", error);
    return { success: false, error: error.message };
  }

  revalidateTag("categories");
  revalidateTag("catalog");
  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/crochet");
  revalidatePath("/pipe-cleaner");
  revalidatePath("/art");

  return { success: true };
}

export async function toggleCategoryActive(id: string, is_active: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("categories")
    .update({ is_active, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to toggle category: ${error.message}`);
  }

  revalidateTag("categories");
  revalidateTag("catalog");
  revalidatePath("/admin/categories");
  revalidatePath("/shop");
  revalidatePath("/crochet");
  revalidatePath("/pipe-cleaner");
  revalidatePath("/art");

  return { success: true };
}
