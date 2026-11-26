import { getOrderIntents } from "@/features/orders/admin-actions";
import { formatCurrency } from "@/lib/utils";
import { OrderStatusSelector } from "./status-selector";
import { ShoppingBag, MessageCircle, Clock, MapPin, User, AlertCircle } from "lucide-react";
import Link from "next/link";

export const revalidate = 0; // Dynamic server component

export default async function AdminOrdersPage() {
  const orders = await getOrderIntents();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
            WhatsApp Order Inquiries
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
            Snapshot records generated when customers initiate WhatsApp orders.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-brand-border text-xs text-brand-brown shadow-xs">
          <ShoppingBag className="w-4 h-4 text-brand-terracotta" />
          <span>{orders.length} Total Inquiries</span>
        </div>
      </div>

      {/* Advisory Notice */}
      <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-900 flex items-start gap-2.5">
        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-700" />
        <p className="leading-relaxed">
          <strong>Important reminder:</strong> Order intents are pre-formatted cart snapshots. They indicate that a customer clicked to order on WhatsApp. Always verify the customer&apos;s direct WhatsApp message, address, and UPI transfer before marking as Confirmed.
        </p>
      </div>

      {/* Order Cards List */}
      {orders.length === 0 ? (
        <div className="rounded-3xl bg-white border border-brand-border p-12 text-center text-brand-muted">
          <ShoppingBag className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <h3 className="font-serif text-lg font-bold text-brand-brown">
            No WhatsApp order inquiries yet
          </h3>
          <p className="text-xs mt-1">
            When customers build a cart and click &ldquo;Place Order on WhatsApp&rdquo;, their inquiry snapshots will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const cleanPhone = order.customer_phone.replace(/\D/g, "");
            const whatsappChatUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
              `Hello ${order.customer_name}! This is Do Rang Studio regarding your order inquiry ${order.reference_number}.`
            )}`;

            return (
              <div
                key={order.id}
                className="rounded-3xl bg-white border border-brand-border p-5 sm:p-6 shadow-soft space-y-4"
              >
                {/* Order Top Bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-brand-borderLight gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-brand-brown bg-brand-creamDark px-2.5 py-1 rounded-md">
                        {order.reference_number}
                      </span>
                      <span className="text-xs text-brand-muted">
                        {new Date(order.created_at).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-brand-muted">
                      <span className="flex items-center gap-1 font-medium text-brand-brown">
                        <User className="w-3.5 h-3.5 text-brand-terracotta" />
                        {order.customer_name}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-crochet-primary" />
                        {order.customer_city}
                        {order.customer_pincode ? ` (${order.customer_pincode})` : ""}
                      </span>
                    </div>
                  </div>

                  {/* Status Dropdown Controller */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <OrderStatusSelector
                      orderId={order.id}
                      currentStatus={order.status}
                    />
                  </div>
                </div>

                {/* Snapshot Items List */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider font-semibold text-brand-muted block">
                    Ordered Creations Snapshot:
                  </span>
                  <div className="divide-y divide-brand-borderLight rounded-2xl bg-brand-cream/50 border border-brand-borderLight p-3">
                    {order.items.map((item) => {
                      let variantsParsed: Array<{ name: string; value: string }> = [];
                      try {
                        if (typeof item.selected_variants === "string") {
                          variantsParsed = JSON.parse(item.selected_variants);
                        } else if (Array.isArray(item.selected_variants)) {
                          variantsParsed = item.selected_variants as any;
                        }
                      } catch {
                        variantsParsed = [];
                      }

                      return (
                        <div
                          key={item.id}
                          className="py-2 first:pt-0 last:pb-0 flex items-center justify-between text-xs"
                        >
                          <div>
                            <span className="font-semibold text-brand-brown">
                              {item.product_name_snapshot}
                            </span>
                            <span className="text-brand-muted ml-2">
                              × {item.quantity} (@ {formatCurrency(item.unit_price_snapshot)})
                            </span>
                            {variantsParsed.length > 0 && (
                              <span className="text-brand-terracotta block text-[11px]">
                                {variantsParsed.map((v) => `${v.name}: ${v.value}`).join(", ")}
                              </span>
                            )}
                          </div>
                          <span className="font-serif font-bold text-brand-brown">
                            {formatCurrency(item.item_subtotal)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Customer Notes if provided */}
                {order.customer_notes && (
                  <div className="p-3 rounded-xl bg-brand-creamDark/60 text-xs text-brand-brown">
                    <span className="font-semibold block mb-0.5">Customer Note:</span>
                    <p className="italic">{order.customer_notes}</p>
                  </div>
                )}

                {/* Order Footer with Total & Direct WhatsApp Chat */}
                <div className="pt-3 border-t border-brand-borderLight flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="text-xs">
                    <span className="text-brand-muted">Calculated Total: </span>
                    <strong className="font-serif text-lg text-brand-brown">
                      {formatCurrency(order.subtotal)}
                    </strong>
                  </div>

                  <a
                    href={whatsappChatUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-700 text-white text-xs font-semibold hover:bg-emerald-800 transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Open WhatsApp Chat with Customer ({order.customer_phone})
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
