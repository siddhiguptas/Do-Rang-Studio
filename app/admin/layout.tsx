import Link from "next/link";
import { BRAND_CONFIG } from "@/lib/config/brand";
import { BrandLogo } from "@/components/ui/brand-logo";
import { createClient } from "@/lib/supabase/server";
import { ArrowLeft, LogOut } from "lucide-react";
import { logoutAdmin } from "@/features/admin/auth-actions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  let adminProfile: { full_name: string; role: string } | null = null;
  if (user) {
    const { data } = await supabase
      .from("profiles")
      .select("full_name, role")
      .eq("id", user.id)
      .single();
    if (data) {
      adminProfile = data;
    }
  }

  return (
    <div className="min-h-screen bg-[#F6F4F0] flex flex-col">
      {/* Top Mobile-Friendly Admin Nav */}
      <header className="bg-white border-b border-brand-sand px-4 py-3 sticky top-0 z-30 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-xs text-brand-muted hover:text-brand-charcoal flex items-center gap-1 p-1"
            title="View Public Store"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Store</span>
          </Link>
          <div className="h-4 w-px bg-brand-sand" />
          <Link href="/admin" className="flex items-center gap-2">
            <BrandLogo size="sm" />
            <div>
              <h1 className="font-serif text-base font-bold text-brand-charcoal leading-none">
                {BRAND_CONFIG.defaultBrandName} Desk
              </h1>
              <span className="text-[10px] text-brand-muted">
                {adminProfile ? `${adminProfile.full_name} (${adminProfile.role})` : "Simple Store Manager"}
              </span>
            </div>
          </Link>
        </div>

        {user && (
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="text-xs px-3 py-1.5 bg-brand-creamDark rounded-full font-medium text-brand-charcoal hover:bg-brand-sand transition-colors"
            >
              Overview
            </Link>
            <Link
              href="/admin/orders"
              className="text-xs px-3 py-1.5 bg-brand-terracotta text-white rounded-full font-medium hover:bg-brand-terracottaDark transition-colors shadow-xs"
            >
              Orders
            </Link>
            <Link
              href="/admin/products"
              className="text-xs px-3 py-1.5 bg-brand-creamDark rounded-full font-medium text-brand-charcoal hover:bg-brand-sand transition-colors hidden sm:inline-block"
            >
              Products
            </Link>
            <Link
              href="/admin/requests"
              className="text-xs px-3 py-1.5 bg-brand-creamDark rounded-full font-medium text-brand-charcoal hover:bg-brand-sand transition-colors hidden sm:inline-block"
            >
              Requests
            </Link>
            <Link
              href="/admin/enquiries"
              className="text-xs px-3 py-1.5 bg-brand-creamDark rounded-full font-medium text-brand-charcoal hover:bg-brand-sand transition-colors hidden sm:inline-block"
            >
              Enquiries
            </Link>
            <Link
              href="/admin/categories"
              className="text-xs px-3 py-1.5 bg-brand-creamDark rounded-full font-medium text-brand-charcoal hover:bg-brand-sand transition-colors hidden md:inline-block"
            >
              Categories
            </Link>
            <Link
              href="/admin/faq"
              className="text-xs px-3 py-1.5 bg-brand-creamDark rounded-full font-medium text-brand-charcoal hover:bg-brand-sand transition-colors hidden md:inline-block"
            >
              FAQ
            </Link>
            <Link
              href="/admin/settings"
              className="text-xs px-3 py-1.5 bg-brand-creamDark rounded-full font-medium text-brand-charcoal hover:bg-brand-sand transition-colors hidden md:inline-block"
            >
              Settings
            </Link>
            <form action={logoutAdmin}>
              <button
                type="submit"
                className="text-xs p-1.5 text-brand-muted hover:text-red-700 transition-colors rounded-full hover:bg-red-50"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Main Admin Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
