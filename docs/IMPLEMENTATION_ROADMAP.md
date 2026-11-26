# Implementation Roadmap

## 1. Project Phases & Milestones

```
+-----------------------------------------------------------------------------------+
|  STAGE 1: FOUNDATION & ARCHITECTURE (Current Stage)                              |
|  - Complete Architectural Documentation                                           |
|  - Initialize Next.js 14/15 App Router + TypeScript + Tailwind                   |
|  - Configure Zero-Cost Netlify & Supabase Free Tier bindings                     |
|  - Scaffold Modular Directory Structure & Reusable Component System              |
|  - Establish Supabase SSR Client Helpers & Base Types                            |
|  - Verify Type-Check & Build Stability                                            |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|  STAGE 2: DATABASE MIGRATIONS & SEED DATA                                         |
|  - Apply PostgreSQL Schemas (Departments, Categories, Products, Images, Settings) |
|  - Configure Supabase Storage Buckets ('product-images', 'commissions')          |
|  - Implement Row Level Security (RLS) policies                                    |
|  - Seed initial realistic data for Crochet Corner and Art Studio                  |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|  STAGE 3: PUBLIC STOREFRONT & DUAL DEPARTMENT BROWSING                           |
|  - Visual Identity & Pinterest-style Masonry Grid                                 |
|  - Crochet Corner & Art Studio landing pages                                      |
|  - Search, Filter by category, price, and stock status                            |
|  - Product Detail Page (PDP) with high-res gallery & storytelling                 |
|  - Mother-Daughter Story & Studio Journal section                                 |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|  STAGE 4: CART & WHATSAPP ORDERING ENGINE                                         |
|  - LocalStorage persisted Cart Drawer with micro-animations                       |
|  - Direct WhatsApp Order Message Formatter (`wa.me`)                              |
|  - Bespoke Commission Request Form with Reference Image Upload                    |
|  - Zero-cost image compression utility (HTML5 Canvas/WebP)                       |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|  STAGE 5: MOBILE-FIRST NON-TECHNICAL ADMIN DASHBOARD                              |
|  - Supabase Auth Login with Session Cookies                                       |
|  - Clean, jargon-free product management (Add, Edit, Mark Sold, Delete)          |
|  - Category manager and store settings (Announcement banner, WhatsApp number)     |
|  - Inbound Commission lead viewer with WhatsApp reply button                      |
+-----------------------------------------------------------------------------------+
                                         |
                                         v
+-----------------------------------------------------------------------------------+
|  STAGE 6: POLISH, FREE-TIER AUDIT & DEPLOYMENT                                    |
|  - Lighthouse optimization (Mobile Core Web Vitals)                               |
|  - Netlify build configuration (`netlify.toml` + Next.js runtime plugin)          |
|  - Free-tier quota safeguards & error boundaries                                  |
|  - User acceptance testing & documentation hand-off                               |
+-----------------------------------------------------------------------------------+
```

---

## 2. Zero-Cost Maintenance & Quota Checklist

- [x] **No Paid Services Used:** Only Netlify Free, Supabase Free, GitHub Free.
- [x] **Image Quotas:** Pre-upload WebP compression keeps DB storage well below 1GB.
- [x] **Database Size:** Lean schema with indexing; expected size for 500 products < 25MB (out of 500MB free quota).
- [x] **Bandwidth:** Next.js static asset caching and Netlify global CDN stay within 100GB monthly allowance.
- [x] **Order Flow:** 100% free via standard `wa.me` links without third-party messaging APIs.
