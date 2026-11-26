-- ==============================================================================
-- DO RANG STUDIO — COMPLETE PRODUCTION RELATIONAL SCHEMA
-- Migration: 001_complete_schema.sql
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS
DO $$ BEGIN
    CREATE TYPE department_type AS ENUM ('crochet', 'art', 'other');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE product_availability AS ENUM (
        'ready_to_ship',
        'made_to_order',
        'one_of_a_kind',
        'commission_only',
        'sold_out'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE journal_post_type AS ENUM (
        'sketch',
        'work_in_progress',
        'finished_creation',
        'studio_moments',
        'behind_the_scenes',
        'creative_experiments'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE commission_status AS ENUM (
        'new',
        'in_discussion',
        'accepted',
        'in_progress',
        'completed',
        'declined'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE order_intent_status AS ENUM (
        'awaiting_whatsapp_confirmation',
        'confirmed',
        'fulfilled',
        'cancelled'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('admin', 'editor');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. PROFILES & IDENTITY (Admin Accounts only)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    role user_role NOT NULL DEFAULT 'admin',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Function to check if the current requester is an active admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin'
  );
$$;

-- 4. CATEGORIES (Hierarchical, Department-driven)
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    department department_type NOT NULL DEFAULT 'crochet',
    description TEXT,
    parent_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    cover_image TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    original_price NUMERIC(10, 2) CHECK (original_price IS NULL OR original_price >= price),
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    department department_type NOT NULL DEFAULT 'crochet',
    creator_label TEXT, -- e.g. "Daughter's Craft", "Mother's Fine Art"
    availability product_availability NOT NULL DEFAULT 'made_to_order',
    stock_quantity INT DEFAULT 1 CHECK (stock_quantity IS NULL OR stock_quantity >= 0),
    is_made_to_order BOOLEAN NOT NULL DEFAULT true,
    estimated_production_days INT DEFAULT 5,
    materials TEXT,      -- e.g. "Milk cotton yarn, floral wire, pearl beads" or "200gsm Fabriano paper, General's charcoal"
    dimensions TEXT,     -- e.g. "12 in x 8 in" or "A4 (21 x 29.7 cm)"
    care_instructions TEXT,
    customization_available BOOLEAN NOT NULL DEFAULT true,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    is_bestseller BOOLEAN NOT NULL DEFAULT false,
    is_published BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PRODUCT IMAGES (Ordered gallery)
CREATE TABLE IF NOT EXISTS public.product_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    is_primary BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. PRODUCT VARIANTS (Colors, sizes, specifications)
CREATE TABLE IF NOT EXISTS public.product_variants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL, -- e.g. "Color", "Dimensions"
    variant_value TEXT NOT NULL, -- e.g. "Blush Pink", "Framed A3"
    price_adjustment NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    stock_quantity INT CHECK (stock_quantity IS NULL OR stock_quantity >= 0),
    is_available BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. CREATIVE JOURNAL (Behind the scenes, sketches, studio moments)
CREATE TABLE IF NOT EXISTS public.journal_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    content TEXT NOT NULL,
    post_type journal_post_type NOT NULL DEFAULT 'work_in_progress',
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    is_published BOOLEAN NOT NULL DEFAULT true,
    published_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.journal_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    journal_post_id UUID REFERENCES public.journal_posts(id) ON DELETE CASCADE NOT NULL,
    image_url TEXT NOT NULL,
    caption TEXT,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. CUSTOM COMMISSIONS
CREATE TABLE IF NOT EXISTS public.commission_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    department department_type NOT NULL DEFAULT 'art',
    description TEXT NOT NULL,
    preferred_colors TEXT,
    budget TEXT,
    deadline DATE,
    status commission_status NOT NULL DEFAULT 'new',
    private_admin_notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.commission_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    commission_request_id UUID REFERENCES public.commission_requests(id) ON DELETE CASCADE NOT NULL,
    image_url TEXT NOT NULL,
    original_filename TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. WHATSAPP ORDER INTENTS
-- Note: Order intents capture cart snapshot at inquiry time. They are not paid orders.
CREATE TABLE IF NOT EXISTS public.order_intents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    reference_number TEXT UNIQUE NOT NULL, -- e.g. "DRS-20261123-A91B"
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    customer_city TEXT NOT NULL,
    customer_pincode TEXT,
    customer_notes TEXT,
    subtotal NUMERIC(10, 2) NOT NULL CHECK (subtotal >= 0),
    status order_intent_status NOT NULL DEFAULT 'awaiting_whatsapp_confirmation',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.order_intent_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_intent_id UUID REFERENCES public.order_intents(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE RESTRICT NOT NULL, -- Safeguard: cannot delete product referenced by orders
    product_name_snapshot TEXT NOT NULL,
    product_slug_snapshot TEXT NOT NULL,
    unit_price_snapshot NUMERIC(10, 2) NOT NULL,
    selected_variants JSONB DEFAULT '[]'::jsonb,
    quantity INT NOT NULL CHECK (quantity > 0),
    item_subtotal NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. GENERAL ENQUIRIES & CONTACT
CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    is_read BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. SITE SETTINGS & CONTENT
CREATE TABLE IF NOT EXISTS public.site_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand_name TEXT NOT NULL DEFAULT 'Do Rang Studio',
    tagline TEXT DEFAULT 'Handcrafted with Love by Mother & Daughter',
    whatsapp_number TEXT NOT NULL DEFAULT '919876543210',
    email_address TEXT DEFAULT 'contact@dorangstudio.com',
    instagram_url TEXT,
    youtube_url TEXT,
    pinterest_url TEXT,
    announcement_text TEXT DEFAULT '🌸 Welcoming custom crochet & fine art commissions! Chat with us directly on WhatsApp.',
    is_announcement_active BOOLEAN NOT NULL DEFAULT true,
    hero_title TEXT DEFAULT 'Two Generations. Two Mediums of Love.',
    hero_subtitle TEXT DEFAULT 'Handcrafted crochet bouquets & accessories by daughter; fine charcoal portraits, sketches & devotional art by mother.',
    hero_image_url TEXT,
    footer_text TEXT DEFAULT 'Handmade with care and patience in India. Zero middlemen, direct personal artistry.',
    commission_notice TEXT DEFAULT 'Currently accepting commissions for upcoming celebrations and festivals.',
    is_accepting_commissions BOOLEAN NOT NULL DEFAULT true,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 13. FAQ ITEMS
CREATE TABLE IF NOT EXISTS public.faq_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    department department_type NOT NULL DEFAULT 'other',
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 14. CURATED COLLECTIONS
CREATE TABLE IF NOT EXISTS public.collections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    cover_image TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.collection_products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    collection_id UUID REFERENCES public.collections(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(collection_id, product_id)
);

-- ==============================================================================
-- 15. PERFORMANCE INDEXES
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_department ON public.products(department_type(department));
CREATE INDEX IF NOT EXISTS idx_products_published ON public.products(is_published);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON public.products(is_featured);
CREATE INDEX IF NOT EXISTS idx_categories_dept ON public.categories(department);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON public.categories(slug);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_product_variants_product ON public.product_variants(product_id);
CREATE INDEX IF NOT EXISTS idx_journal_published ON public.journal_posts(is_published);
CREATE INDEX IF NOT EXISTS idx_journal_images_post ON public.journal_images(journal_post_id);
CREATE INDEX IF NOT EXISTS idx_commissions_status ON public.commission_requests(status);
CREATE INDEX IF NOT EXISTS idx_order_intents_ref ON public.order_intents(reference_number);
CREATE INDEX IF NOT EXISTS idx_order_intent_items_order ON public.order_intent_items(order_intent_id);
CREATE INDEX IF NOT EXISTS idx_order_intent_items_product ON public.order_intent_items(product_id);

-- ==============================================================================
-- 16. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.journal_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commission_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commission_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_intents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_intent_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faq_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collection_products ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- A. PROFILES
-- ------------------------------------------------------------------------------
-- Admin can view all profiles; public cannot view any profile.
CREATE POLICY "Admins can view profiles" ON public.profiles
    FOR SELECT TO authenticated
    USING (public.is_admin());

-- Users cannot self-promote to admin or update profiles unless they are already an admin
CREATE POLICY "Admins can update profiles" ON public.profiles
    FOR UPDATE TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- B. CATEGORIES
-- ------------------------------------------------------------------------------
-- Public can view active categories
CREATE POLICY "Public read active categories" ON public.categories
    FOR SELECT USING (is_active = true);

-- Admins full access
CREATE POLICY "Admins full access categories" ON public.categories
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- C. PRODUCTS, IMAGES & VARIANTS
-- ------------------------------------------------------------------------------
-- Public can only view published products
CREATE POLICY "Public read published products" ON public.products
    FOR SELECT USING (is_published = true);

CREATE POLICY "Public read published product images" ON public.product_images
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.products p
            WHERE p.id = product_images.product_id AND p.is_published = true
        )
    );

CREATE POLICY "Public read published product variants" ON public.product_variants
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.products p
            WHERE p.id = product_variants.product_id AND p.is_published = true
        )
    );

-- Admins full access
CREATE POLICY "Admins full access products" ON public.products
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access product images" ON public.product_images
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access product variants" ON public.product_variants
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- D. JOURNAL POSTS & IMAGES
-- ------------------------------------------------------------------------------
-- Public can only view published journal posts
CREATE POLICY "Public read published journal" ON public.journal_posts
    FOR SELECT USING (is_published = true);

CREATE POLICY "Public read journal images" ON public.journal_images
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.journal_posts j
            WHERE j.id = journal_images.journal_post_id AND j.is_published = true
        )
    );

-- Admins full access
CREATE POLICY "Admins full access journal posts" ON public.journal_posts
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access journal images" ON public.journal_images
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- E. CUSTOM COMMISSIONS
-- ------------------------------------------------------------------------------
-- Public can submit new commission requests & reference images
CREATE POLICY "Public insert commission request" ON public.commission_requests
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

CREATE POLICY "Public insert commission images" ON public.commission_images
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

-- Public CANNOT view commissions (protecting customer privacy and reference photos)
-- Only admins can read, update, or delete commissions
CREATE POLICY "Admins full access commission requests" ON public.commission_requests
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access commission images" ON public.commission_images
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- F. WHATSAPP ORDER INTENTS
-- ------------------------------------------------------------------------------
-- Public can create order intents (when generating WhatsApp cart link)
CREATE POLICY "Public insert order intents" ON public.order_intents
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

CREATE POLICY "Public insert order intent items" ON public.order_intent_items
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

-- Public CANNOT browse other customers' order intents
-- Only admins can view and update order intents
CREATE POLICY "Admins full access order intents" ON public.order_intents
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins full access order intent items" ON public.order_intent_items
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- G. ENQUIRIES
-- ------------------------------------------------------------------------------
-- Public can insert enquiries
CREATE POLICY "Public insert enquiries" ON public.enquiries
    FOR INSERT TO anon, authenticated
    WITH CHECK (true);

-- Only admins can view/manage enquiries
CREATE POLICY "Admins full access enquiries" ON public.enquiries
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- H. SITE SETTINGS & CONTENT
-- ------------------------------------------------------------------------------
-- Public can read site settings
CREATE POLICY "Public read site settings" ON public.site_settings
    FOR SELECT USING (true);

-- Admins full access
CREATE POLICY "Admins full access site settings" ON public.site_settings
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

-- ------------------------------------------------------------------------------
-- I. FAQ ITEMS & COLLECTIONS
-- ------------------------------------------------------------------------------
CREATE POLICY "Public read active faqs" ON public.faq_items
    FOR SELECT USING (is_active = true);

CREATE POLICY "Admins full access faqs" ON public.faq_items
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Public read active collections" ON public.collections
    FOR SELECT USING (is_active = true);

CREATE POLICY "Admins full access collections" ON public.collections
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Public read collection products" ON public.collection_products
    FOR SELECT USING (true);

CREATE POLICY "Admins full access collection products" ON public.collection_products
    FOR ALL TO authenticated
    USING (public.is_admin())
    WITH CHECK (public.is_admin());
