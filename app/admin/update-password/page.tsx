"use client";

import React, { useTransition } from "react";
import { useFormState } from "react-dom";
import { updateAdminPassword, type AuthActionResult } from "@/features/admin/auth-actions";
import { Button } from "@/components/ui/button";
import { ShieldCheck, AlertCircle } from "lucide-react";

export default function UpdatePasswordPage() {
  const [state, formAction] = useFormState<AuthActionResult, FormData>(updateAdminPassword, {
    success: false,
  });
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className="max-w-md mx-auto my-12 p-6 sm:p-8 bg-white rounded-3xl border border-brand-sand shadow-soft">
      <div className="text-center mb-6">
        <div className="w-12 h-12 rounded-full bg-brand-creamDark border border-brand-sand mx-auto flex items-center justify-center text-brand-charcoal mb-3">
          <ShieldCheck className="w-5 h-5 text-brand-charcoal" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-brand-charcoal">Set New Password</h2>
        <p className="text-xs sm:text-sm text-brand-muted mt-1">
          Choose a strong password to protect your studio desk.
        </p>
      </div>

      {state.error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
            New Password (minimum 8 characters)
          </label>
          <input
            name="password"
            type="password"
            placeholder="••••••••••••"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand bg-brand-cream/50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
            required
            disabled={isPending}
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
            Confirm New Password
          </label>
          <input
            name="confirmPassword"
            type="password"
            placeholder="••••••••••••"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand bg-brand-cream/50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
            required
            disabled={isPending}
          />
        </div>

        <Button type="submit" className="w-full py-3 mt-2" size="lg" isLoading={isPending}>
          Update Password & Enter Desk
        </Button>
      </form>
    </div>
  );
}
