"use client";

import { CartItem, CartVariantSelection } from "@/types";

const CART_STORAGE_KEY = "do_rang_studio_cart_v2";

/**
 * Creates a unique composite key for cart items based on product ID and selected variants.
 * This guarantees that the same product with two different variants (e.g. Pink vs Yellow)
 * will be treated as distinct line items.
 */
export function generateCartItemId(
  productId: string,
  selectedVariants?: CartVariantSelection[],
  customizationNote?: string
): string {
  if (!selectedVariants || selectedVariants.length === 0) {
    return customizationNote ? `${productId}__note_${customizationNote.trim().slice(0, 15)}` : productId;
  }

  const variantSignature = [...selectedVariants]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((v) => `${v.name}:${v.value}`)
    .join("|");

  return `${productId}__${variantSignature}${customizationNote ? `__${customizationNote.trim().slice(0, 10)}` : ""}`;
}

export const CartStorage = {
  getItems(): CartItem[] {
    if (typeof window === "undefined") return [];
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      if (!data) return [];
      const parsed: CartItem[] = JSON.parse(data);
      // Ensure every item has an id (migration helper from v1)
      return parsed.map((item) => ({
        ...item,
        id: item.id || generateCartItemId(item.productId, item.selectedVariants, item.customizationNote),
      }));
    } catch {
      return [];
    }
  },

  addItem(
    item: Omit<CartItem, "id"> & { id?: string }
  ): CartItem[] {
    const current = this.getItems();
    const itemId = item.id || generateCartItemId(item.productId, item.selectedVariants, item.customizationNote);

    const existingIndex = current.findIndex((i) => i.id === itemId);

    let updated: CartItem[];
    if (existingIndex > -1) {
      updated = [...current];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: updated[existingIndex].quantity + item.quantity,
      };
    } else {
      updated = [...current, { ...item, id: itemId }];
    }

    this.save(updated);
    return updated;
  },

  removeItem(cartItemId: string): CartItem[] {
    const current = this.getItems();
    const updated = current.filter((i) => i.id !== cartItemId);
    this.save(updated);
    return updated;
  },

  updateQuantity(cartItemId: string, quantity: number): CartItem[] {
    const current = this.getItems();
    const updated = current
      .map((item) => (item.id === cartItemId ? { ...item, quantity: Math.max(1, quantity) } : item))
      .filter((item) => item.quantity > 0);
    this.save(updated);
    return updated;
  },

  clear(): void {
    if (typeof window === "undefined") return;
    localStorage.removeItem(CART_STORAGE_KEY);
    window.dispatchEvent(new Event("cart_updated"));
  },

  save(items: CartItem[]): void {
    if (typeof window === "undefined") return;
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("cart_updated"));
  },
};
