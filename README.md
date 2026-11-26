# Do Rang Studio — E-Commerce & Art Portfolio 🌸🎨

> **"Two makers, one little world of creativity."**  
> A production-ready, full-stack website for a real mother-daughter family creative business.

---

## 🌟 The Business & Product Vision

- **Crochet Corner (Daughter):** Handmade crochet bouquets, everlasting flowers, mini bags, phone pouches, hair accessories, jewellery, and decorative crafts.
- **Art Studio (Mother):** Graphite & charcoal portraits, pencil sketches, devotional Pichwai paintings, and sacred mandalas.
- **Order Model (Version 1):** Zero payment gateway fees. All cart orders generate structured, URL-encoded WhatsApp messages (`https://wa.me/PHONE?text=...`) and persist order intent snapshots in PostgreSQL.
- **Platform Budget:** **Strict ₹0 / month**. Built exclusively on free tiers (Netlify Free, Supabase PostgreSQL & Storage Free, GitHub Free).

---

## 🚀 Technology Stack

- **Framework:** Next.js 14 (App Router, Server Components, Server Actions)
- **Language:** TypeScript 5 (Strict type safety)
- **Styling:** Tailwind CSS (Custom warm editorial brand palette: Cream, Sage, Dusty Rose, Butter Yellow, Terracotta, Dark Brown)
- **Database & Auth:** Supabase PostgreSQL with 16 tables, Row Level Security (RLS), and SSR Cookie Auth (`@supabase/ssr`)
- **Validation:** Zod validation for all client & server payloads
- **Icons:** Lucide React
- **Testing:** Native Node.js test runner (`node:test`, `node:assert`)
- **Deployment Target:** Netlify Free + Custom Domain (Zero-cost hosting with `@netlify/plugin-nextjs`)

---

## 📂 Project Architecture

```
├── app/
│   ├── (storefront)/        # Public customer-facing storefront
│   │   ├── page.tsx         # Editorial Homepage (10 storytelling sections)
│   │   ├── crochet/         # Crochet Corner department landing
│   │   ├── art/             # Art Studio department landing
│   │   ├── shop/            # Catalog with search, filters & PDP ([slug])
│   │   ├── cart/            # Browser-persisted cart & WhatsApp checkout
│   │   ├── custom-orders/   # Bespoke commission request form with photo upload
│   │   ├── journal/         # Creative Journal diary & post page ([slug])
│   │   ├── about/           # Mother-daughter brand story & studio journey
│   │   ├── contact/         # Contact inquiry form & studio details
│   │   └── faq/             # Dynamic accordion FAQ
│   ├── admin/               # Mobile-first Studio Desk for non-technical owners
│   │   ├── page.tsx         # High-level overview & large action buttons
│   │   ├── products/        # Product CRUD, availability toggles & 5-step wizard
│   │   ├── categories/      # Category manager with accidental deletion protection
│   │   ├── requests/        # Inbound custom commission inquiries & private notes
│   │   ├── orders/          # WhatsApp cart snapshots & 1-tap customer chat
│   │   ├── enquiries/       # Contact submissions manager
│   │   ├── faq/             # FAQ manager
│   │   └── settings/        # Store WhatsApp number, banner & text manager
│   ├── sitemap.ts           # Dynamic XML sitemap generator
│   └── robots.ts            # Crawler configuration
├── components/              # Modular UI components (BrandLogo, ProductCard, Drawer, Gallery)
├── features/                # Domain feature slices (orders, products, commissions, settings)
├── lib/                     # Supabase clients, brand config, utils, validations, auth guards
├── supabase/migrations/     # Version-controlled SQL migrations & storage definitions
├── tests/                   # Automated unit & integration test suite
└── docs/                    # Architectural runbooks & owner manuals
```

---

## 🛠️ Quick Start (Local Development)

### 1. Clone & Install
```bash
git clone https://github.com/your-username/do-rang-studio.git
cd do-rang-studio
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Fill in your Supabase project credentials.

### 3. Run Migrations
Execute the SQL files in `supabase/migrations/` in order inside your Supabase project SQL Editor.

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Run Automated Tests
```bash
npm test
npm run type-check
```

---

## 📖 Documentation Index

- [Production Deployment Guide](docs/DEPLOYMENT.md)
- [Owner Studio Desk Manual](docs/ADMIN_GUIDE.md)
- [Database Backup & Recovery Runbook](docs/DATABASE_BACKUP.md)
- [System Architecture](docs/SYSTEM_ARCHITECTURE.md)
- [Database Design](docs/DATABASE_DESIGN.md)

---

## 🔒 Security & Privacy

- Full Row Level Security (RLS) on all database tables.
- Admin routes and server actions protected by session cookies and role checks.
- Public uploads compressed client-side to WebP to eliminate quota exhaustion.
- Anti-bot honeypot protection on public inquiry forms.
- Sensitive environment variables never exposed in browser bundles.
