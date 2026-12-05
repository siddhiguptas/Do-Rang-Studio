"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSiteSettings } from "@/components/providers/site-settings-provider";
import { CartStorage } from "@/features/orders/cart-store";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { BrandLogo } from "@/components/ui/brand-logo";
import { ShoppingBag, Sparkles, Menu, X, Instagram, Heart, ArrowRight } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const settings = useSiteSettings();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const items = CartStorage.getItems();
      const count = items.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(count);
    };

    updateCount();
    window.addEventListener("cart_updated", updateCount);
    return () => window.removeEventListener("cart_updated", updateCount);
  }, []);

  // Close mobile menu on navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/crochet", label: "Crochet Corner", accent: "crochet" },
    { href: "/pipe-cleaner", label: "Pipe Cleaner Crafts", accent: "yellow" },
    { href: "/art", label: "Art Studio", accent: "art" },
    { href: "/shop", label: "Shop All" },
    { href: "/custom-orders", label: "Custom Orders" },
    { href: "/about", label: "Our Story" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-brand-cream/95 backdrop-blur-md border-b border-brand-border/70 transition-all">
        {/* Subtle Announcement Bar */}
        {settings.isAnnouncementActive && (
          <div className="bg-brand-brown text-brand-cream text-xs py-1.5 px-4 text-center font-medium flex items-center justify-center gap-2 tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-brand-yellow animate-gentle-float" />
            <span>{settings.announcementText}</span>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Mobile Menu Trigger */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2.5 rounded-full text-brand-brown hover:bg-brand-creamDark transition-colors"
                aria-label="Open navigation menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>

            {/* Logo / Brand Name */}
            <Link href="/" className="group flex items-center gap-3 text-left">
              <BrandLogo size="md" />
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-brown block leading-none">
                  {settings.brandName}
                </span>
                <span className="text-[10px] text-brand-muted tracking-widest uppercase block mt-1">
                  Crochet Corner & Fine Art
                </span>
              </div>
            </Link>

            {/* Desktop Minimal Elegant Navigation */}
            <nav className="hidden md:flex items-center gap-7 text-xs font-medium tracking-wide">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition-colors py-1 relative ${
                      isActive
                        ? "text-brand-brown font-semibold"
                        : "text-brand-muted hover:text-brand-brown"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-terracotta rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Cart & Social Trigger */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex p-2 rounded-full text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark transition-colors"
                title="Follow on Instagram"
                aria-label="Follow Do Rang Studio on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <button
                onClick={() => setIsCartOpen(true)}
                type="button"
                className="relative p-2.5 rounded-full hover:bg-brand-creamDark text-brand-brown transition-colors"
                title="Open Craft Basket"
                aria-label="Open Craft Basket"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 bg-brand-terracotta text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-in zoom-in">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-brand-brown/40 backdrop-blur-xs flex">
          <div className="w-4/5 max-w-sm bg-brand-creamLight h-full shadow-2xl flex flex-col border-r border-brand-border p-6 animate-in slide-in-from-left duration-300">
            {/* Top Brand Info & Close */}
            <div className="flex items-center justify-between pb-5 border-b border-brand-border">
              <div>
                <h3 className="font-serif text-lg font-bold text-brand-brown">
                  {settings.brandName}
                </h3>
                <span className="text-[11px] text-brand-muted">
                  {settings.tagline}
                </span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-full text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Links with Large Touch Targets */}
            <div className="flex-1 py-6 space-y-1 overflow-y-auto">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-brand-creamDark text-brand-brown font-semibold shadow-xs"
                        : "text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark/60"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-4 h-4 opacity-40" />
                  </Link>
                );
              })}
            </div>

            {/* Mobile Footer with Social & WhatsApp */}
            <div className="pt-4 border-t border-brand-border space-y-3">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-brand-muted hover:text-brand-brown p-2"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow our studio on Instagram</span>
              </a>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="w-full py-3 rounded-full bg-brand-brown text-white text-xs font-semibold flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                View Basket ({cartCount})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer Instance */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
