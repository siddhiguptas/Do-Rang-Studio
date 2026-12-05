"use client";

import React, { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { CartItem } from "@/types";
import { CartStorage } from "@/features/orders/cart-store";
import { useCustomerDraft } from "@/features/orders/use-customer-draft";
import { formatCurrency } from "@/lib/utils";
import { placeOrderOnWhatsApp } from "@/features/orders/actions";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  Copy,
  Check,
  AlertCircle,
  ShieldCheck,
  Heart,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  // Customer Form persisted across CartDrawer & /cart page
  const { draft, updateField, clearDraft } = useCustomerDraft();
  const { name, phone, city, pincode, notes } = draft;

  // Post-submission fallback modal
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderReference: string;
    whatsappUrl: string;
    rawMessage: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const refresh = () => {
    setItems(CartStorage.getItems());
  };

  useEffect(() => {
    refresh();
    window.addEventListener("cart_updated", refresh);
    return () => window.removeEventListener("cart_updated", refresh);
  }, []);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    if (items.length === 0) {
      setError("Your cart is empty");
      return;
    }
    if (!name.trim()) {
      setError("Please enter your name");
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit WhatsApp number");
      return;
    }
    if (!city.trim()) {
      setError("Please enter your delivery city");
      return;
    }

    setError(null);

    startTransition(async () => {
      const res = await placeOrderOnWhatsApp({
        customer_name: name,
        customer_phone: phone,
        customer_city: city,
        customer_pincode: pincode || null,
        customer_notes: notes || null,
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          selectedVariants: i.selectedVariants,
          customizationNote: i.customizationNote,
        })),
      });

      if (res.success && res.orderReference && res.whatsappUrl && res.rawMessage) {
        setSubmittedOrder({
          orderReference: res.orderReference,
          whatsappUrl: res.whatsappUrl,
          rawMessage: res.rawMessage,
        });

        // Open WhatsApp in new tab
        window.open(res.whatsappUrl, "_blank");

        // Clear cart now that order intent is securely in database
        CartStorage.clear();
        clearDraft();
      } else {
        setError(res.error || "Unable to submit order. Please try again or chat with us directly.");
      }
    });
  };

  const handleCopyMessage = () => {
    if (!submittedOrder) return;
    navigator.clipboard.writeText(submittedOrder.rawMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-12 sm:pb-16">
      <SectionHeader
        eyebrow="Your Selected Handmade Pieces"
        title="Shopping Basket"
        subtitle="Review your creations below. Orders are confirmed and arranged directly with us over WhatsApp with personal care."
        className="mb-8 sm:mb-10"
      />

      {items.length === 0 && !submittedOrder ? (
        /* Empty Cart State */
        <div className="rounded-4xl border border-dashed border-brand-border bg-brand-creamLight p-16 text-center max-w-lg mx-auto shadow-xs">
          <div className="w-16 h-16 rounded-full bg-brand-creamDark border border-brand-border mx-auto flex items-center justify-center text-brand-muted mb-4">
            <ShoppingBag className="w-8 h-8 stroke-1" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-brand-brown">
            Your craft basket is empty
          </h3>
          <p className="text-xs sm:text-sm text-brand-muted mt-2 leading-relaxed">
            Discover our everlasting crochet bouquets, retro daisy bags, or fine pencil and charcoal portraits to add handmade creations.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link href="/crochet">
              <Button variant="crochet" size="sm">
                Explore Crochet Corner
              </Button>
            </Link>
            <Link href="/art">
              <Button variant="art" size="sm">
                Explore Art Studio
              </Button>
            </Link>
          </div>
        </div>
      ) : submittedOrder ? (
        /* Post-Submission Success / WhatsApp Bridge Screen */
        <div className="rounded-4xl bg-brand-creamLight border border-brand-border p-8 sm:p-12 max-w-2xl mx-auto shadow-card space-y-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#EAF9EE] text-[#1EBE5D] mx-auto flex items-center justify-center">
            <Check className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs uppercase font-bold tracking-widest text-brand-terracotta">
              Order Inquiry Recorded
            </span>
            <h2 className="font-serif text-3xl font-bold text-brand-brown mt-1">
              Order Reference: {submittedOrder.orderReference}
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-2 max-w-md mx-auto leading-relaxed">
              We have saved your order snapshot. Please make sure to press <strong>&ldquo;Send&rdquo;</strong> inside WhatsApp so our creators receive your message!
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-brand-border text-left font-mono text-xs text-brand-muted whitespace-pre-wrap max-h-56 overflow-y-auto">
            {submittedOrder.rawMessage}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={submittedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#20BA5C] transition-colors shadow-soft"
            >
              <MessageCircle className="w-4 h-4" />
              Re-open WhatsApp Chat
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleCopyMessage}
              type="button"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white border border-brand-border text-xs font-semibold text-brand-brown hover:bg-brand-creamDark transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  Copied to Clipboard!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Order Message
                </>
              )}
            </button>
          </div>

          <div className="pt-4 border-t border-brand-borderLight text-xs text-brand-muted">
            <Link href="/shop" className="text-brand-terracotta hover:underline">
              ← Return to Shop Catalog
            </Link>
          </div>
        </div>
      ) : (
        /* Full Cart Grid */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Line Items (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-brand-border">
              <span className="text-xs uppercase font-semibold tracking-wider text-brand-muted">
                Items ({items.length})
              </span>
              <button
                onClick={() => CartStorage.clear()}
                className="text-xs text-brand-muted hover:text-red-700 transition-colors"
              >
                Clear Cart
              </button>
            </div>

            <div className="space-y-3">
              {items.map((item) => {
                const variantLabel =
                  item.selectedVariants && item.selectedVariants.length > 0
                    ? item.selectedVariants.map((v) => `${v.name}: ${v.value}`).join(", ")
                    : null;

                return (
                  <div
                    key={item.id}
                    className="p-4 rounded-3xl bg-brand-creamLight border border-brand-border flex items-start gap-4 shadow-soft"
                  >
                    {/* Item Thumbnail */}
                    <div className="w-20 h-20 rounded-2xl bg-brand-creamDark overflow-hidden flex-shrink-0 border border-brand-border">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-brand-muted">
                          Craft
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/shop/${item.slug}`}
                          className="font-serif text-base font-semibold text-brand-brown hover:text-brand-terracotta transition-colors truncate"
                        >
                          {item.title}
                        </Link>
                        <button
                          onClick={() => CartStorage.removeItem(item.id)}
                          className="p-1 text-brand-muted hover:text-red-700 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {variantLabel && (
                        <span className="text-xs text-brand-terracotta block mt-0.5">
                          {variantLabel}
                        </span>
                      )}

                      <span className="text-xs text-brand-muted block mt-1">
                        {formatCurrency(item.price)} each
                      </span>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-3 mt-3">
                        <div className="inline-flex items-center rounded-full border border-brand-border bg-white px-2 py-0.5">
                          <button
                            onClick={() => CartStorage.updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 text-brand-brown hover:text-black"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold px-2 text-brand-brown">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => CartStorage.updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 text-brand-brown hover:text-black"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs text-brand-muted">
                          Subtotal:{" "}
                          <strong className="text-brand-brown">
                            {formatCurrency(item.price * item.quantity)}
                          </strong>
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-terracotta hover:underline"
              >
                ← Continue Browsing Creations
              </Link>
            </div>
          </div>

          {/* Right Column: Checkout & WhatsApp Submission (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-brand-creamLight border border-brand-border p-6 sm:p-8 shadow-card space-y-6">
            <h3 className="font-serif text-xl font-bold text-brand-brown">
              Order Inquiry Details
            </h3>

            {/* Price Breakdown */}
            <div className="space-y-2.5 pb-4 border-b border-brand-border text-xs">
              <div className="flex items-center justify-between">
                <span className="text-brand-muted">Cart Subtotal</span>
                <span className="font-serif font-bold text-base text-brand-brown">
                  {formatCurrency(total)}
                </span>
              </div>
              <div className="flex items-start justify-between text-brand-muted">
                <span>Shipping & Delivery</span>
                <span className="text-right text-[11px] italic">
                  Confirmed via WhatsApp (based on location)
                </span>
              </div>
            </div>

            {/* Customer Information Inputs */}
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-brown block">
                Your Contact Information
              </span>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold text-brand-brown mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Radhika Sharma"
                  value={name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-brown"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-brand-brown mb-1">
                  WhatsApp Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="e.g. 9876543210 (10 digits)"
                  value={phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-brown"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-brand-brown mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Jaipur"
                    value={city}
                    onChange={(e) => updateField("city", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-brown"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-brand-brown mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 302001"
                    value={pincode}
                    onChange={(e) => updateField("pincode", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-brown"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-brand-brown mb-1">
                  Customization or Delivery Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Please wrap with pastel pink ribbon, needed by Dec 10th..."
                  value={notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-brown"
                />
              </div>
            </div>

            {/* Total Value & Submit Button */}
            <div className="pt-2">
              <Button
                onClick={handlePlaceOrder}
                variant="whatsapp"
                size="lg"
                className="w-full shadow-md"
                isLoading={isPending}
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Place Order on WhatsApp
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 border-t border-brand-borderLight space-y-2 text-[11px] text-brand-muted">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                <span>Zero online checkout risk. Payment confirmed over direct UPI.</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-brand-terracotta flex-shrink-0" />
                <span>Direct conversation with the mother-daughter creators.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
