"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ProductWithRelations, Product } from "@/types";
import { Badge, formatAvailabilityLabel } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import { CartStorage, generateCartItemId } from "@/features/orders/cart-store";
import { ShoppingBag, Check, MessageSquare, Sparkles, Flower2, Palette } from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";

export interface ProductCardProps {
  product: ProductWithRelations | Product;
  aspectRatio?: "square" | "portrait";
  showDepartmentBadge?: boolean;
}

export function ProductCard({
  product,
  aspectRatio = "square",
  showDepartmentBadge = true,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const isPipe = product.department === "pipecleaner";
  const isCrochet = product.department === "crochet";

  const images = "images" in product && product.images ? product.images : [];
  const primaryImage =
    images.find((img) => img.is_primary)?.image_url ||
    (images.length > 0 ? images[0].image_url : null);
  const secondaryImage = images.length > 1 ? images[1].image_url : null;

  const isPurchasable =
    product.availability !== "sold_out" && product.availability !== "commission_only";

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isPurchasable) return;

    const cartItemId = generateCartItemId(product.id);

    CartStorage.addItem({
      id: cartItemId,
      productId: product.id,
      title: product.name,
      slug: product.slug,
      price: product.price,
      imageUrl: primaryImage || "",
      department: product.department,
      quantity: 1,
      isMadeToOrder: product.is_made_to_order,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <TiltCard maxTilt={6} className="h-full">
      <div className="group flex flex-col h-full rounded-3xl bg-brand-creamLight border border-brand-border/80 overflow-hidden shadow-soft hover:shadow-3d transition-all duration-300">
        {/* Image Container with organic soft rounding */}
      <Link
        href={`/shop/${product.slug}`}
        className="relative block overflow-hidden bg-brand-creamDark"
      >
        <div
          className={
            aspectRatio === "portrait"
              ? "aspect-[4/5] w-full relative"
              : "aspect-square w-full relative"
          }
        >
          {primaryImage ? (
            <>
              <img
                src={primaryImage}
                alt={product.name}
                loading="lazy"
                className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                  secondaryImage ? "group-hover:opacity-0" : ""
                }`}
              />
              {secondaryImage && (
                <img
                  src={secondaryImage}
                  alt={`${product.name} detail`}
                  loading="lazy"
                  className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out group-hover:scale-105"
                />
              )}
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-brand-muted text-xs p-4 text-center">
              <span className="font-serif italic text-sm text-brand-muted/70 mb-1">
                Handmade Creation
              </span>
              <span>Photo coming soon</span>
            </div>
          )}

          {/* Availability & Department Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
            {showDepartmentBadge && (
              <Badge
                variant={isCrochet ? "crochet" : isPipe ? "ready_to_ship" : "art"}
                className="inline-flex items-center gap-1"
              >
                {isCrochet ? (
                  <Flower2 className="w-3 h-3" />
                ) : isPipe ? (
                  <Sparkles className="w-3 h-3 text-[#D99A45]" />
                ) : (
                  <Palette className="w-3 h-3" />
                )}
                <span>{isCrochet ? "Crochet Corner" : isPipe ? "Pipe Cleaner" : "Art Studio"}</span>
              </Badge>
            )}
            <Badge variant={product.availability}>
              {formatAvailabilityLabel(product.availability)}
            </Badge>
          </div>

          {/* Floating Action Button (Only for purchasable items) */}
          {isPurchasable ? (
            <button
              onClick={handleQuickAdd}
              type="button"
              className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/95 text-brand-brown shadow-card flex items-center justify-center opacity-90 sm:opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95 hover:bg-brand-brown hover:text-white"
              title="Add to Basket"
              aria-label="Add to Basket"
            >
              {added ? (
                <Check className="w-4 h-4 text-emerald-600 animate-in zoom-in" />
              ) : (
                <ShoppingBag className="w-4 h-4" />
              )}
            </button>
          ) : product.availability === "commission_only" ? (
            <div className="absolute bottom-3 right-3 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-brand-brown text-white shadow-card flex items-center gap-1">
                <MessageSquare className="w-3 h-3" /> Commission
              </span>
            </div>
          ) : null}
        </div>
      </Link>

      {/* Product Content Details */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Category or Clean Collection Label */}
          {"category" in product && product.category?.name ? (
            <span className="text-[11px] font-medium text-brand-muted uppercase tracking-wider block mb-1">
              {product.category.name}
            </span>
          ) : product.creator_label &&
            !product.creator_label.toLowerCase().includes("mummy") &&
            !product.creator_label.toLowerCase().includes("beti") &&
            !product.creator_label.toLowerCase().includes("mother") &&
            !product.creator_label.toLowerCase().includes("daughter") ? (
            <span className="text-[11px] font-medium text-brand-muted uppercase tracking-wider block mb-1">
              {product.creator_label}
            </span>
          ) : null}

          <Link href={`/shop/${product.slug}`} className="block group/title">
            <h3 className="font-serif text-lg font-semibold text-brand-brown group-hover/title:text-brand-terracotta transition-colors line-clamp-1 leading-snug">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 text-xs text-brand-muted line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="mt-4 pt-3 border-t border-brand-borderLight flex items-baseline justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-bold text-brand-brown">
              {formatCurrency(product.price)}
            </span>
            {product.original_price && product.original_price > product.price && (
              <span className="text-xs text-brand-muted line-through">
                {formatCurrency(product.original_price)}
              </span>
            )}
          </div>

          <Link
            href={`/shop/${product.slug}`}
            className="text-xs font-semibold text-brand-terracotta hover:text-brand-terracottaDark transition-colors inline-flex items-center gap-1"
          >
            {product.availability === "commission_only"
              ? "Commission →"
              : product.availability === "sold_out"
              ? "Sold Out →"
              : "Details →"}
          </Link>
        </div>
      </div>
      </div>
    </TiltCard>
  );
}
