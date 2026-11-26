"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { DepartmentType } from "@/types";

export type CommissionWithImages = {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email: string | null;
  department: DepartmentType;
  description: string;
  preferred_colors: string | null;
  budget: string | null;
  deadline: string | null;
  status: "new" | "in_discussion" | "accepted" | "in_progress" | "completed" | "declined";
  private_admin_notes: string | null;
  created_at: string;
  commission_images: { id: string; image_url: string }[];
};

export async function getCommissionRequests(): Promise<CommissionWithImages[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("commission_requests")
    .select(`
      id,
      customer_name,
      customer_phone,
      customer_email,
      department,
      description,
      preferred_colors,
      budget,
      deadline,
      status,
      private_admin_notes,
      created_at,
      commission_images (
        id,
        image_url
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error loading commissions:", error);
    return [];
  }

  return (data as unknown as CommissionWithImages[]) || [];
}

export async function updateCommissionStatus(
  id: string,
  status: CommissionWithImages["status"]
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("commission_requests")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to update commission status: ${error.message}`);
  }

  revalidatePath("/admin/requests");
  revalidatePath("/admin/commissions");
  return { success: true };
}

export async function updateCommissionNotes(id: string, notes: string) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("commission_requests")
    .update({ private_admin_notes: notes.trim(), updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) {
    throw new Error(`Failed to update notes: ${error.message}`);
  }

  revalidatePath("/admin/requests");
  revalidatePath("/admin/commissions");
  return { success: true };
}
