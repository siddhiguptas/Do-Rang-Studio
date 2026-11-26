import Link from "next/link";
import {
  PlusCircle,
  Package,
  MessageSquare,
  Settings,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Palette,
  Clock,
  Layers,
  CheckCircle2,
  Flower2,
} from "lucide-react";
import { getAdminProducts } from "@/features/products/admin-actions";
import { getOrderIntents } from "@/features/orders/admin-actions";
import { getCommissionRequests } from "@/features/commissions/admin-actions";
import { formatCurrency } from "@/lib/utils";

export const revalidate = 0;

export default async function AdminDashboardPage() {
  const [products, orders, commissions] = await Promise.all([
    getAdminProducts(),
    getOrderIntents(),
    getCommissionRequests(),
  ]);

  const publishedProducts = products.filter((p) => p.is_published);
  const draftProducts = products.filter((p) => !p.is_published);
  const pendingOrders = orders.filter((o) => o.status === "awaiting_whatsapp_confirmation");
  const newCommissions = commissions.filter((c) => c.status === "new");

  // Recent activity: combined list of latest inquiries and creations
  const recentOrders = orders.slice(0, 3);
  const recentCommissions = commissions.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-3xl bg-white border border-brand-sand p-6 sm:p-8 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Studio Desk Online • Mobile Ready</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
            Namaste & Welcome!
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-1 max-w-lg">
            Manage your handmade crochet bouquets, pipe cleaner crafts, charcoal portraits, Lippan art, incoming WhatsApp orders, and customer commissions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-md"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add a Creation</span>
          </Link>
        </div>
      </div>

      {/* Primary Studio Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <Link
          href="/admin/products"
          className="rounded-2xl bg-white border border-brand-sand p-4 sm:p-5 hover:border-brand-terracotta transition-colors group block"
        >
          <span className="text-[11px] uppercase tracking-wider text-brand-muted font-semibold block">
            Active Creations
          </span>
          <p className="text-2xl sm:text-3xl font-bold text-brand-brown mt-1.5">
            {publishedProducts.length}
          </p>
          <span className="text-[11px] text-brand-muted mt-0.5 block">
            {draftProducts.length} in drafts
          </span>
        </Link>

        <Link
          href="/admin/orders"
          className="rounded-2xl bg-white border border-brand-sand p-4 sm:p-5 hover:border-brand-terracotta transition-colors group block"
        >
          <span className="text-[11px] uppercase tracking-wider text-brand-muted font-semibold block">
            Order Enquiries
          </span>
          <p className="text-2xl sm:text-3xl font-bold text-brand-brown mt-1.5">
            {orders.length}
          </p>
          <span className="text-[11px] text-amber-800 font-semibold mt-0.5 block">
            {pendingOrders.length} pending contact
          </span>
        </Link>

        <Link
          href="/admin/requests"
          className="rounded-2xl bg-white border border-brand-sand p-4 sm:p-5 hover:border-art-primary transition-colors group block"
        >
          <span className="text-[11px] uppercase tracking-wider text-brand-muted font-semibold block">
            Custom Requests
          </span>
          <p className="text-2xl sm:text-3xl font-bold text-brand-brown mt-1.5">
            {commissions.length}
          </p>
          <span className="text-[11px] text-art-primary font-semibold mt-0.5 block">
            {newCommissions.length} new inquiries
          </span>
        </Link>

        <div className="rounded-2xl bg-white border border-brand-sand p-4 sm:p-5">
          <span className="text-[11px] uppercase tracking-wider text-brand-muted font-semibold block">
            Hosting Cost
          </span>
          <p className="text-2xl sm:text-3xl font-bold text-emerald-700 mt-1.5">
            ₹0
          </p>
          <span className="text-[11px] text-emerald-800 mt-0.5 block">
            Free-Tier Architecture
          </span>
        </div>
      </div>

      {/* Large Quick-Action Buttons (Friendly Mobile Ergonomics) */}
      <div className="space-y-3">
        <h3 className="font-serif text-lg font-bold text-brand-brown">
          Quick Actions
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {/* Add Crochet Product */}
          <Link
            href="/admin/products/new?dept=crochet"
            className="p-5 rounded-3xl bg-white border-2 border-crochet-primary/30 hover:border-crochet-primary transition-all group flex items-start gap-4 shadow-soft"
          >
            <div className="w-12 h-12 rounded-2xl bg-crochet-light flex items-center justify-center text-crochet-primary flex-shrink-0">
              <Flower2 className="w-6 h-6 text-crochet-primary" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-brown group-hover:text-crochet-primary transition-colors">
                Add a Crochet Product
              </h4>
              <p className="text-xs text-brand-muted mt-1">
                Yarn bouquets, phone bags, charms, or hair clips.
              </p>
            </div>
          </Link>

          {/* Add Pipe Cleaner Craft */}
          <Link
            href="/admin/products/new?dept=pipecleaner"
            className="p-5 rounded-3xl bg-white border-2 border-[#D99A45]/30 hover:border-[#D99A45] transition-all group flex items-start gap-4 shadow-soft"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#FDF8EE] flex items-center justify-center text-[#B3741E] flex-shrink-0">
              <Sparkles className="w-6 h-6 text-[#B3741E]" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-brown group-hover:text-[#B3741E] transition-colors">
                Add Pipe Cleaner Craft
              </h4>
              <p className="text-xs text-brand-muted mt-1">
                Velvety tulip bouquets, desk pots, or charms.
              </p>
            </div>
          </Link>

          {/* Upload New Artwork & Lippan */}
          <Link
            href="/admin/products/new?dept=art"
            className="p-5 rounded-3xl bg-white border-2 border-art-primary/30 hover:border-art-primary transition-all group flex items-start gap-4 shadow-soft"
          >
            <div className="w-12 h-12 rounded-2xl bg-art-light flex items-center justify-center text-art-primary flex-shrink-0">
              <Palette className="w-6 h-6 text-art-primary" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-brown group-hover:text-art-primary transition-colors">
                Artwork & Lippan Murals
              </h4>
              <p className="text-xs text-brand-muted mt-1">
                Pencil portraits, sketches, or Lippan mirror art.
              </p>
            </div>
          </Link>

          {/* Check Orders */}
          <Link
            href="/admin/orders"
            className="p-5 rounded-3xl bg-white border-2 border-brand-terracotta/30 hover:border-brand-terracotta transition-all group flex items-start gap-4 shadow-soft"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-cream flex items-center justify-center text-brand-terracotta flex-shrink-0">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-brown group-hover:text-brand-terracotta transition-colors">
                Check WhatsApp Orders
              </h4>
              <p className="text-xs text-brand-muted mt-1">
                Review cart snapshots and open WhatsApp chats.
              </p>
            </div>
          </Link>

          {/* Check Custom Requests */}
          <Link
            href="/admin/requests"
            className="p-5 rounded-3xl bg-white border-2 border-brand-sand hover:border-art-primary transition-all group flex items-start gap-4 shadow-soft"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-creamDark flex items-center justify-center text-brand-brown flex-shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-brown">
                Custom Requests & Quotes
              </h4>
              <p className="text-xs text-brand-muted mt-1">
                Review customer inquiries and reference photos.
              </p>
            </div>
          </Link>

          {/* Customer Enquiries */}
          <Link
            href="/admin/enquiries"
            className="p-5 rounded-3xl bg-white border-2 border-brand-sand hover:border-emerald-700 transition-all group flex items-start gap-4 shadow-soft"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-creamDark flex items-center justify-center text-brand-brown flex-shrink-0">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-brown">
                General Inquiries
              </h4>
              <p className="text-xs text-brand-muted mt-1">
                Read contact form submissions and reply on WhatsApp.
              </p>
            </div>
          </Link>

          {/* Manage Categories */}
          <Link
            href="/admin/categories"
            className="p-5 rounded-3xl bg-white border-2 border-brand-sand hover:border-brand-brown transition-all group flex items-start gap-4 shadow-soft"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-creamDark flex items-center justify-center text-brand-brown flex-shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-brown">
                Manage Categories
              </h4>
              <p className="text-xs text-brand-muted mt-1">
                Organize crochet, pipe cleaner, and art categories.
              </p>
            </div>
          </Link>

          {/* Manage FAQ */}
          <Link
            href="/admin/faq"
            className="p-5 rounded-3xl bg-white border-2 border-brand-sand hover:border-brand-brown transition-all group flex items-start gap-4 shadow-soft"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-creamDark flex items-center justify-center text-brand-brown flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-brown">
                Manage FAQ
              </h4>
              <p className="text-xs text-brand-muted mt-1">
                Add and edit answers to customer questions.
              </p>
            </div>
          </Link>

          {/* Update Website Settings */}
          <Link
            href="/admin/settings"
            className="p-5 rounded-3xl bg-white border-2 border-brand-sand hover:border-brand-terracotta transition-all group flex items-start gap-4 shadow-soft"
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-creamDark flex items-center justify-center text-brand-brown flex-shrink-0">
              <Settings className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-brand-brown">
                Update Website & Info
              </h4>
              <p className="text-xs text-brand-muted mt-1">
                Change phone number, banner message, and store texts.
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {/* Latest Order Inquiries */}
        <div className="rounded-3xl bg-white border border-brand-sand p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-brand-sand">
            <h4 className="font-serif text-base font-bold text-brand-brown flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-brand-terracotta" />
              <span>Recent WhatsApp Orders</span>
            </h4>
            <Link
              href="/admin/orders"
              className="text-xs text-brand-terracotta font-semibold hover:underline"
            >
              View All →
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <p className="text-xs text-brand-muted py-4 text-center">
              No recent order inquiries.
            </p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((o) => (
                <div
                  key={o.id}
                  className="p-3 rounded-2xl bg-brand-cream/40 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-brand-brown block">
                      {o.customer_name} ({o.reference_number})
                    </span>
                    <span className="text-[11px] text-brand-muted">
                      {new Date(o.created_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                      })}{" "}
                      • {o.customer_city}
                    </span>
                  </div>
                  <span className="font-bold text-brand-terracotta">
                    {formatCurrency(o.subtotal)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Latest Commission Inquiries */}
        <div className="rounded-3xl bg-white border border-brand-sand p-6 shadow-soft space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-brand-sand">
            <h4 className="font-serif text-base font-bold text-brand-brown flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-art-primary" />
              <span>Recent Custom Requests</span>
            </h4>
            <Link
              href="/admin/requests"
              className="text-xs text-art-primary font-semibold hover:underline"
            >
              View All →
            </Link>
          </div>

          {recentCommissions.length === 0 ? (
            <p className="text-xs text-brand-muted py-4 text-center">
              No custom commission requests yet.
            </p>
          ) : (
            <div className="space-y-3">
              {recentCommissions.map((c) => (
                <div
                  key={c.id}
                  className="p-3 rounded-2xl bg-brand-cream/40 flex items-center justify-between text-xs"
                >
                  <div>
                    <span className="font-bold text-brand-brown block">
                      {c.customer_name} (
                      {c.department === "crochet" ? "Crochet" : c.department === "pipecleaner" ? "Pipe Cleaner" : "Art"})
                    </span>
                    <span className="text-[11px] text-brand-muted line-clamp-1">
                      {c.description}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-brand-sand text-brand-brown">
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
