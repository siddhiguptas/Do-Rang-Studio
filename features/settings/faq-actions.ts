"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { DepartmentType, FAQItem } from "@/types";

export type FaqPayload = {
  question: string;
  answer: string;
  department: DepartmentType;
  sort_order?: number;
  is_active?: boolean;
};

export async function getAllFaqsAdmin(): Promise<FAQItem[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("faq_items")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    console.error("Error fetching FAQs:", error);
    return [];
  }

  return data;
}

export async function createFaq(payload: FaqPayload) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("faq_items")
    .insert({
      question: payload.question.trim(),
      answer: payload.answer.trim(),
      department: payload.department,
      sort_order: payload.sort_order ?? 0,
      is_active: payload.is_active ?? true,
    })
    .select("id")
    .single();

  if (error) {
    console.error("Failed to create FAQ:", error);
    return { success: false, error: error.message };
  }

  revalidateTag("faqs");
  revalidatePath("/faq");
  revalidatePath("/admin/faq");
  return { success: true, id: data?.id };
}

export async function updateFaq(id: string, payload: FaqPayload) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("faq_items")
    .update({
      question: payload.question.trim(),
      answer: payload.answer.trim(),
      department: payload.department,
      sort_order: payload.sort_order ?? 0,
      is_active: payload.is_active ?? true,
    })
    .eq("id", id);

  if (error) {
    console.error("Failed to update FAQ:", error);
    return { success: false, error: error.message };
  }

  revalidateTag("faqs");
  revalidatePath("/faq");
  revalidatePath("/admin/faq");
  return { success: true };
}

export async function deleteFaq(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("faq_items").delete().eq("id", id);

  if (error) {
    console.error("Failed to delete FAQ:", error);
    return { success: false, error: error.message };
  }

  revalidateTag("faqs");
  revalidatePath("/faq");
  revalidatePath("/admin/faq");
  return { success: true };
}

export async function toggleFaqActive(id: string, is_active: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("faq_items")
    .update({ is_active })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to toggle FAQ: ${error.message}`);
  }

  revalidateTag("faqs");
  revalidatePath("/faq");
  revalidatePath("/admin/faq");
  return { success: true };
}
