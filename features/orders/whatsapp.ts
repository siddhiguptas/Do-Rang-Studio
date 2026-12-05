import { CartItem } from "@/types";
import { formatCurrency } from "@/lib/utils";

export interface OrderCustomerInfo {
  name: string;
  phone: string;
  city: string;
  pincode?: string;
  deliveryNotes?: string;
}

export interface BuildWhatsAppOrderMessageOptions {
  orderReference: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    selectedVariants?: Array<{ name: string; value: string }>;
    customizationNote?: string;
  }>;
  subtotal: number;
  customer: OrderCustomerInfo;
}

/**
 * Formats a clean, readable WhatsApp order inquiry message strictly matching the brand format:
 *
 * Hello Do Rang Studio! ❤️
 *
 * I would like to place an order.
 *
 * Order Reference: DR-XXXX
 *
 * My selected creations:
 * ...
 */
export function formatWhatsAppOrderMessage({
  orderReference,
  items,
  subtotal,
  customer,
}: BuildWhatsAppOrderMessageOptions): string {
  let msg = `Hello Do Rang Studio! ❤️\n\n`;
  msg += `I would like to place an order.\n\n`;
  msg += `*Order Reference:* ${orderReference}\n\n`;
  msg += `*My selected creations:*\n\n`;

  const customizations: string[] = [];

  items.forEach((item, index) => {
    msg += `${index + 1}. *${item.name}*\n`;
    msg += `   Quantity: ${item.quantity}\n`;
    msg += `   Price: ${formatCurrency(item.price)}\n\n`;

    if (item.selectedVariants && item.selectedVariants.length > 0) {
      const variantStr = item.selectedVariants.map((v) => `${v.name}: ${v.value}`).join(", ");
      customizations.push(`${item.name} (${variantStr})`);
    }

    if (item.customizationNote) {
      customizations.push(`${item.name} note: "${item.customizationNote}"`);
    }
  });

  if (customizations.length > 0) {
    msg += `*Selected colours / customization:*\n`;
    customizations.forEach((c) => {
      msg += `• ${c}\n`;
    });
    msg += `\n`;
  }

  msg += `*Estimated subtotal:* ${formatCurrency(subtotal)}\n\n`;

  msg += `*Customer Details:*\n`;
  msg += `• Name: ${customer.name}\n`;
  msg += `• WhatsApp: ${customer.phone}\n`;
  msg += `• Delivery City: ${customer.city}${customer.pincode ? ` (${customer.pincode})` : ""}\n\n`;

  msg += `*Additional notes:*\n`;
  if (customer.deliveryNotes) {
    msg += `${customer.deliveryNotes}\n`;
  }
  msg += `Please let me know the availability, delivery charges and payment details.\n\n`;
  msg += `Thank you!`;

  return msg;
}

/**
 * Generates the clean wa.me URL with international number sanitization
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digits = phoneNumber.replace(/\D/g, "");
  const cleanPhone = digits.length === 10 ? `91${digits}` : digits;
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

/**
 * Backward compatibility wrapper for cart items array
 */
export function buildWhatsAppOrderMessage(
  cart: CartItem[],
  customer: OrderCustomerInfo,
  storePhone: string
): string {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  const orderRef = `DR-${randomSuffix}`;

  const message = formatWhatsAppOrderMessage({
    orderReference: orderRef,
    items: cart.map((i) => ({
      name: i.title,
      quantity: i.quantity,
      price: i.price,
      selectedVariants: i.selectedVariants?.map((v) => ({ name: v.name, value: v.value })),
      customizationNote: i.customizationNote,
    })),
    subtotal,
    customer,
  });

  return buildWhatsAppUrl(storePhone, message);
}
