"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { DepartmentType, ProductAvailability } from "@/types";
import { DEFAULT_PIPE_CLEANER_CATEGORIES } from "@/features/products/queries";

export type AdminProduct = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  original_price: number | null;
  category_id: string | null;
  department: DepartmentType;
  creator_label: string | null;
  availability: ProductAvailability;
  stock_quantity: number | null;
  is_made_to_order: boolean;
  estimated_production_days: number;
  materials: string | null;
  dimensions: string | null;
  care_instructions: string | null;
  customization_available: boolean;
  is_featured: boolean;
  is_bestseller: boolean;
  is_published: boolean;
  created_at: string;
  product_images: {
    id: string;
    image_url: string;
    is_primary: boolean;
    sort_order: number;
  }[];
  product_variants: {
    id: string;
    name: string;
    variant_value: string;
    price_adjustment: number;
    stock_quantity: number | null;
    is_available: boolean;
  }[];
  categories: {
    id: string;
    name: string;
    department: DepartmentType;
  } | null;
};

export type ProductFormPayload = {
  name: string;
  slug?: string;
  description: string;
  price: number;
  original_price?: number | null;
  category_id?: string | null;
  department: DepartmentType;
  creator_label?: string | null;
  availability: ProductAvailability;
  stock_quantity?: number | null;
  is_made_to_order?: boolean;
  estimated_production_days?: number;
  materials?: string | null;
  dimensions?: string | null;
  care_instructions?: string | null;
  customization_available?: boolean;
  is_featured?: boolean;
  is_bestseller?: boolean;
  is_published?: boolean;
  images: {
    image_url: string;
    alt_text?: string;
    is_primary: boolean;
  }[];
  variants?: {
    name: string;
    variant_value: string;
    price_adjustment?: number;
    stock_quantity?: number | null;
    is_available?: boolean;
  }[];
};

export async function getAdminProducts(): Promise<AdminProduct[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(`
      id,
      name,
      slug,
      description,
      price,
      original_price,
      category_id,
      department,
      creator_label,
      availability,
      stock_quantity,
      is_made_to_order,
      estimated_production_days,
      materials,
      dimensions,
      care_instructions,
      customization_available,
      is_featured,
      is_bestseller,
      is_published,
      created_at,
      product_images (
        id,
        image_url,
        is_primary,
        sort_order
      ),
      product_variants (
        id,
        name,
        variant_value,
        price_adjustment,
        stock_quantity,
        is_available
      ),
      categories (
        id,
        name,
        department
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error loading admin products:", error);
    return [];
  }

  return (data as unknown as AdminProduct[]) || [];
}

export async function getProductById(id: string): Promise<AdminProduct | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(`
      id,
      name,
      slug,
      description,
      price,
      original_price,
      category_id,
      department,
      creator_label,
      availability,
      stock_quantity,
      is_made_to_order,
      estimated_production_days,
      materials,
      dimensions,
      care_instructions,
      customization_available,
      is_featured,
      is_bestseller,
      is_published,
      created_at,
      product_images (
        id,
        image_url,
        is_primary,
        sort_order
      ),
      product_variants (
        id,
        name,
        variant_value,
        price_adjustment,
        stock_quantity,
        is_available
      ),
      categories (
        id,
        name,
        department
      )
    `)
    .eq("id", id)
    .single();

  if (error || !data) {
    console.error("Error fetching product by ID:", error);
    return null;
  }

  return data as unknown as AdminProduct;
}

export async function getCategoriesForAdmin() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, department, is_active, sort_order, parent_id")
    .order("department", { ascending: true })
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Error fetching admin categories:", error);
    return [];
  }

  const result = data || [];
  if (!result.some((c) => c.department === "pipecleaner")) {
    const pcDefaults = DEFAULT_PIPE_CLEANER_CATEGORIES.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      department: c.department,
      is_active: c.is_active,
      sort_order: c.sort_order,
    }));
    return [...result, ...pcDefaults];
  }

  return result;
}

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

export async function createProduct(payload: ProductFormPayload) {
  const supabase = await createClient();

  const slug = payload.slug?.trim() || generateSlug(payload.name);

  // 1. Insert product record
  const { data: product, error: productError } = await supabase
    .from("products")
    .insert({
      name: payload.name.trim(),
      slug,
      description: payload.description.trim(),
      price: payload.price,
      original_price: payload.original_price || null,
      category_id: payload.category_id || null,
      department: payload.department,
      creator_label:
        payload.creator_label ||
        (payload.department === "crochet"
          ? "Crochet Collection"
          : payload.department === "pipecleaner"
          ? "Pipe Cleaner Crafts"
          : "Art Studio & Lippan"),
      availability: payload.availability,
      stock_quantity: payload.stock_quantity ?? null,
      is_made_to_order: payload.is_made_to_order ?? true,
      estimated_production_days: payload.estimated_production_days ?? 5,
      materials: payload.materials || null,
      dimensions: payload.dimensions || null,
      care_instructions: payload.care_instructions || null,
      customization_available: payload.customization_available ?? true,
      is_featured: payload.is_featured ?? false,
      is_bestseller: payload.is_bestseller ?? false,
      is_published: payload.is_published ?? true,
    })
    .select("id, slug")
    .single();

  if (productError || !product) {
    console.error("Failed to insert product:", productError);
    return { success: false, error: productError?.message || "Could not save creation." };
  }

  // 2. Insert product images
  if (payload.images && payload.images.length > 0) {
    const imagesToInsert = payload.images.map((img, idx) => ({
      product_id: product.id,
      image_url: img.image_url,
      alt_text: img.alt_text || payload.name,
      sort_order: idx,
      is_primary: img.is_primary || idx === 0,
    }));

    const { error: imgError } = await supabase
      .from("product_images")
      .insert(imagesToInsert);

    if (imgError) {
      console.error("Failed to save product images:", imgError);
    }
  }

  // 3. Insert variants if provided
  if (payload.variants && payload.variants.length > 0) {
    const variantsToInsert = payload.variants.map((v) => ({
      product_id: product.id,
      name: v.name.trim(),
      variant_value: v.variant_value.trim(),
      price_adjustment: v.price_adjustment ?? 0,
      stock_quantity: v.stock_quantity ?? null,
      is_available: v.is_available ?? true,
    }));

    const { error: varError } = await supabase
      .from("product_variants")
      .insert(variantsToInsert);

    if (varError) {
      console.error("Failed to save variants:", varError);
    }
  }

  revalidateTag("products");
  revalidateTag("catalog");
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/crochet");
  revalidatePath("/pipe-cleaner");
  revalidatePath("/art");
  revalidatePath("/");

  return { success: true, productId: product.id, slug: product.slug };
}

export async function updateProduct(id: string, payload: ProductFormPayload) {
  const supabase = await createClient();

  // 1. Update product base info
  const { error: updateError } = await supabase
    .from("products")
    .update({
      name: payload.name.trim(),
      description: payload.description.trim(),
      price: payload.price,
      original_price: payload.original_price || null,
      category_id: payload.category_id || null,
      department: payload.department,
      creator_label: payload.creator_label || null,
      availability: payload.availability,
      stock_quantity: payload.stock_quantity ?? null,
      is_made_to_order: payload.is_made_to_order ?? true,
      estimated_production_days: payload.estimated_production_days ?? 5,
      materials: payload.materials || null,
      dimensions: payload.dimensions || null,
      care_instructions: payload.care_instructions || null,
      customization_available: payload.customization_available ?? true,
      is_featured: payload.is_featured ?? false,
      is_bestseller: payload.is_bestseller ?? false,
      is_published: payload.is_published ?? true,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (updateError) {
    console.error("Failed to update product:", updateError);
    return { success: false, error: updateError.message };
  }

  // 2. Refresh images: delete existing and re-insert
  if (payload.images && payload.images.length > 0) {
    await supabase.from("product_images").delete().eq("product_id", id);

    const imagesToInsert = payload.images.map((img, idx) => ({
      product_id: id,
      image_url: img.image_url,
      alt_text: img.alt_text || payload.name,
      sort_order: idx,
      is_primary: img.is_primary || idx === 0,
    }));

    await supabase.from("product_images").insert(imagesToInsert);
  }

  // 3. Refresh variants if provided
  if (payload.variants) {
    await supabase.from("product_variants").delete().eq("product_id", id);

    if (payload.variants.length > 0) {
      const variantsToInsert = payload.variants.map((v) => ({
        product_id: id,
        name: v.name.trim(),
        variant_value: v.variant_value.trim(),
        price_adjustment: v.price_adjustment ?? 0,
        stock_quantity: v.stock_quantity ?? null,
        is_available: v.is_available ?? true,
      }));

      await supabase.from("product_variants").insert(variantsToInsert);
    }
  }

  revalidateTag("products");
  revalidateTag("catalog");
  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}/edit`);
  revalidatePath("/shop");
  revalidatePath("/crochet");
  revalidatePath("/pipe-cleaner");
  revalidatePath("/art");
  revalidatePath("/");

  return { success: true };
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();

  // Check if product is referenced in order intents
  const { data: orderItemRefs } = await supabase
    .from("order_intent_items")
    .select("id")
    .eq("product_id", id)
    .limit(1);

  if (orderItemRefs && orderItemRefs.length > 0) {
    // Cannot hard delete due to ON DELETE RESTRICT foreign key
    // Safely unpublish and mark sold out instead
    await supabase
      .from("products")
      .update({
        is_published: false,
        availability: "sold_out",
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);

    revalidateTag("products");
    revalidateTag("catalog");
    revalidatePath("/admin/products");
    revalidatePath("/shop");
    revalidatePath("/");
    return {
      success: true,
      archivedInstead: true,
      message: "Creation is referenced in customer order history. It has been archived and hidden from the storefront.",
    };
  }

  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) {
    console.error("Failed to delete product:", error);
    return { success: false, error: error.message };
  }

  revalidateTag("products");
  revalidateTag("catalog");
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/crochet");
  revalidatePath("/pipe-cleaner");
  revalidatePath("/art");
  revalidatePath("/");

  return { success: true };
}

export async function updateProductAvailability(
  id: string,
  availability: ProductAvailability
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("products")
    .update({ availability, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to update product availability: ${error.message}`);
  }

  revalidateTag("products");
  revalidateTag("catalog");
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/crochet");
  revalidatePath("/pipe-cleaner");
  revalidatePath("/art");
  revalidatePath("/");
  return { success: true };
}

export async function toggleProductPublished(id: string, is_published: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("products")
    .update({ is_published, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to toggle product status: ${error.message}`);
  }

  revalidateTag("products");
  revalidateTag("catalog");
  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath("/");
  return { success: true };
}
