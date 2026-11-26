"use client";

import React, { useState, useTransition } from "react";
import { OrderIntentStatus } from "@/types";
import { updateOrderIntentStatus } from "@/features/orders/admin-actions";
import { Check, Loader2 } from "lucide-react";

export interface OrderStatusSelectorProps {
  orderId: string;
  currentStatus: OrderIntentStatus;
}

export function OrderStatusSelector({ orderId, currentStatus }: OrderStatusSelectorProps) {
  const [status, setStatus] = useState<OrderIntentStatus>(currentStatus);
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (newStatus: OrderIntentStatus) => {
    setStatus(newStatus);
    startTransition(async () => {
      await updateOrderIntentStatus(orderId, newStatus);
    });
  };

  const statusColors = {
    awaiting_whatsapp_confirmation: "bg-amber-50 text-amber-900 border-amber-300",
    confirmed: "bg-emerald-50 text-emerald-900 border-emerald-300",
    fulfilled: "bg-blue-50 text-blue-900 border-blue-300",
    cancelled: "bg-gray-100 text-gray-700 border-gray-300",
  };

  return (
    <div className="flex items-center gap-1.5">
      <select
        value={status}
        disabled={isPending}
        onChange={(e) => handleStatusChange(e.target.value as OrderIntentStatus)}
        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold focus:outline-none transition-colors ${statusColors[status]}`}
      >
        <option value="awaiting_whatsapp_confirmation">⏳ Contact Pending (WhatsApp)</option>
        <option value="confirmed">✅ Confirmed (Payment Received)</option>
        <option value="fulfilled">✨ Completed & Dispatched</option>
        <option value="cancelled">❌ Cancelled</option>
      </select>
      {isPending && <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-muted" />}
    </div>
  );
}
