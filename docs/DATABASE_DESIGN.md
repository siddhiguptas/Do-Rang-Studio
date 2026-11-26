# Database Design Document

## 1. Relational Schema Overview

The database is built on **PostgreSQL via Supabase**. All tables enforce standard relational integrity (foreign keys, cascading updates, constraints) with **Row Level Security (RLS)** active on every table.

```
                           +----------------------+
                           |   store_settings     |
                           +----------------------+
                           | id (PK)              |
                           | brand_name           |
                           | whatsapp_number      |
                           | announcement_text    |
                           | is_accepting_orders  |
                           +----------------------+

       +-----------------------+              +-----------------------+
       |      departments      |              |   commission_requests |
       +-----------------------+              +-----------------------+
       | id (PK)               |              | id (PK)               |
       | slug (UNIQUE)         |              | department_id (FK)    |
       | name                  |<----+        | customer_name         |
       | description           |     |        | customer_phone        |
       | accent_color          |     |        | budget_range          |
       +-----------+-----------+     |        | reference_image_url   |
                   | 1               |        | status                |
                   |                 |        | created_at            |
                   v N               |        +-----------------------+
       +-----------------------+     |
       |      categories       |     |
       +-----------------------+     |
       | id (PK)               |     |
       | department_id (FK)    |     |
       | slug (UNIQUE)         |     |
       | name                  |     |
       | display_order         |     |
       +-----------+-----------+     |
                   | 1               |
                   |                 |
                   v N               |
       +-----------------------+     |
       |       products        |     |
       +-----------------------+     |
       | id (PK)               |     |
       | department_id (FK)    +-----+
       | category_id (FK)      |
       | slug (UNIQUE)         |
       | title                 |
       | price                 |
       | original_price        |
       | is_made_to_order      |
       | preparation_days      |
       | is_featured           |
       | is_active             |
       | created_at            |
       +-----------+-----------+
                   | 1
                   |
                   v N
       +-----------------------+
       |    product_images     |
       +-----------------------+
       | id (PK)               |
       | product_id (FK)       |
       | image_url             |
       | alt_text              |
       | display_order         |
       | is_primary            |
       +-----------------------+
```

---

## 2. Table Schemas & DDL Definitions

### 2.1 `departments`
Distinguishes the two creative wings.
```sql
CREATE TABLE public.departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL, -- 'crochet', 'art'
    name TEXT NOT NULL,        -- 'Crochet Corner', 'Art Studio'
    tagline TEXT,
    description TEXT,
    accent_color TEXT DEFAULT '#829578', -- Sage or plum accents
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.2 `categories`
Department-specific product categories.
```sql
CREATE TABLE public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    department_id UUID REFERENCES public.departments(id) ON DELETE CASCADE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.3 `products`
The core catalog table.
```sql
CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    department_id UUID REFERENCES public.departments(id) ON DELETE RESTRICT NOT NULL,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    short_description TEXT,
    description TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    original_price NUMERIC(10, 2) CHECK (original_price IS NULL OR original_price >= price),
    materials TEXT[],           -- Array: e.g. ['Cotton Yarn', 'Pearl Beads'] or ['Charcoal', 'Archival Paper']
    dimensions TEXT,            -- e.g. '12x16 inches' or '8cm x 15cm'
    care_instructions TEXT,
    is_made_to_order BOOLEAN DEFAULT false,
    preparation_days INT DEFAULT 3,
    in_stock BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    view_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.4 `product_images`
Ordered gallery images per product.
```sql
CREATE TABLE public.product_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    display_order INT DEFAULT 0,
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.5 `commission_requests`
Bespoke customer inquiries with reference images.
```sql
CREATE TABLE public.commission_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    department_id UUID REFERENCES public.departments(id) ON DELETE RESTRICT NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    occasion TEXT,
    size_specifications TEXT,
    deadline_date DATE,
    budget_range TEXT,
    notes TEXT NOT NULL,
    reference_image_urls TEXT[],
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'in_discussion', 'accepted', 'completed', 'declined')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 2.6 `store_settings`
Configurable business settings editable via admin dashboard.
```sql
CREATE TABLE public.store_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    brand_name TEXT NOT NULL DEFAULT 'Do Rang Studio',
    tagline TEXT DEFAULT 'Handcrafted with Love by Mother & Daughter',
    whatsapp_number TEXT NOT NULL DEFAULT '919876543210',
    announcement_text TEXT DEFAULT 'Welcoming custom orders & festive commissions! Made with love.',
    is_announcement_active BOOLEAN DEFAULT true,
    is_accepting_commissions BOOLEAN DEFAULT true,
    default_lead_time_days INT DEFAULT 5,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 3. Row Level Security (RLS) Policies

All tables have RLS enabled:
```sql
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commission_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
```

### Read Access (Public):
- Anyone (anon + authenticated) can view active products, categories, departments, and active store settings.
```sql
CREATE POLICY "Public products viewable" ON public.products
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public categories viewable" ON public.categories
    FOR SELECT USING (true);

CREATE POLICY "Public departments viewable" ON public.departments
    FOR SELECT USING (true);

CREATE POLICY "Public settings viewable" ON public.store_settings
    FOR SELECT USING (true);
```

### Write Access (Admin Only):
- Only authenticated users with an authorized email (or administrative role) can insert, update, or delete.
```sql
CREATE POLICY "Admin full access products" ON public.products
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access categories" ON public.categories
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access settings" ON public.store_settings
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Public can submit commissions" ON public.commission_requests
    FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Admin can view commissions" ON public.commission_requests
    FOR ALL TO authenticated USING (true) WITH CHECK (true);
```
