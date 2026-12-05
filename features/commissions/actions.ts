"use server";

import { createClient } from "@/lib/supabase/server";
import { commissionFormSchema, type CommissionFormValues } from "@/lib/validations";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { createWhatsAppUrl, normalizeWhatsAppNumber } from "@/lib/utils";

export type CommissionActionResult = {
  success: boolean;
  commissionId?: string;
  whatsappUrl?: string;
  error?: string;
};

/**
 * Saves a bespoke commission request and associated reference images,
 * then generates a pre-formatted WhatsApp chat link for direct discussion.
 */
export async function submitCommissionRequest(
  input: CommissionFormValues & { honeypot?: string }
): Promise<CommissionActionResult> {
  // Anti-bot honeypot check
  if (input.honeypot) {
    return { success: true, whatsappUrl: `https://wa.me/${BRAND_CONFIG.whatsappNumber}` };
  }

  const validation = commissionFormSchema.safeParse(input);
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0]?.message || "Invalid commission details",
    };
  }

  const {
    customer_name,
    customer_phone,
    customer_email,
    department,
    creation_type,
    description,
    preferred_colors,
    budget,
    deadline,
    additional_notes,
    reference_image_urls,
  } = validation.data;

  const supabase = await createClient();

  const fullDescription = [
    creation_type ? `Craft Type: ${creation_type}` : "",
    description,
    additional_notes ? `Additional Notes: ${additional_notes}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  // 1. Generate ID upfront so RLS doesn't require public SELECT permission
  const commissionId = crypto.randomUUID();

  const { error: commissionError } = await supabase
    .from("commission_requests")
    .insert({
      id: commissionId,
      customer_name,
      customer_phone,
      customer_email: customer_email || null,
      department,
      description: fullDescription,
      preferred_colors: preferred_colors || null,
      budget: budget || null,
      deadline: deadline ? deadline : null,
      status: "new",
    });

  if (commissionError) {
    console.error("Commission submission failed:", commissionError);
    return {
      success: false,
      error: "Unable to submit commission request. Please try again or chat with us directly.",
    };
  }

  // 2. Insert reference images if uploaded
  if (reference_image_urls && reference_image_urls.length > 0) {
    const imagesToInsert = reference_image_urls.map((url) => ({
      commission_request_id: commissionId,
      image_url: url,
    }));

    await supabase.from("commission_images").insert(imagesToInsert);
  }

  // 3. Fetch store WhatsApp number
  const { data: settings } = await supabase
    .from("site_settings")
    .select("whatsapp_number")
    .single();

  const storePhone = normalizeWhatsAppNumber(
    settings?.whatsapp_number,
    BRAND_CONFIG.whatsappNumber
  );

  // 4. Build courteous pre-filled WhatsApp message
  let msg = `🎨 *CUSTOM COMMISSION INQUIRY — DO RANG STUDIO* 🌸\n\n`;
  msg += `Hello! I would like to inquire about a custom commission:\n\n`;
  const deptLabel =
    department === "crochet"
      ? "Crochet Corner"
      : department === "pipecleaner"
      ? "Pipe Cleaner Crafts"
      : "Art Studio & Lippan Art";
  msg += `• *Department:* ${deptLabel}\n`;
  msg += `• *My Name:* ${customer_name}\n`;
  msg += `• *Phone:* ${customer_phone}\n`;
  if (budget) msg += `• *Approximate Budget:* ${budget}\n`;
  if (deadline) msg += `• *Target Date/Event:* ${deadline}\n`;
  if (preferred_colors) msg += `• *Color Preferences:* ${preferred_colors}\n`;
  msg += `\n*Details / Vision:*\n"${description}"\n`;

  if (reference_image_urls && reference_image_urls.length > 0) {
    msg += `\n*Reference Images Attached:* ${reference_image_urls.length} photo(s)\n`;
  }

  msg += `\nLooking forward to discussing the creation with you! ✨`;

  const whatsappUrl = createWhatsAppUrl(storePhone, msg);

  return {
    success: true,
    commissionId,
    whatsappUrl,
  };
}
