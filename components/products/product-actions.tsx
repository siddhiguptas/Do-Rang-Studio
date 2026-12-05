"use client";

import React, { useState } from "react";
import { ProductWithRelations, ProductVariant } from "@/types";
import { formatCurrency, createWhatsAppUrl } from "@/lib/utils";
import { CartStorage, generateCartItemId } from "@/features/orders/cart-store";
import { useSiteSettings } from "@/components/providers/site-settings-provider";
import { Button } from "@/components/ui/button";
import { Badge, formatAvailabilityLabel } from "@/components/ui/badge";
import { ShoppingBag, Check, MessageCircle, Clock, Heart, ShieldCheck, ArrowRight, Palette } from "lucide-react";
import Link from "next/link";

export interface ProductActionsProps {
  product: ProductWithRelations;
}

export function ProductActions({ product }: ProductActionsProps) {
  const { whatsappNumber } = useSiteSettings();
  const [selectedVariants, setSelectedVariants] = useState<Record<string, ProductVariant>>({});
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const isCrochet = product.department === "crochet";
  const variants = product.variants || [];

  // Group variants by name (e.g. "Color Palette", "Framing Option")
  const groupedVariants = variants.reduce<Record<string, ProductVariant[]>>((acc, variant) => {
    if (!acc[variant.name]) acc[variant.name] = [];
    acc[variant.name].push(variant);
    return acc;
  }, {});

  const handleVariantSelect = (groupName: string, variant: ProductVariant) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [groupName]: variant,
    }));
  };

  // Calculate price adjustment based on selected variants
  const additionalPrice = Object.values(selectedVariants).reduce(
    (sum, v) => sum + (v.price_adjustment || 0),
    0
  );
  const currentPrice = product.price + additionalPrice;

  // Max selectable quantity
  const isOneOfAKind = product.availability === "one_of_a_kind";
  const isMadeToOrder = product.availability === "made_to_order" || product.is_made_to_order;
  const maxQty = isOneOfAKind
    ? 1
    : isMadeToOrder || !product.stock_quantity || product.stock_quantity <= 1
    ? 10
    : product.stock_quantity;

  const isSoldOut = product.availability === "sold_out";
  const isCommissionOnly = product.availability === "commission_only";
  const isPurchasable = !isSoldOut && !isCommissionOnly;

  const handleAddToCart = () => {
    if (!isPurchasable) return;

    const primaryImage =
      product.images && product.images.length > 0
        ? product.images.find((i) => i.is_primary)?.image_url || product.images[0].image_url
        : "";

    const selectedVariantsList = Object.entries(selectedVariants).map(([name, v]) => ({
      name,
      value: v.variant_value,
      priceAdjustment: v.price_adjustment,
    }));

    const cartItemId = generateCartItemId(product.id, selectedVariantsList);

    CartStorage.addItem({
      id: cartItemId,
      productId: product.id,
      title: product.name,
      slug: product.slug,
      price: currentPrice,
      imageUrl: primaryImage,
      department: product.department,
      quantity,
      isMadeToOrder: product.is_made_to_order,
      selectedVariants: selectedVariantsList,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  // WhatsApp Inquiry URL for this exact product
  const inquiryMessage = `🌸 *Product Inquiry — Do Rang Studio* 🌸\n\nHello! I have a question about: *${product.name}*\n• Price: ₹${currentPrice}\n• Department: ${
    isCrochet ? "Crochet Corner" : "Art Studio"
  }\n${
    Object.keys(selectedVariants).length > 0
      ? `• Preferred Option: ${Object.values(selectedVariants)
          .map((v) => v.variant_value)
          .join(", ")}\n`
      : ""
  }\nCould you please let me know availability and lead time? Thank you! ✨`;

  const whatsappInquiryUrl = createWhatsAppUrl(
    whatsappNumber,
    inquiryMessage
  );

  return (
    <div className="space-y-6 pt-4 border-t border-brand-border">
      {/* Dynamic Price Display */}
      <div className="flex items-baseline gap-3">
        <span className="font-serif text-3xl sm:text-4xl font-bold text-brand-brown">
          {formatCurrency(currentPrice)}
        </span>
        {product.original_price && product.original_price > product.price && (
          <span className="text-sm text-brand-muted line-through">
            {formatCurrency(product.original_price)}
          </span>
        )}
        <span className="text-[11px] text-brand-muted ml-1">
          (Free personal WhatsApp confirmation)
        </span>
      </div>

      {/* Availability & Lead Time Notice */}
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant={product.availability}>
          {formatAvailabilityLabel(product.availability)}
        </Badge>

        {product.estimated_production_days > 0 && product.is_made_to_order && (
          <span className="inline-flex items-center gap-1.5 text-xs text-brand-muted bg-brand-creamDark px-3 py-1 rounded-full border border-brand-borderLight">
            <Clock className="w-3.5 h-3.5 text-brand-terracotta" />
            Estimated crafting time: {product.estimated_production_days} business days
          </span>
        )}
      </div>

      {/* Interactive Variant Options */}
      {Object.entries(groupedVariants).map(([groupName, groupVariants]) => (
        <div key={groupName} className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-brand-brown">
            Choose {groupName}:
          </label>
          <div className="flex flex-wrap gap-2">
            {groupVariants.map((v) => {
              const isSelected = selectedVariants[groupName]?.id === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => handleVariantSelect(groupName, v)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    isSelected
                      ? "bg-brand-brown text-white border-brand-brown shadow-xs"
                      : "bg-white border-brand-border text-brand-brown hover:bg-brand-creamDark"
                  }`}
                >
                  {v.variant_value}
                  {v.price_adjustment > 0 && ` (+₹${v.price_adjustment})`}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Quantity Selector & Action Buttons */}
      {isPurchasable ? (
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-3">
            {/* Quantity Selector */}
            {!isOneOfAKind && (
              <div className="inline-flex items-center rounded-full border border-brand-border bg-brand-creamDark p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-brand-brown hover:bg-white text-sm transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="w-10 text-center text-xs font-bold text-brand-brown select-none">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                  disabled={quantity >= maxQty}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-brand-brown hover:bg-white text-sm transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            )}

            {/* Add to Basket Button */}
            <Button
              onClick={handleAddToCart}
              variant="terracotta"
              size="lg"
              className="flex-1 shadow-soft"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4 mr-2 text-white animate-in zoom-in" />
                  Added to Basket!
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Add to Basket
                </>
              )}
            </Button>
          </div>

          {/* Quick WhatsApp Inquiry Option */}
          <div>
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#25D366]/40 bg-[#EAF9EE] text-[#136C3D] text-xs font-semibold hover:bg-[#D5F4DE] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#1EBE5D]" />
              Ask a Question about this Piece on WhatsApp
            </a>
          </div>
        </div>
      ) : isCommissionOnly ? (
        /* Commission Only Notice & Action */
        <div className="p-5 rounded-2xl bg-art-tint border border-art-border space-y-3">
          <div>
            <span className="text-xs font-bold text-brand-brown inline-flex items-center gap-1.5 block">
              <Palette className="w-3.5 h-3.5 text-art-primary" />
              <span>Bespoke Commission Portfolio Piece</span>
            </span>
            <p className="text-xs text-brand-muted mt-1 leading-relaxed">
              This artwork is an original studio portfolio piece. You can commission a similar custom portrait or traditional painting crafted from your personal photos.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <Link
              href={`/commissions?dept=${product.department}&product=${encodeURIComponent(
                product.name
              )}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full bg-brand-brown text-white text-xs font-semibold hover:bg-black transition-colors shadow-soft"
            >
              Request Custom Commission <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full bg-[#25D366] text-white text-xs font-semibold hover:bg-[#20BA5C] transition-colors shadow-soft"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      ) : (
        /* Sold Out Notice */
        <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-center space-y-2">
          <span className="text-xs font-bold text-gray-700 block">
            Currently Sold Out
          </span>
          <p className="text-xs text-gray-500">
            This handmade creation has found a home. You can inquire on WhatsApp to request when another piece will be crafted.
          </p>
          <a
            href={whatsappInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#136C3D] hover:text-[#0C4728] underline pt-1"
          >
            <MessageCircle className="w-3.5 h-3.5" /> Inquire about remake on WhatsApp
          </a>
        </div>
      )}

      {/* Family Trust Bulletins */}
      <div className="pt-4 border-t border-brand-borderLight grid grid-cols-2 gap-3 text-xs text-brand-muted">
        <div className="flex items-center gap-2">
          <Heart className="w-3.5 h-3.5 text-brand-terracotta flex-shrink-0" />
          <span>Crafted in small home batches</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-crochet-primary flex-shrink-0" />
          <span>Zero online payment risk (UPI on WhatsApp)</span>
        </div>
      </div>
    </div>
  );
}
