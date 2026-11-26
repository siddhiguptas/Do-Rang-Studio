# Do Rang Studio — Zero-Cost Netlify Production Deployment Guide 🌸🎨

> **Strict Budget:** **₹0 / month**  
> **Target Platform:** **Netlify Free** + **Supabase Free Tier**  
> **Commercial Suitability:** Netlify Free permits commercial business use under its standard free usage allowances (unlike Vercel Hobby, which strictly forbids commercial stores).

---

## 1. Zero-Cost Architecture Overview

- **Hosting & Edge Delivery:** Netlify Free Tier (100GB/month bandwidth, 300 build minutes/month, automated HTTPS).
- **Runtime:** Next.js 14 App Router powered by `@netlify/plugin-nextjs`.
- **Database & Identity:** Supabase PostgreSQL Free Tier (500MB DB storage, 50,000 monthly active auth users).
- **File Storage:** Supabase Storage Free Tier (1GB storage quota, protected by pre-upload WebP compression to `<250KB`).
- **Cart & Order Dispatch:** Standard WhatsApp Click-to-Chat (`https://wa.me/PHONE?text=...`) — 100% free, zero transaction fees.

---

## 2. Supabase Setup (Database & Storage)

### Step 2.1: Create Project
1. Log in to [Supabase](https://supabase.com) and create a free project named `do-rang-studio`.
2. Choose your closest region (e.g. `ap-south-1` Mumbai for India).
3. Securely save your database password.

### Step 2.2: Apply Migrations
Open the Supabase **SQL Editor** and execute the version-controlled migrations in order from `supabase/migrations/`:
1. `001_complete_schema.sql`: Creates 16 relational tables, enums, indexes, Row Level Security (RLS) policies, and the `is_admin()` security function.
2. `002_storage_setup.sql`: Creates 4 storage buckets (`product-images`, `journal-images`, `brand-assets` [public], and `commission-images` [private]) with RLS upload policies.
3. `003_seed_data.sql`: Seeds initial studio categories, realistic products for Crochet and Art Studio, FAQs, and site settings.

### Step 2.3: Provision the Initial Administrator
1. In the Supabase dashboard, navigate to **Authentication > Users** and click **Invite User** or **Add User**.
2. Enter the studio owner's email address (e.g. `owner@dorangstudio.in`) and a secure password.
3. Copy the generated User UID from the user table.
4. Run this query in the Supabase SQL Editor to grant admin privileges:
```sql
INSERT INTO public.profiles (id, full_name, role)
VALUES ('<PASTE-USER-UID-HERE>', 'Studio Owner', 'admin')
ON CONFLICT (id) DO UPDATE SET role = 'admin';
```

---

## 3. Netlify Deployment (Step-by-Step)

### Step 3.1: Connect GitHub Repository
1. Push your project to GitHub.
2. Log in to [Netlify](https://app.netlify.com).
3. Click **"Add new site" > "Import an existing project"**.
4. Select **GitHub** and choose the `do-rang-studio` repository.

### Step 3.2: Build Configuration
Netlify automatically detects `netlify.toml` in your repository:
- **Build command:** `npm run build`
- **Publish directory:** `.next`
- **Plugin:** `@netlify/plugin-nextjs` (Pre-configured in `netlify.toml`)
- **Node version:** `20` (Configured in `netlify.toml`)

### Step 3.3: Configure Environment Variables
In the Netlify site creation wizard (or under **Site configuration > Environment variables**), add:

| Variable Name | Example Value | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | `https://xyz.supabase.co` | Your Supabase project API URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOi...` | Supabase public anonymous API key |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOi...` | **Server-only** key (Never prefix with `NEXT_PUBLIC_`) |
| `NEXT_PUBLIC_DEFAULT_BRAND_NAME` | `Do Rang Studio` | Default store brand name |
| `NEXT_PUBLIC_DEFAULT_WHATSAPP_NUMBER` | `919876543210` | Business WhatsApp (10–12 digits without `+`) |
| `NEXT_PUBLIC_SITE_URL` | `https://your-site.netlify.app` | Production URL (or custom domain) |

### Step 3.4: Deploy
Click **"Deploy site"**. Netlify will build all 32 static and dynamic routes and configure serverless functions automatically.

---

## 4. Custom Domain & Free SSL Setup

1. In the Netlify dashboard, go to **Site configuration > Domain management**.
2. Click **"Add a domain"** and enter your purchased domain (e.g. `dorangstudio.in`).
3. Add the DNS records to your domain registrar (GoDaddy, Namecheap, BigRock, etc.):
   - **Apex domain (`@`):** `A` record pointing to `75.2.60.5`
   - **Subdomain (`www`):** `CNAME` record pointing to `your-site.netlify.app`
4. Netlify will automatically provision and renew a free Let's Encrypt SSL certificate (HTTPS).

---

## 5. Free-Tier Safeguards & Operational Rules

1. **Bandwidth:** Netlify provides **100 GB/month** for free. Next.js static asset caching ensures HTML, CSS, and JS bundles consume negligible bandwidth.
2. **Build Minutes:** Netlify provides **300 build minutes/month**. Production builds take ~1 minute, allowing ~300 site deploys monthly.
3. **Image Compression:** Always upload photos through the Studio Desk (`/admin/products/new`). The client-side WebP compressor reduces 5MB–10MB phone pictures to `<250KB`, keeping your 1GB Supabase storage safe indefinitely.
4. **Database Dormancy:** Free Supabase projects pause after 7 days without queries. Normal storefront visits or WhatsApp cart inquiries reset this timer. Visiting the site once a week keeps the database active.
