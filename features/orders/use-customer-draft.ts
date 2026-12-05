"use client";

import { useState, useEffect, useCallback } from "react";
import { CartStorage, type CustomerCheckoutDraft } from "./cart-store";

/**
 * Shared client hook keeping customer checkout details synchronized between
 * the slide-over CartDrawer and the full `/cart` page via localStorage.
 */
export function useCustomerDraft() {
  const [draft, setDraft] = useState<CustomerCheckoutDraft>({
    name: "",
    phone: "",
    city: "",
    pincode: "",
    notes: "",
  });

  const refreshDraft = useCallback(() => {
    setDraft(CartStorage.getCustomerDraft());
  }, []);

  useEffect(() => {
    refreshDraft();
    window.addEventListener("cart_draft_updated", refreshDraft);
    return () => window.removeEventListener("cart_draft_updated", refreshDraft);
  }, [refreshDraft]);

  const updateField = useCallback(
    (field: keyof CustomerCheckoutDraft, value: string) => {
      setDraft((prev) => ({ ...prev, [field]: value }));
      CartStorage.saveCustomerDraft({ [field]: value });
    },
    []
  );

  const clearDraft = useCallback(() => {
    CartStorage.clearCustomerDraft();
  }, []);

  return { draft, updateField, refreshDraft, clearDraft };
}
