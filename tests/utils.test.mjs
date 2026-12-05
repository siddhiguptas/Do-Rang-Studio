import test from "node:test";
import assert from "node:assert/strict";

// Helper functions under test
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripWrappingQuotes(value) {
  if (!value) return "";
  return value.trim().replace(/^["']+|["']+$/g, "").trim();
}

function normalizeWhatsAppNumber(phoneNumber, fallback = "917309260482") {
  const digits = stripWrappingQuotes(phoneNumber).replace(/\D/g, "");
  if (!digits) return fallback;
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function createWhatsAppUrl(phoneNumber, message) {
  const cleanNumber = normalizeWhatsAppNumber(phoneNumber);
  if (!message) return `https://wa.me/${cleanNumber}`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

test("formatCurrency formats INR amounts correctly", () => {
  const formatted = formatCurrency(1250);
  assert.ok(formatted.includes("1,250") || formatted.includes("1250"));
  assert.ok(formatted.includes("₹") || formatted.includes("INR"));
});

test("formatCurrency handles 0 and large amounts", () => {
  const zero = formatCurrency(0);
  assert.ok(zero.includes("0"));

  const large = formatCurrency(100000);
  assert.ok(large.includes("1,00,000") || large.includes("100,000"));
});

test("slugify generates clean URL-friendly slugs", () => {
  assert.equal(slugify("Everlasting Sunflower Bouquet"), "everlasting-sunflower-bouquet");
  assert.equal(slugify("Pichwai — Traditional Indian Art!"), "pichwai-traditional-indian-art");
  assert.equal(slugify("  Spaces and -- dashes  "), "spaces-and-dashes");
  assert.equal(slugify("Crochet & Charcoal"), "crochet-charcoal");
});

test("createWhatsAppUrl sanitizes phone numbers and URL-encodes messages", () => {
  const url = createWhatsAppUrl("+91 98765-43210", "Hello Do Rang Studio! ❤️");
  assert.ok(url.startsWith("https://wa.me/919876543210?text="));
  assert.ok(!url.includes("+"));
  assert.ok(!url.includes(" "));
  assert.ok(url.includes("%E2%9D%A4%EF%B8%8F") || url.includes("%E2%9D%A4"));
});

test("normalizeWhatsAppNumber strips literal quotes and adds 91 for 10-digit numbers", () => {
  assert.equal(stripWrappingQuotes('"Do Rang Studio"'), "Do Rang Studio");
  assert.equal(normalizeWhatsAppNumber('"917309260482"'), "917309260482");
  assert.equal(normalizeWhatsAppNumber("7309260482"), "917309260482");
  assert.equal(createWhatsAppUrl('"7309260482"'), "https://wa.me/917309260482");
});
