# Product Requirements Document (PRD)
**Project Name:** Do Rang Studio (Working Title / Configurable Brand Name)  
**Founders:** Mother & Daughter Creative Duo  
**Platform Version:** 1.0 (MVP Foundation)  
**Budget:** ₹0 / month (Strict Free-Tier Architecture)

---

## 1. Executive Summary & Brand Vision

**Do Rang Studio** ("Two Hues / Two Shades") is a family-owned creative studio celebrating handmade artistry across two distinct yet complementary creative disciplines:
1. **Crochet Corner (Department 1):** Handcrafted crochet bouquets, perpetual flowers, phone bags, sling bags, hair accessories, handmade jewellery, home decor, amigurumi keychains, and pipe-cleaner crafts.
2. **Art Studio (Department 2):** Fine graphite & charcoal portraits, pencil sketches, acrylic/oil paintings, traditional & devotional artworks (Pichwai, Madhubani, deities), sacred mandala art, festive decor, and custom commemorative art.

The brand's essence is **Pinterest-inspired, warm, tactile, premium yet homely**. It honors traditional craftsmanship while delivering an effortless, contemporary browsing experience.

---

## 2. Key Objectives & Principles

1. **Dual Department Experience:** Customers can seamlessly filter between *Crochet Corner* and *Art Studio*, or browse an integrated "All Works" feed.
2. **Zero-Friction Ordering (WhatsApp Directed):** In Version 1, no payment gateway fees or complex checkout forms exist. Customers build a cart and initiate a customized, pre-formatted order summary directly via WhatsApp (`https://wa.me/...`).
3. **Bespoke Commissions & Inquiries:** Dedicated commission request flows for custom portraits, wedding bouquets, or personalized gifts with reference image attachment support.
4. **Non-Technical Admin Experience:** The mother-daughter team must be able to add products, adjust prices, mark items sold, and upload images directly from their smartphones with zero code or technical jargon.
5. **Strict ₹0 Operating Budget:** 100% free-tier compliant (Netlify Free, Supabase Free, Open Source tools). Client-side image optimization to conserve free storage and bandwidth quotas.

---

## 3. User Personas

### Persona A: The Art & Craft Admirer (Customer)
- **Motivations:** Looking for thoughtful, heartfelt handmade gifts (anniversaries, birthdays, housewarming, home sanctuaries).
- **Behaviors:** Browses visually on mobile (Instagram/Pinterest mindset), appreciates seeing work-in-progress (WIP) and detail shots, expects transparent pricing and easy communication.
- **Pain Point:** Intimidated by complex e-commerce checkouts for custom art; prefers personal confirmation via WhatsApp.

### Persona B: The Mother & Daughter Creators (Store Admins)
- **Motivations:** Share their creations with the world, receive legitimate inquiries, update availability without needing a developer.
- **Behaviors:** Uses mobile devices (smartphones/tablets). Not tech-savvy with database consoles or markdown code.
- **Needs:** Plain language buttons ("Add New Creation", "Mark as Sold Out", "Show on Homepage"), instant photo upload with automatic compression, simple toggle controls.

---

## 4. Functional Requirements

### 4.1 Storefront & Browsing
- **Dynamic Catalog:** All products and categories loaded from Supabase PostgreSQL (zero hardcoded items).
- **Pinterest-Style Responsive Grid:** Masonry/dynamic layout honoring varied aspect ratios of sketches and crochet work.
- **Department Switcher:** Interactive tab/toggle with subtle color accent cues (e.g., warm sage for Crochet, rich plum/espresso for Art Studio).
- **Filter & Search:** Filter by department, category, price range, availability (Ready to Ship vs. Made to Order), and text search.
- **Product Details:** High-resolution image carousel/zoom, storytelling descriptions, dimensions, materials used, care instructions, preparation lead time, and stock status.

### 4.2 Interactive Delight & Micro-Interactions
- Tactile hover states, gentle page transitions, floating WhatsApp speed-dial, playful yarn/brush micro-accents, animated cart count badge.

### 4.3 Shopping Cart & WhatsApp Checkout
- **Client-Side Cart:** Persisted in `localStorage`.
- **Cart Drawer/Modal:** Item list, quantity toggles, gift note input, estimated dispatch window calculation.
- **WhatsApp Message Generator:** Encodes product titles, selected variants, quantities, itemized subtotal, recipient city/pincode, and direct web links to the products into a clean WhatsApp dispatch message.

### 4.4 Custom Commission Request Flow
- Dedicated request form for custom crochet bouquets or bespoke portraiture.
- Fields: Department, Occasion, Preferred Size/Dimensions, Deadline/Event Date, Notes.
- Image attachment: Uploads reference photo directly to Supabase Storage and attaches the secure public URL to the WhatsApp inquiry.

### 4.5 Story & Process (Behind the Scenes)
- "Our Story / Meet the Artists" section explaining the mother-daughter bond.
- Studio Journal / Process showcase (timelapse sketch videos, yarn selection, WIP photos).

### 4.6 Mobile-First Admin Dashboard
- **Protected Access:** Supabase Email/Password authentication with session cookies via Next.js SSR middleware.
- **Product Management:** Add/Edit/Delete products, multi-image upload with client-side WebP compression, toggle active/draft/featured status.
- **Category Management:** Create dynamic categories per department (e.g., "Mini Bags", "Devotional Art").
- **Business Profile Settings:** Update brand name, tagline, WhatsApp contact number, welcome message, announcement bar banner, and commission availability status.

---

## 5. Non-Functional Requirements

| Metric / Area | Requirement |
|---|---|
| **Performance** | Core Web Vitals (LCP < 2.5s, CLS < 0.1, FID/INP < 100ms) on 4G mobile connections. |
| **Responsiveness** | Mobile-first (360px) up to 4K ultra-wide screens. |
| **Accessibility** | WCAG 2.1 AA compliance (semantic tags, keyboard navigation, high-contrast text). |
| **Security** | Row Level Security (RLS) on all Supabase tables, secure HTTP-only auth cookies, sanitized inputs. |
| **Zero Cost** | Strict adherence to free tier limits (Netlify Free, Supabase Free Tier). |

---

## 6. Zero-Cost Budget Guardrails

- **Hosting:** Netlify Starter (100 GB bandwidth / month, 300 build minutes / month).
- **Database & Auth:** Supabase Free (500 MB PostgreSQL database, 50,000 MAU auth).
- **Storage:** Supabase Storage (1 GB file storage, 2 GB egress bandwidth).
- **Image Optimization:** Browser-side canvas/WebP compression to under 250 KB per image before upload, preventing quota exhaustion.
- **Messaging:** Direct URL scheme `https://wa.me/<number>?text=<encoded_message>` (Zero API cost).
