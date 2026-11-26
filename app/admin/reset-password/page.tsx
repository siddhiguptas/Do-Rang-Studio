"use client";

import React, { useTransition } from "react";
import { useFormState } from "react-dom";
import { requestPasswordReset, type AuthActionResult } from "@/features/admin/auth-actions";
import { Button } from "@/components/ui/button";
import { KeyRound, ArrowLeft, CheckCircle2, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function ResetPasswordPage() {
  const [state, formAction] = useFormState<AuthActionResult, FormData>(requestPasswordReset, {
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
          <KeyRound className="w-5 h-5 text-brand-charcoal" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-brand-charcoal">Reset Password</h2>
        <p className="text-xs sm:text-sm text-brand-muted mt-1">
          Enter your registered admin email address to receive a secure password reset link.
        </p>
      </div>

      {state.success && (
        <div className="mb-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-600" />
          <span>{state.message}</span>
        </div>
      )}

      {state.error && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{state.error}</span>
        </div>
      )}

      {!state.success && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
              Admin Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="e.g. owner@dorangstudio.com"
              className="w-full px-4 py-3 rounded-xl border border-brand-sand bg-brand-cream/50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
              required
              disabled={isPending}
            />
          </div>

          <Button type="submit" className="w-full py-3 mt-2" size="lg" isLoading={isPending}>
            Send Reset Link
          </Button>
        </form>
      )}

      <div className="mt-6 pt-4 border-t border-brand-sand/60 text-center">
        <Link
          href="/admin/login"
          className="inline-flex items-center gap-1.5 text-xs text-brand-muted hover:text-brand-charcoal"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Admin Sign-In
        </Link>
      </div>
    </div>
  );
}
