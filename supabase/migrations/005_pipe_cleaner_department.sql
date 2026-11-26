-- ==============================================================================
-- DO RANG STUDIO: Migration 005 - Dedicated Pipe Cleaner Department & Categories
-- ==============================================================================
-- NOTE FOR SUPABASE SQL EDITOR:
-- Postgres requires new enum values to be committed before being used in an INSERT.
-- Please run STEP 1 first (click Run), then run STEP 2 (click Run).
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- STEP 1: Run this line alone first, then click "Run":
-- ------------------------------------------------------------------------------
ALTER TYPE department_type ADD VALUE IF NOT EXISTS 'pipecleaner';


-- ------------------------------------------------------------------------------
-- STEP 2: After Step 1 succeeds, paste and run this block:
-- ------------------------------------------------------------------------------
/*
INSERT INTO public.categories (name, slug, department, description, sort_order, is_active)
VALUES
    ('Flower Bouquets', 'pipe-cleaner-flower-bouquets', 'pipecleaner', 'Velvety fuzzy chenille bouquets, everlasting tulips, sunflowers, and customized floral bunches.', 1, true),
    ('Keychains & Charms', 'pipe-cleaner-keychains-charms', 'pipecleaner', 'Adorable fuzzy bag charms, bendable miniature characters, and cheerful pocket keepsakes.', 2, true),
    ('Diyas & Festive Décor', 'pipe-cleaner-diyas-festive-decor', 'pipecleaner', 'Handcrafted chenille diyas, Diwali floral rangolis, pooja thali decor, and holiday ornaments.', 3, true),
    ('Flower Pots & Planters', 'pipe-cleaner-flower-pots-planters', 'pipecleaner', 'Mini potted desk flowers, tabletop potted daisies, and velvety botanical desk companions.', 4, true),
    ('Home Décor', 'pipe-cleaner-home-decor', 'pipecleaner', 'Chenille wall displays, floral framed art, aesthetic tabletop centerpieces, and festival decor.', 5, true),
    ('Wearable Accessories', 'pipe-cleaner-wearable-accessories', 'pipecleaner', 'Whimsical fuzzy hair clips, floral headbands, craft brooches, and wearable petal rings.', 6, true)
ON CONFLICT (slug) DO UPDATE
SET department = 'pipecleaner',
    name = EXCLUDED.name,
    description = EXCLUDED.description,
    sort_order = EXCLUDED.sort_order,
    is_active = true;

UPDATE public.products
SET department = 'pipecleaner'
WHERE department = 'crochet'
  AND (
    name ILIKE '%pipe cleaner%'
    OR description ILIKE '%pipe cleaner%'
    OR category_id IN (SELECT id FROM public.categories WHERE slug LIKE '%pipe-cleaner%')
  );
*/
