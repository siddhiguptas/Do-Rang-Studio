# System Architecture Document

## 1. High-Level Architecture Overview

Do Rang Studio utilizes a modern Jamstack / Serverless architecture built on Next.js App Router, deployed to **Netlify Free Tier**, using **Supabase** (PostgreSQL + Auth + Storage) as the backend-as-a-service.

```
                           +---------------------------+
                           |       Customer Client     |
                           |  (Mobile / Desktop Web)   |
                           +-------------+-------------+
                                         |
                                         v
                     +---------------------------------------+
                     |         Netlify Edge / CDN            |
                     |  - Next.js App Router (SSR & Static)  |
                     |  - Caching & Asset Distribution       |
                     +-------------------+-------------------+
                                         |
                       +-----------------+-----------------+
                       |                                   |
                       v                                   v
        +-----------------------------+     +-----------------------------+
        |     Public Storefront       |     |       Admin Portal          |
        |  - Dynamic Product Pages    |     |  - Protected Route Group    |
        |  - Category Navigation      |     |  - Mobile Optimized Forms   |
        |  - Cart & Commission Flow   |     |  - Supabase Auth Guard      |
        +--------------+--------------+     +--------------+--------------+
                       |                                   |
                       +-----------------+-----------------+
                                         |
                                         v
                     +---------------------------------------+
                     |         Supabase BaaS (Free Tier)     |
                     |  - PostgreSQL with Row Level Security |
                     |  - Supabase Storage (Optimized WebP)  |
                     |  - Supabase Auth (Admin Session)      |
                     +-------------------+-------------------+
                                         |
                                         v
                           +---------------------------+
                           |  WhatsApp Order Bridge    |
                           |  (wa.me URL Scheme)       |
                           +---------------------------+
```

---

## 2. Technology Stack & Justification

| Layer | Technology | Justification & Zero-Cost Rationale |
|---|---|---|
| **Framework** | Next.js 14/15 App Router | Server Components (RSC) for fast SEO rendering, client components for interactive UI, built-in API route handling. |
| **Language** | TypeScript | Strong type safety across database models, validation schemas, and UI state. |
| **Styling** | Tailwind CSS + Lucide Icons | Utility-first, zero-runtime overhead, easily customized warm craft aesthetic. |
| **Validation** | Zod | Runtime schema validation for forms, API bodies, and configuration. |
| **Database & Auth** | Supabase (PostgreSQL + RLS + GoTrue) | Free tier includes 500MB DB, built-in Auth, instant REST APIs, and granular Row Level Security. |
| **Storage** | Supabase Storage | 1GB free storage for product photos and commission reference images with public CDN URLs. |
| **Hosting** | Netlify Free Tier | Generous 100GB bandwidth, seamless Next.js App Router support via `@netlify/plugin-nextjs`, zero cost. |
| **Order Gateway** | WhatsApp URL Scheme (`wa.me`) | Free, personal, directly establishes direct customer-to-creator communication with zero transaction fees. |

---

## 3. Layer Separation & Directory Organization

```
do-rang-studio/
├── app/
│   ├── (storefront)/              # Public route group (layout with Nav, Footer, Cart Drawer)
│   │   ├── page.tsx               # Curated Homepage (Hero, Featured Departments, Process)
│   │   ├── crochet/               # Crochet Corner collection & department landing
│   │   ├── art/                   # Art Studio collection & department landing
│   │   ├── creations/             # All Creations catalog with filters & search
│   │   │   └── [slug]/            # Dynamic product detail page
│   │   ├── commissions/           # Bespoke order request form
│   │   ├── story/                 # Mother-Daughter story & behind the scenes
│   │   └── contact/               # Studio contact & WhatsApp details
│   ├── admin/                     # Protected Admin Dashboard
│   │   ├── login/                 # Owner login screen
│   │   ├── layout.tsx             # Admin shell with mobile navigation
│   │   ├── page.tsx               # Overview dashboard & quick actions
│   │   ├── products/              # Product management (add/edit/delete/stock)
│   │   ├── categories/            # Department category manager
│   │   ├── commissions/           # Inbound commission leads viewer
│   │   └── settings/              # Brand name, WhatsApp number, announcements
│   ├── api/                       # Lightweight Next.js API endpoints (e.g. image compress/health)
│   ├── globals.css                # Tailwind base styles and craft theme variables
│   └── layout.tsx                 # Root layout (Fonts, Meta, Toast Provider)
├── components/
│   ├── layout/                    # Header, MobileNav, Footer, AnnouncementBar
│   ├── products/                  # ProductCard, ProductGrid, FilterToolbar, ImageGallery
│   ├── cart/                      # CartDrawer, CartItemRow, WhatsAppCheckoutButton
│   ├── forms/                     # CommissionForm, ProductEditorForm, ImageUploader
│   └── ui/                        # Reusable primitives (Button, Input, Badge, Dialog, Modal)
├── features/
│   ├── products/                  # Queries, mutations, and domain logic for products
│   ├── crochet/                   # Crochet department specific hooks and components
│   ├── artwork/                   # Art studio specific hooks and components
│   ├── orders/                    # Cart state management and WhatsApp message encoding
│   └── admin/                     # Admin state, stats aggregation, image upload pipelines
├── lib/
│   ├── supabase/
│   │   ├── client.ts              # Browser Supabase client (createBrowserClient)
│   │   ├── server.ts              # Server Component Supabase client (createServerClient)
│   │   ├── middleware.ts          # Session refresh & protected route guard
│   │   └── types.ts               # Auto-generated / custom DB types
│   ├── validations/               # Zod schemas (productSchema, commissionSchema, settingsSchema)
│   ├── utils/                     # Formatting, slugify, cn() class merger, currency helper
│   └── config/
│       └── brand.ts               # Configurable brand settings (fallback defaults)
├── types/                         # Global TypeScript definitions
├── supabase/
│   └── migrations/                # SQL DDL schemas and RLS security policies
└── docs/                          # Architecture, DB design, PRD, and roadmaps
```

---

## 4. Authentication & Security Strategy

1. **Supabase SSR Pattern:**  
   Uses `@supabase/ssr` to securely manage auth tokens in HTTP-only, SameSite cookies. Server components read cookies securely without exposing secrets.
2. **Middleware Route Protection:**  
   Next.js `middleware.ts` intercepts all requests to `/admin/*` (except `/admin/login`). Unauthenticated users are redirected to `/admin/login` with `returnUrl`.
3. **Database Row Level Security (RLS):**  
   - Public users can only execute `SELECT` queries on `is_active = true` records.
   - Only authenticated users with an authorized email / role can execute `INSERT`, `UPDATE`, or `DELETE`.
4. **Environment Variables Isolation:**  
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are safe for client-side bundle.
   - `SUPABASE_SERVICE_ROLE_KEY` is strictly for server-side migration or administrative tasks and is never bundled into client code.

---

## 5. Storage & Bandwidth Optimization (Zero-Cost Guardrail)

To strictly safeguard the 1GB free storage limit on Supabase:
- **Client-Side Compression:** Images selected by the owner are compressed using the HTML5 Canvas / WebP API in the browser before network transmission.
- Max image resolution: 1600px width/height.
- Max file size target: < 250 KB per image (down from 5MB-10MB mobile camera photos).
- File naming strategy: `products/{department}/{timestamp}-{slug}.webp`.
