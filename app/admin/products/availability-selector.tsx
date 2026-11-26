"use client";

import React, { useState } from "react";
import { updateProductAvailability, type AdminProduct } from "@/features/products/admin-actions";

interface AvailabilitySelectorProps {
  productId: string;
  initialAvailability: AdminProduct["availability"];
}

const AVAILABILITY_LABELS: Record<AdminProduct["availability"], { label: string; color: string }> = {
  ready_to_ship: { label: "Ready to Ship", color: "bg-emerald-100 text-emerald-800" },
  made_to_order: { label: "Made to Order", color: "bg-blue-100 text-blue-800" },
  one_of_a_kind: { label: "One of a Kind", color: "bg-purple-100 text-purple-800" },
  commission_only: { label: "Commission Only", color: "bg-amber-100 text-amber-800" },
  sold_out: { label: "Sold Out", color: "bg-rose-100 text-rose-800" },
};

export function ProductAvailabilitySelector({
  productId,
  initialAvailability,
}: AvailabilitySelectorProps) {
  const [availability, setAvailability] = useState(initialAvailability);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextVal = e.target.value as AdminProduct["availability"];
    const previous = availability;
    setAvailability(nextVal);
    setIsUpdating(true);

    try {
      await updateProductAvailability(productId, nextVal);
    } catch (err) {
      console.error(err);
      setAvailability(previous);
      alert("Failed to update stock state. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <select
      value={availability}
      disabled={isUpdating}
      onChange={handleChange}
      className={`text-xs font-semibold px-2.5 py-1.5 rounded-full border border-transparent cursor-pointer transition-all ${
        AVAILABILITY_LABELS[availability]?.color || "bg-gray-100 text-gray-800"
      } ${isUpdating ? "opacity-50" : ""}`}
    >
      <option value="ready_to_ship">Ready to Ship</option>
      <option value="made_to_order">Made to Order</option>
      <option value="one_of_a_kind">One of a Kind</option>
      <option value="commission_only">Commission Only</option>
      <option value="sold_out">Sold Out</option>
    </select>
  );
}
