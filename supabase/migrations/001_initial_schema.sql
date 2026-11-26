-- ==============================================================================
-- DO RANG STUDIO — INITIAL DATABASE SCHEMA MIGRATION
-- Free Tier PostgreSQL Schema with Row Level Security (RLS)
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS
DO $$ BEGIN
    CREATE TYPE commission_status AS ENUM ('new', 'in_discussion', 'accepted', 'in_progress', 'completed', 'declined');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. STORE SETTINGS (Single-row configuration for brand info, WhatsApp, banner)
CREATE TABLE IF NOT EXISTS public.store_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    brand_name TEXT NOT NULL DEFAULT 'Do Rang Studio',
    tagline TEXT DEFAULT 'Handcrafted with Love by Mother & Daughter',
    about_story TEXT DEFAULT 'Do Rang Studio represents two generations, two artistic souls, and two mediums—crochet and fine art. Every creation is handmade with meticulous care, patience, and love.',
    whatsapp_number TEXT NOT NULL DEFAULT '919876543210',
    announcement_text TEXT DEFAULT '🌸 Welcoming custom crochet & bespoke portrait orders! Handcrafted with love.',
    is_announcement_active BOOLEAN DEFAULT true,
    is_accepting_commissions BOOLEAN DEFAULT true,
    crochet_lead_time_days INT DEFAULT 5,
    art_lead_time_days INT DEFAULT 10,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. DEPARTMENTS (Crochet Corner & Art Studio)
CREATE TABLE IF NOT EXISTS public.departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    tagline TEXT,
    description TEXT,
    accent_color TEXT DEFAULT '#7D8C71',
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. CATEGORIES
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    department_id UUID REFERENCES public.departments(id) ON DELETE CASCADE NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    department_id UUID REFERENCES public.departments(id) ON DELETE RESTRICT NOT NULL,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    short_description TEXT,
    description TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    original_price NUMERIC(10, 2) CHECK (original_price IS NULL OR original_price >= price),
    materials TEXT[] DEFAULT '{}',
    dimensions TEXT,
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

-- 7. PRODUCT IMAGES
CREATE TABLE IF NOT EXISTS public.product_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    image_url TEXT NOT NULL,
    alt_text TEXT,
    display_order INT DEFAULT 0,
    is_primary BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. COMMISSION REQUESTS
CREATE TABLE IF NOT EXISTS public.commission_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    department_id UUID REFERENCES public.departments(id) ON DELETE RESTRICT NOT NULL,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_email TEXT,
    occasion TEXT,
    size_specifications TEXT,
    deadline_date DATE,
    budget_range TEXT,
    notes TEXT NOT NULL,
    reference_image_urls TEXT[] DEFAULT '{}',
    status commission_status DEFAULT 'new',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_products_department ON public.products(department_id);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_active ON public.products(is_active);
CREATE INDEX IF NOT EXISTS idx_categories_department ON public.categories(department_id);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images(product_id);

-- 10. ROW LEVEL SECURITY (RLS)
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.commission_requests ENABLE ROW LEVEL SECURITY;

-- RLS POLICIES

-- Public Read Policies
CREATE POLICY "Public read store settings" ON public.store_settings
    FOR SELECT USING (true);

CREATE POLICY "Public read active departments" ON public.departments
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public read active categories" ON public.categories
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public read active products" ON public.products
    FOR SELECT USING (is_active = true);

CREATE POLICY "Public read product images" ON public.product_images
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.products p
            WHERE p.id = product_images.product_id AND p.is_active = true
        )
    );

-- Commission submission by public
CREATE POLICY "Public can insert commission requests" ON public.commission_requests
    FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Admin Full Access Policies (Authenticated users)
CREATE POLICY "Admin full access store settings" ON public.store_settings
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access departments" ON public.departments
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access categories" ON public.categories
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access products" ON public.products
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access product images" ON public.product_images
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin full access commissions" ON public.commission_requests
    FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- 11. INITIAL SEED DATA
INSERT INTO public.departments (slug, name, tagline, description, accent_color, display_order)
VALUES 
    ('crochet', 'Crochet Corner', 'Handmade flora, bags, accessories & warm threads', 'Hand-stitched blooms that never fade, charming bags, hair pieces, and cozy gifts handcrafted with premium yarn.', '#7D8C71', 1),
    ('art', 'Art Studio', 'Fine portraits, sacred mandalas & heartfelt sketches', 'Detailed pencil sketches, expressive charcoal portraits, traditional folk art, and personalized artistic memories.', '#4A2835', 2)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.store_settings (brand_name, tagline, whatsapp_number, announcement_text)
VALUES (
    'Do Rang Studio',
    'Handcrafted with Love by Mother & Daughter',
    '919876543210',
    '🌸 Welcoming custom crochet & portrait commissions! Connect with us on WhatsApp.'
)
ON CONFLICT DO NOTHING;
