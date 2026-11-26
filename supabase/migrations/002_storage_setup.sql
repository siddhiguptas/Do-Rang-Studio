-- ==============================================================================
-- DO RANG STUDIO — STORAGE BUCKETS & RLS POLICIES
-- Migration: 002_storage_setup.sql
-- ==============================================================================

-- 1. BUCKET REGISTRATION
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES 
    (
        'product-images',
        'product-images',
        true,
        5242880, -- 5MB limit (pre-compressed client-side to <250KB)
        ARRAY['image/webp', 'image/jpeg', 'image/png']::text[]
    ),
    (
        'journal-images',
        'journal-images',
        true,
        5242880,
        ARRAY['image/webp', 'image/jpeg', 'image/png']::text[]
    ),
    (
        'brand-assets',
        'brand-assets',
        true,
        5242880,
        ARRAY['image/webp', 'image/jpeg', 'image/png', 'image/svg+xml']::text[]
    ),
    (
        'commission-images',
        'commission-images',
        false, -- PRIVATE: Customers' reference photos must NOT be publicly enumerable
        10485760, -- 10MB limit for high-res reference photos
        ARRAY['image/webp', 'image/jpeg', 'image/png', 'application/pdf']::text[]
    )
ON CONFLICT (id) DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 2. STORAGE RLS POLICIES

-- Product Images
CREATE POLICY "Public read product images" ON storage.objects
    FOR SELECT
    USING (bucket_id = 'product-images');

CREATE POLICY "Admin manage product images" ON storage.objects
    FOR ALL TO authenticated
    USING (bucket_id = 'product-images' AND public.is_admin())
    WITH CHECK (bucket_id = 'product-images' AND public.is_admin());

-- Journal Images
CREATE POLICY "Public read journal images" ON storage.objects
    FOR SELECT
    USING (bucket_id = 'journal-images');

CREATE POLICY "Admin manage journal images" ON storage.objects
    FOR ALL TO authenticated
    USING (bucket_id = 'journal-images' AND public.is_admin())
    WITH CHECK (bucket_id = 'journal-images' AND public.is_admin());

-- Brand Assets
CREATE POLICY "Public read brand assets" ON storage.objects
    FOR SELECT
    USING (bucket_id = 'brand-assets');

CREATE POLICY "Admin manage brand assets" ON storage.objects
    FOR ALL TO authenticated
    USING (bucket_id = 'brand-assets' AND public.is_admin())
    WITH CHECK (bucket_id = 'brand-assets' AND public.is_admin());

-- Commission Reference Images
-- Public can upload reference pictures for custom commission inquiries
CREATE POLICY "Public upload commission reference" ON storage.objects
    FOR INSERT TO anon, authenticated
    WITH CHECK (bucket_id = 'commission-images');

-- Only authenticated admins can read, list or delete private commission reference images
CREATE POLICY "Admin read commission reference" ON storage.objects
    FOR SELECT TO authenticated
    USING (bucket_id = 'commission-images' AND public.is_admin());

CREATE POLICY "Admin delete commission reference" ON storage.objects
    FOR DELETE TO authenticated
    USING (bucket_id = 'commission-images' AND public.is_admin());
