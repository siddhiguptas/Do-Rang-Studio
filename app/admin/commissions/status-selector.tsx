"use client";

import React, { useState } from "react";
import { updateCommissionStatus, type CommissionWithImages } from "@/features/commissions/admin-actions";

interface StatusSelectorProps {
  commissionId: string;
  initialStatus: CommissionWithImages["status"];
}

const STATUS_LABELS: Record<CommissionWithImages["status"], { label: string; color: string }> = {
  new: { label: "New Inquiry", color: "bg-blue-100 text-blue-800" },
  in_discussion: { label: "In Discussion", color: "bg-purple-100 text-purple-800" },
  accepted: { label: "Accepted", color: "bg-emerald-100 text-emerald-800" },
  in_progress: { label: "In Progress", color: "bg-amber-100 text-amber-800" },
  declined: { label: "Declined", color: "bg-gray-100 text-gray-700" },
  completed: { label: "Completed", color: "bg-green-100 text-green-900" },
};

export function CommissionStatusSelector({
  commissionId,
  initialStatus,
}: StatusSelectorProps) {
  const [status, setStatus] = useState(initialStatus);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextStatus = e.target.value as CommissionWithImages["status"];
    const previous = status;
    setStatus(nextStatus);
    setIsUpdating(true);

    try {
      await updateCommissionStatus(commissionId, nextStatus);
    } catch (err) {
      console.error(err);
      setStatus(previous);
      alert("Failed to update status. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <select
        value={status}
        disabled={isUpdating}
        onChange={handleChange}
        className={`text-xs font-semibold px-2.5 py-1.5 rounded-full border border-transparent cursor-pointer transition-all ${
          STATUS_LABELS[status]?.color || "bg-gray-100 text-gray-800"
        } ${isUpdating ? "opacity-50" : ""}`}
      >
        <option value="new">New Inquiry</option>
        <option value="in_discussion">In Discussion</option>
        <option value="accepted">Accepted</option>
        <option value="declined">Declined</option>
        <option value="completed">Completed</option>
      </select>
    </div>
  );
}
