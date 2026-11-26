"use client";

import React, { useTransition } from "react";
import { useFormState } from "react-dom";
import { loginAdmin, type AuthActionResult } from "@/features/admin/auth-actions";
import { Button } from "@/components/ui/button";
import { Lock, Heart, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function AdminLoginPage() {
  const [state, formAction] = useFormState<AuthActionResult, FormData>(loginAdmin, {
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
          <Lock className="w-5 h-5 text-brand-charcoal" />
        </div>
        <h2 className="font-serif text-2xl font-bold text-brand-charcoal">Studio Owner Sign-In</h2>
        <p className="text-xs sm:text-sm text-brand-muted mt-1">
          Welcome! Sign in to manage your creations, prices, and customer inquiries.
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
            Owner Email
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

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider">
              Password
            </label>
            <Link
              href="/admin/reset-password"
              className="text-xs text-brand-muted hover:text-brand-charcoal underline"
            >
              Forgot password?
            </Link>
          </div>
          <input
            name="password"
            type="password"
            placeholder="••••••••••••"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand bg-brand-cream/50 text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
            required
            disabled={isPending}
          />
        </div>

        <Button type="submit" className="w-full py-3 mt-2" size="lg" isLoading={isPending}>
          Sign In to Studio Desk
        </Button>
      </form>

      <div className="mt-6 pt-4 border-t border-brand-sand/60 text-center text-xs text-brand-muted">
        <p className="flex items-center justify-center gap-1">
          <span>Protected by Supabase Auth with Row Level Security</span>
          <Heart className="w-3 h-3 text-brand-terracotta fill-brand-terracotta" />
        </p>
      </div>
    </div>
  );
}
