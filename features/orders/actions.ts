"use server";

import { createClient } from "@/lib/supabase/server";
import { formatWhatsAppOrderMessage, buildWhatsAppUrl } from "./whatsapp";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { normalizeWhatsAppNumber } from "@/lib/utils";
import { z } from "zod";

const orderSubmissionSchema = z.object({
  customer_name: z.string().min(2, "Please enter your name"),
  customer_phone: z.string().min(10, "Please enter a valid 10-digit WhatsApp phone number"),
  customer_email: z.string().email("Invalid email").optional().or(z.literal("")),
  customer_city: z.string().min(2, "Please enter your delivery city"),
  customer_pincode: z.string().optional().nullable(),
  customer_notes: z.string().max(500).optional().nullable(),
  items: z.array(
    z.object({
      id: z.string().optional(),
      productId: z.string().uuid("Invalid product ID"),
      quantity: z.number().int().min(1, "Quantity must be at least 1"),
      selectedVariants: z
        .array(
          z.object({
            name: z.string(),
            value: z.string(),
            priceAdjustment: z.number().default(0),
          })
        )
        .optional(),
      customizationNote: z.string().optional(),
    })
  ).min(1, "Your cart is empty"),
});

export type OrderSubmissionInput = z.infer<typeof orderSubmissionSchema>;

export type PlaceOrderResult = {
  success: boolean;
  orderReference?: string;
  whatsappUrl?: string;
  rawMessage?: string;
  error?: string;
};

/**
 * Validates the cart against live database records, calculates trusted subtotal,
 * records the order intent snapshot, and generates the pre-filled WhatsApp dispatch URL.
 */
export async function placeOrderOnWhatsApp(
  input: OrderSubmissionInput
): Promise<PlaceOrderResult> {
  const validation = orderSubmissionSchema.safeParse(input);
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0]?.message || "Invalid order information",
    };
  }

  const {
    customer_name,
    customer_phone,
    customer_email,
    customer_city,
    customer_pincode,
    customer_notes,
    items,
  } = validation.data;

  const supabase = await createClient();

  // 1. Fetch live products from database to ensure trusted prices and active availability
  const productIds = items.map((i) => i.productId);
  const { data: dbProducts, error: dbProductsError } = await supabase
    .from("products")
    .select("id, name, slug, price, availability, stock_quantity, is_published")
    .in("id", productIds);

  if (dbProductsError || !dbProducts) {
    console.error("Database query failed during order placement:", dbProductsError);
    return {
      success: false,
      error: "Unable to verify current product prices. Please try again or message us on WhatsApp.",
    };
  }

  const productsMap = new Map(dbProducts.map((p) => [p.id, p]));

  // 2. Validate availability and stock against live database records
  const validatedItems: Array<{
    productId: string;
    name: string;
    slug: string;
    unitPrice: number;
    quantity: number;
    itemSubtotal: number;
    selectedVariants?: Array<{ name: string; value: string }>;
    customizationNote?: string;
  }> = [];

  for (const cartItem of items) {
    const product = productsMap.get(cartItem.productId);

    if (!product || !product.is_published) {
      return {
        success: false,
        error: `A product in your cart is no longer available. Please review your basket.`,
      };
    }

    if (product.availability === "sold_out") {
      return {
        success: false,
        error: `"${product.name}" is currently sold out and cannot be purchased.`,
      };
    }

    if (product.availability === "commission_only") {
      return {
        success: false,
        error: `"${product.name}" is a commission-only portfolio artwork and cannot be ordered directly through the shopping cart.`,
      };
    }

    if (product.availability === "one_of_a_kind" && cartItem.quantity > 1) {
      return {
        success: false,
        error: `"${product.name}" is a one-of-a-kind piece (maximum 1 per order).`,
      };
    }

    if (
      product.availability === "ready_to_ship" &&
      product.stock_quantity !== null &&
      product.stock_quantity > 1 &&
      cartItem.quantity > product.stock_quantity
    ) {
      return {
        success: false,
        error: `Requested quantity for "${product.name}" exceeds available studio stock (${product.stock_quantity}).`,
      };
    }

    // Calculate trusted price including variant adjustments
    const variantAdjustment = (cartItem.selectedVariants || []).reduce(
      (sum, v) => sum + (v.priceAdjustment || 0),
      0
    );
    const unitPrice = product.price + variantAdjustment;
    const itemSubtotal = unitPrice * cartItem.quantity;

    validatedItems.push({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      unitPrice,
      quantity: cartItem.quantity,
      itemSubtotal,
      selectedVariants: cartItem.selectedVariants?.map((v) => ({ name: v.name, value: v.value })),
      customizationNote: cartItem.customizationNote,
    });
  }

  // 3. Compute trusted total
  const trustedSubtotal = validatedItems.reduce((sum, item) => sum + item.itemSubtotal, 0);

  // 4. Generate unique human-readable order reference: DR-XXXX
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  const orderReference = `DR-${randomSuffix}`;

  // 5. Generate ID upfront so RLS doesn't require public SELECT permission
  const orderIntentId = crypto.randomUUID();

  const { error: orderInsertError } = await supabase
    .from("order_intents")
    .insert({
      id: orderIntentId,
      reference_number: orderReference,
      customer_name,
      customer_phone,
      customer_email: customer_email || null,
      customer_city,
      customer_pincode: customer_pincode || null,
      customer_notes: customer_notes || null,
      subtotal: trustedSubtotal,
      status: "awaiting_whatsapp_confirmation",
    });

  if (orderInsertError) {
    console.error("Order intent insert failed:", orderInsertError);
    return {
      success: false,
      error: "Unable to record order intent in database. Please check your connection or contact us directly.",
    };
  }

  // 6. Insert snapshot items
  const orderItemsToInsert = validatedItems.map((item) => ({
    order_intent_id: orderIntentId,
    product_id: item.productId,
    product_name_snapshot: item.name,
    product_slug_snapshot: item.slug,
    unit_price_snapshot: item.unitPrice,
    selected_variants: item.selectedVariants ? JSON.stringify(item.selectedVariants) : "[]",
    quantity: item.quantity,
    item_subtotal: item.itemSubtotal,
  }));

  const { error: itemsInsertError } = await supabase
    .from("order_intent_items")
    .insert(orderItemsToInsert);

  if (itemsInsertError) {
    console.error("Order items insert warning:", itemsInsertError);
    // Continue so customer can still chat with creator
  }

  // 7. Retrieve business WhatsApp phone number from site settings
  const { data: settings } = await supabase
    .from("site_settings")
    .select("whatsapp_number")
    .single();

  const businessPhone = normalizeWhatsAppNumber(
    settings?.whatsapp_number,
    BRAND_CONFIG.whatsappNumber
  );

  // 8. Generate WhatsApp formatted message
  const rawMessage = formatWhatsAppOrderMessage({
    orderReference,
    items: validatedItems.map((i) => ({
      name: i.name,
      quantity: i.quantity,
      price: i.unitPrice,
      selectedVariants: i.selectedVariants,
      customizationNote: i.customizationNote,
    })),
    subtotal: trustedSubtotal,
    customer: {
      name: customer_name,
      phone: customer_phone,
      city: customer_city,
      pincode: customer_pincode || undefined,
      deliveryNotes: customer_notes || undefined,
    },
  });

  const whatsappUrl = buildWhatsAppUrl(businessPhone, rawMessage);

  return {
    success: true,
    orderReference,
    whatsappUrl,
    rawMessage,
  };
}
