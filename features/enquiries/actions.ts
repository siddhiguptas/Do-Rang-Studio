"use server";

import { createClient } from "@/lib/supabase/server";
import { enquirySchema, type EnquiryFormValues } from "@/lib/validations";

export type EnquiryActionResult = {
  success: boolean;
  message?: string;
  error?: string;
};

/**
 * Submits a contact inquiry to the database
 */
export async function submitEnquiry(
  input: EnquiryFormValues & { honeypot?: string }
): Promise<EnquiryActionResult> {
  // Anti-bot honeypot check
  if (input.honeypot) {
    return { success: true, message: "Thank you for your message." };
  }

  const validation = enquirySchema.safeParse(input);
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0]?.message || "Invalid input",
    };
  }

  const { name, phone, email, subject, message } = validation.data;
  const supabase = await createClient();

  const { error } = await supabase.from("enquiries").insert({
    name,
    phone,
    email: email || null,
    subject: subject || null,
    message,
    is_read: false,
  });

  if (error) {
    console.error("Enquiry submission failed:", error);
    return {
      success: false,
      error: "Unable to submit your message. Please connect with us directly on WhatsApp.",
    };
  }

  return {
    success: true,
    message: "Thank you! Your message has been received. We will get back to you shortly.",
  };
}
