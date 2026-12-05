"use client";

import React, { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { CartItem } from "@/types";
import { CartStorage } from "@/features/orders/cart-store";
import { useCustomerDraft } from "@/features/orders/use-customer-draft";
import { formatCurrency } from "@/lib/utils";
import { placeOrderOnWhatsApp } from "@/features/orders/actions";
import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  MessageCircle,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  Heart,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  // Customer checkout state persisted across drawer & /cart page
  const { draft, updateField, refreshDraft, clearDraft } = useCustomerDraft();
  const { name: customerName, phone: customerPhone, city: customerCity, notes } = draft;

  // Post-submission fallback modal state
  const [submittedOrder, setSubmittedOrder] = useState<{
    orderReference: string;
    whatsappUrl: string;
    rawMessage: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const refreshCart = () => {
    setItems(CartStorage.getItems());
  };

  useEffect(() => {
    refreshCart();
    window.addEventListener("cart_updated", refreshCart);
    return () => window.removeEventListener("cart_updated", refreshCart);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      refreshCart();
      refreshDraft();
      setError(null);
    } else {
      document.body.style.overflow = "";
      setSubmittedOrder(null);
    }
  }, [isOpen, refreshDraft]);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) {
      setError("Your cart is empty");
      return;
    }
    if (!customerName.trim()) {
      setError("Please enter your name");
      return;
    }
    if (!customerPhone.trim() || customerPhone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit WhatsApp number");
      return;
    }
    if (!customerCity.trim()) {
      setError("Please enter your delivery city");
      return;
    }

    setError(null);

    startTransition(async () => {
      const result = await placeOrderOnWhatsApp({
        customer_name: customerName,
        customer_phone: customerPhone,
        customer_city: customerCity,
        customer_notes: notes || null,
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          selectedVariants: i.selectedVariants,
          customizationNote: i.customizationNote,
        })),
      });

      if (result.success && result.orderReference && result.whatsappUrl && result.rawMessage) {
        setSubmittedOrder({
          orderReference: result.orderReference,
          whatsappUrl: result.whatsappUrl,
          rawMessage: result.rawMessage,
        });

        // Open WhatsApp window
        window.open(result.whatsappUrl, "_blank");

        // Clear local storage cart once intent is recorded
        CartStorage.clear();
        clearDraft();
      } else {
        setError(result.error || "Unable to proceed with WhatsApp checkout");
      }
    });
  };

  const handleCopy = () => {
    if (!submittedOrder) return;
    navigator.clipboard.writeText(submittedOrder.rawMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-brand-brown/40 backdrop-blur-xs transition-opacity duration-300">
      <div className="w-full max-w-md bg-brand-creamLight h-full shadow-2xl flex flex-col border-l border-brand-border animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-5 border-b border-brand-border flex items-center justify-between bg-white/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-brand-creamDark flex items-center justify-center text-brand-brown">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-semibold text-brand-brown leading-tight">
                Your Craft Basket
              </h2>
              <span className="text-[11px] text-brand-muted">
                {items.length} {items.length === 1 ? "item" : "items"}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark transition-colors"
            aria-label="Close cart drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        {submittedOrder ? (
          /* Submission Screen */
          <div className="flex-1 p-6 flex flex-col justify-center items-center text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#EAF9EE] text-[#1EBE5D] flex items-center justify-center mx-auto">
              <Check className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-brand-brown">
              Order Inquiry: {submittedOrder.orderReference}
            </h3>
            <p className="text-xs text-brand-muted leading-relaxed max-w-xs">
              Your inquiry has been recorded. Please make sure to press <strong>&ldquo;Send&rdquo;</strong> inside WhatsApp!
            </p>

            <div className="w-full text-left p-3 rounded-xl bg-white border border-brand-border font-mono text-[11px] text-brand-muted max-h-44 overflow-y-auto whitespace-pre-wrap">
              {submittedOrder.rawMessage}
            </div>

            <div className="w-full space-y-2 pt-2">
              <a
                href={submittedOrder.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#20BA5C] transition-colors shadow-soft"
              >
                <MessageCircle className="w-4 h-4" />
                Open WhatsApp Chat
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={handleCopy}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-brand-border text-xs font-medium text-brand-brown hover:bg-brand-creamDark transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Copied to Clipboard!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Order Message
                  </>
                )}
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          /* Empty State */
          <div className="flex-1 p-8 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-brand-creamDark border border-brand-border flex items-center justify-center mb-4 text-brand-muted">
              <ShoppingBag className="w-8 h-8 stroke-1" />
            </div>
            <h3 className="font-serif text-xl font-semibold text-brand-brown">
              Your basket is empty
            </h3>
            <p className="text-xs text-brand-muted mt-2 max-w-xs leading-relaxed">
              Explore our everlasting crochet bouquets, hair accessories, or fine sketch portraits to add handmade items.
            </p>
            <button
              onClick={onClose}
              className="mt-6 px-6 py-2.5 rounded-full bg-brand-brown text-white text-xs font-semibold hover:bg-black transition-colors"
            >
              Start Exploring
            </button>
          </div>
        ) : (
          /* Active Cart Items & Checkout Form */
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <div className="flex items-center justify-between text-xs pb-1">
              <Link
                href="/cart"
                onClick={onClose}
                className="text-brand-terracotta hover:underline font-semibold"
              >
                Open Full Cart Page →
              </Link>
            </div>

            {/* Cart Items List */}
            <div className="space-y-3">
              {items.map((item) => {
                const variantLabel =
                  item.selectedVariants && item.selectedVariants.length > 0
                    ? item.selectedVariants.map((v) => `${v.name}: ${v.value}`).join(", ")
                    : null;

                return (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-2xl bg-white border border-brand-border/80 flex items-start gap-3 shadow-xs"
                  >
                    {/* Item Image */}
                    <div className="w-16 h-16 rounded-xl bg-brand-creamDark overflow-hidden flex-shrink-0 border border-brand-border">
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

                    {/* Title & Price */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-sm font-semibold text-brand-brown truncate">
                        {item.title}
                      </h4>
                      {variantLabel && (
                        <span className="text-[11px] text-brand-terracotta block truncate">
                          {variantLabel}
                        </span>
                      )}
                      <span className="text-[11px] text-brand-muted block mt-0.5">
                        {formatCurrency(item.price)} each
                      </span>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-2 mt-2">
                        <div className="inline-flex items-center rounded-full border border-brand-border bg-brand-creamDark px-2 py-0.5">
                          <button
                            onClick={() => CartStorage.updateQuantity(item.id, item.quantity - 1)}
                            className="p-0.5 text-brand-brown hover:text-black"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold px-2 text-brand-brown">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => CartStorage.updateQuantity(item.id, item.quantity + 1)}
                            className="p-0.5 text-brand-brown hover:text-black"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => CartStorage.removeItem(item.id)}
                          className="p-1 text-brand-muted hover:text-red-700 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Line Total */}
                    <div className="text-right flex-shrink-0">
                      <span className="font-serif font-bold text-sm text-brand-brown">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Customer Details Form */}
            <div className="mt-6 pt-4 border-t border-brand-border space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-brand-brown block">
                Delivery Details
              </span>

              {error && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <input
                type="text"
                placeholder="Your Full Name *"
                value={customerName}
                onChange={(e) => updateField("name", e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-brown"
              />

              <input
                type="tel"
                placeholder="WhatsApp Phone Number *"
                value={customerPhone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-brown"
              />

              <input
                type="text"
                placeholder="Delivery City *"
                value={customerCity}
                onChange={(e) => updateField("city", e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-brown"
              />

              <textarea
                rows={2}
                placeholder="Special notes (e.g. gift wrap, custom colors)"
                value={notes}
                onChange={(e) => updateField("notes", e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-brand-border text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-brown"
              />
            </div>
          </div>
        )}

        {/* Drawer Footer */}
        {items.length > 0 && !submittedOrder && (
          <div className="p-5 border-t border-brand-border bg-white/90">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-brand-muted">Cart Subtotal</span>
              <span className="font-serif text-2xl font-bold text-brand-brown">
                {formatCurrency(total)}
              </span>
            </div>

            <Button
              onClick={handleWhatsAppCheckout}
              variant="terracotta"
              size="lg"
              className="w-full shadow-md"
              isLoading={isPending}
            >
              <MessageCircle className="w-4 h-4 mr-1.5" />
              Place Order on WhatsApp
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>

            <p className="text-[10px] text-center text-brand-muted mt-2.5 leading-tight flex items-center justify-center gap-1">
              <Heart className="w-3 h-3 text-brand-terracotta inline flex-shrink-0" />
              <span>Direct conversation with creators. Delivery & payment confirmed on WhatsApp.</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
