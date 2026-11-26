import test from "node:test";
import assert from "node:assert/strict";

function formatCurrency(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function formatWhatsAppOrderMessage({ orderReference, items, subtotal, customer }) {
  let msg = `Hello Do Rang Studio! ❤️\n\n`;
  msg += `I would like to place an order.\n\n`;
  msg += `*Order Reference:* ${orderReference}\n\n`;
  msg += `*My selected creations:*\n\n`;

  const customizations = [];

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

function buildWhatsAppUrl(phoneNumber, message) {
  const cleanPhone = phoneNumber.replace(/\D/g, "");
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

test("formatWhatsAppOrderMessage formats complete multi-item order correctly", () => {
  const result = formatWhatsAppOrderMessage({
    orderReference: "DRS-20261123-A91B",
    items: [
      {
        name: "Everlasting Sunflower Bouquet",
        quantity: 1,
        price: 1250,
        selectedVariants: [{ name: "Color", value: "Pastel Yellow" }],
      },
      {
        name: "Detailed Charcoal Eye Study",
        quantity: 2,
        price: 800,
      },
    ],
    subtotal: 2850,
    customer: {
      name: "Priyanshu Sharma",
      phone: "9876543210",
      city: "Jaipur",
      pincode: "302001",
      deliveryNotes: "Please gift wrap with a birthday note.",
    },
  });

  assert.ok(result.includes("Hello Do Rang Studio! ❤️"));
  assert.ok(result.includes("*Order Reference:* DRS-20261123-A91B"));
  assert.ok(result.includes("Everlasting Sunflower Bouquet"));
  assert.ok(result.includes("Detailed Charcoal Eye Study"));
  assert.ok(result.includes("Color: Pastel Yellow"));
  assert.ok(result.includes("Quantity: 2"));
  assert.ok(result.includes("Estimated subtotal:* ₹2,850"));
  assert.ok(result.includes("Priyanshu Sharma"));
  assert.ok(result.includes("Jaipur (302001)"));
  assert.ok(result.includes("Please gift wrap with a birthday note."));
});

test("buildWhatsAppUrl cleans international phone and properly encodes text", () => {
  const url = buildWhatsAppUrl("+91 98765-43210", "Hello! Order ref: DR-1234");
  assert.equal(url.slice(0, 27), "https://wa.me/919876543210?");
  assert.ok(url.includes("text=Hello!%20Order%20ref%3A%20DR-1234"));
});
