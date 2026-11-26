"use server";

import { createClient } from "@/lib/supabase/server";
import { OrderIntentWithItems, OrderIntentStatus } from "@/types";
import { revalidatePath } from "next/cache";

/**
 * Fetches all order intents with snapshot items for the admin portal
 */
export async function getOrderIntents(): Promise<OrderIntentWithItems[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("order_intents")
    .select(`
      *,
      items:order_intent_items(*)
    `)
    .order("created_at", { ascending: false });

  if (error || !data) {
    console.error("Error fetching order intents for admin:", error);
    return [];
  }

  return (data as unknown as OrderIntentWithItems[]) || [];
}

/**
 * Updates an order intent status (Admin only)
 */
export async function updateOrderIntentStatus(
  orderId: string,
  status: OrderIntentStatus
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  // Verify that requester is an active admin
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "admin") {
    return { success: false, error: "Only administrators can update order status." };
  }

  const { error } = await supabase
    .from("order_intents")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", orderId);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath("/admin/orders");
  return { success: true };
}
