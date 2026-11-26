"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type AdminEnquiry = {
  id: string;
  name: string;
  email: string | null;
  phone: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
};

export async function getEnquiriesAdmin(): Promise<AdminEnquiry[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    console.error("Error loading enquiries:", error);
    return [];
  }

  return data;
}

export async function toggleEnquiryRead(id: string, is_read: boolean) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("enquiries")
    .update({ is_read })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to toggle read state: ${error.message}`);
  }

  revalidatePath("/admin/enquiries");
  return { success: true };
}

export async function deleteEnquiry(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("enquiries").delete().eq("id", id);

  if (error) {
    throw new Error(`Failed to delete enquiry: ${error.message}`);
  }

  revalidatePath("/admin/enquiries");
  return { success: true };
}
