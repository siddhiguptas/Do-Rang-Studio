import { createClient } from "@/lib/supabase/server";
import { SiteSettings, FAQItem, DepartmentType } from "@/types";

/**
 * Fetches dynamic site settings from Supabase, or returns fallback brand settings
 */
export async function getSiteSettings(): Promise<SiteSettings | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .limit(1)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

/**
 * Fetches active FAQ items optionally filtered by department
 */
export async function getFaqItems(department?: DepartmentType): Promise<FAQItem[]> {
  const supabase = await createClient();

  let query = supabase
    .from("faq_items")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (department) {
    query = query.eq("department", department);
  }

  const { data, error } = await query;
  if (error) {
    console.error("Error fetching FAQ items:", error);
    return [];
  }

  return data || [];
}
