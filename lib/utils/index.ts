import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines tailwind classes with proper deduplication
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format Indian Rupees with symbol
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Turn any string into a URL-friendly slug
 */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Strips accidental wrapping single/double quotes (e.g. from pasted .env values in Netlify)
 */
export function stripWrappingQuotes(value?: string | null): string {
  if (!value) return "";
  return value.trim().replace(/^["']+|["']+$/g, "").trim();
}

/**
 * Normalizes any phone / WhatsApp input into pure digits with country code (defaults 10-digit Indian numbers to 91)
 */
export function normalizeWhatsAppNumber(
  phoneNumber?: string | null,
  fallback = "917309260482"
): string {
  const digits = stripWrappingQuotes(phoneNumber).replace(/\D/g, "");
  if (!digits) return fallback;
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

/**
 * Generates an RFC 3986 wa.me WhatsApp link with optional pre-encoded text
 */
export function createWhatsAppUrl(phoneNumber: string, message?: string): string {
  const cleanNumber = normalizeWhatsAppNumber(phoneNumber);
  if (!message) {
    return `https://wa.me/${cleanNumber}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
