-- ==============================================================================
-- DO RANG STUDIO — SEED DATA MIGRATION
-- Migration: 003_seed_data.sql
-- ==============================================================================

-- 1. SITE SETTINGS SEED
INSERT INTO public.site_settings (
    brand_name,
    tagline,
    whatsapp_number,
    email_address,
    instagram_url,
    pinterest_url,
    announcement_text,
    is_announcement_active,
    hero_title,
    hero_subtitle,
    footer_text,
    commission_notice,
    is_accepting_commissions
)
VALUES (
    'Do Rang Studio',
    'Two makers, one little world of creativity.',
    '919876543210',
    'hello@dorangstudio.com',
    'https://instagram.com/dorangstudio',
    'https://pinterest.com/dorangstudio',
    '🌸 Welcoming custom crochet bouquets & bespoke portrait commissions! Handcrafted with patient love.',
    true,
    'Two makers, one little world of creativity.',
    'Hand-stitched crochet blooms & charming accessories by daughter; fine charcoal portraits, pencil sketches & devotional art by mother.',
    'Handmade with love and devotion in India. No middlemen — direct conversation with the creators.',
    'Custom commissions open for upcoming weddings, anniversaries, and sacred celebrations.',
    true
)
ON CONFLICT (id) DO NOTHING;

-- 2. CATEGORIES SEED

-- Complete Crochet Corner Categories
INSERT INTO public.categories (name, slug, department, description, sort_order, is_active)
VALUES
    ('Crochet Flowers and Bouquets', 'crochet-flowers-and-bouquets', 'crochet', 'Hand-stitched crochet blooms that never wilt or fade — tulips, roses, sunflowers, and mixed arrangements.', 1, true),
    ('Mini Bags and Phone Pouches', 'mini-bags-and-phone-pouches', 'crochet', 'Retro granny square slings, mobile carry pouches, and compact crossbody bags.', 2, true),
    ('Hair Accessories', 'hair-accessories', 'crochet', 'Floral scrunchies, pearl hair clips, hair bands, and bow barrettes.', 3, true),
    ('Crochet Jewellery', 'crochet-jewellery', 'crochet', 'Delicate handmade crochet earrings, choker necklaces, and beaded flower bracelets.', 4, true),
    ('Home Decor', 'home-decor', 'crochet', 'Cozy coasters, botanical potted stems, table runners, and wall hangings.', 5, true),
    ('Keychains and Charms', 'keychains-and-charms', 'crochet', 'Bag charms, mini botanical stems, and adorable handmade keepsakes.', 6, true),
    ('Mini Creations', 'mini-creations', 'crochet', 'Micro crochet treasures, tiny amigurumi companions, and delicate trinkets.', 7, true),
    ('Pipe Cleaner Crafts', 'pipe-cleaner-crafts', 'crochet', 'Artistic fuzzy pipe-cleaner floral displays, framed mini bouquets, and craft decor.', 8, true),
    ('Other Crochet Creations', 'other-crochet-creations', 'crochet', 'Seasonal, festive, and custom one-of-a-kind yarn pieces.', 9, true)
ON CONFLICT (slug) DO NOTHING;

-- Complete Art Studio Categories
INSERT INTO public.categories (name, slug, department, description, sort_order, is_active)
VALUES
    ('Pencil and Charcoal Portraits', 'pencil-and-charcoal-portraits', 'art', 'Realistic graphite and charcoal portraits capturing soulful human and pet expressions from photographs.', 1, true),
    ('Detailed Eye Sketches', 'detailed-eye-sketches', 'art', 'High-contrast monochrome studies of eye reflections, depth, and emotive gaze.', 2, true),
    ('Paintings and Illustrations', 'paintings-and-illustrations', 'art', 'Expressive acrylic paintings, botanical watercolours, and ink illustrations.', 3, true),
    ('Mandala Art', 'mandala-art', 'art', 'Intricate hand-inked meditative mandalas and sacred geometric patterns.', 4, true),
    ('Devotional and Traditional Art', 'devotional-and-traditional-art', 'art', 'Pichwai paintings, Krishna & Radha artwork, Ganesha sketches, and folk art styles.', 5, true),
    ('Festive and Decorative Art', 'festive-and-decorative-art', 'art', 'Hand-painted wooden plaques, festive keepsakes, and auspicious home decor.', 6, true),
    ('Customized Portraits', 'customized-portraits', 'art', 'Bespoke commissioned family, couple, memorial, and celebratory portraits.', 7, true),
    ('Other Art Forms', 'other-art-forms', 'art', 'Mixed media, commemorative cards, and experimental artistic expressions.', 8, true)
ON CONFLICT (slug) DO NOTHING;

-- 3. PRODUCTS & VARIANTS SEED

-- Product 1 (Crochet): Eternal Spring Tulip Bouquet
DO $$
DECLARE
    v_cat_id UUID;
    v_prod_id UUID;
BEGIN
    SELECT id INTO v_cat_id FROM public.categories WHERE slug = 'crochet-flowers-and-bouquets';

    INSERT INTO public.products (
        name,
        slug,
        description,
        price,
        original_price,
        category_id,
        department,
        creator_label,
        availability,
        stock_quantity,
        is_made_to_order,
        estimated_production_days,
        materials,
        dimensions,
        care_instructions,
        customization_available,
        is_featured,
        is_bestseller,
        is_published
    ) VALUES (
        'Eternal Spring Crochet Tulip Bouquet (Set of 5)',
        'eternal-spring-crochet-tulip-bouquet',
        'A delightful 5-stem handmade crochet bouquet featuring pastel tulips, hand-wrapped stems, and eucalyptus foliage. Crafted with four-ply soft combed cotton yarn and flexible florist wire.',
        1299.00,
        1499.00,
        v_cat_id,
        'crochet',
        'Daughter''s Craft',
        'made_to_order',
        10,
        true,
        4,
        'Milk cotton yarn, floral wire, Korean wrapping paper, satin ribbon',
        'Height: 35 cm, Bouquet Width: 20 cm',
        'Keep dry. Gently dust with a soft makeup brush or blow dry on cool setting. Do not machine wash.',
        true,
        true,
        true,
        true
    ) RETURNING id INTO v_prod_id;

    INSERT INTO public.product_images (product_id, image_url, alt_text, sort_order, is_primary)
    VALUES
        (v_prod_id, 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=80', 'Pastel crochet tulips in Kraft paper wrap', 1, true),
        (v_prod_id, 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80', 'Close-up texture of crochet tulip petals', 2, false);

    INSERT INTO public.product_variants (product_id, name, variant_value, price_adjustment, is_available)
    VALUES
        (v_prod_id, 'Color Palette', 'Pastel Pink & Cream', 0.00, true),
        (v_prod_id, 'Color Palette', 'Sunny Yellow & Lavender', 0.00, true),
        (v_prod_id, 'Color Palette', 'Custom Request (Mention in WhatsApp)', 0.00, true);
END $$;

-- Product 2 (Crochet): Vintage Daisy Phone Sling
DO $$
DECLARE
    v_cat_id UUID;
    v_prod_id UUID;
BEGIN
    SELECT id INTO v_cat_id FROM public.categories WHERE slug = 'mini-bags-and-phone-pouches';

    INSERT INTO public.products (
        name,
        slug,
        description,
        price,
        original_price,
        category_id,
        department,
        creator_label,
        availability,
        stock_quantity,
        is_made_to_order,
        estimated_production_days,
        materials,
        dimensions,
        care_instructions,
        customization_available,
        is_featured,
        is_bestseller,
        is_published
    ) VALUES (
        'Vintage Daisy Granny Square Phone Sling',
        'vintage-daisy-granny-square-phone-sling',
        'Retro-inspired crossbody phone sling crafted with nine hand-joined daisy granny squares. Features a secure wooden button closure and durable braided strap.',
        849.00,
        999.00,
        v_cat_id,
        'crochet',
        'Daughter''s Craft',
        'ready_to_ship',
        3,
        false,
        1,
        '100% Mercerized Cotton Yarn, Coconut shell button',
        '19 cm x 11 cm (Fits all smartphones up to 6.8 inches)',
        'Spot clean with mild detergent and cold water. Lay flat in shade to dry.',
        true,
        true,
        false,
        true
    ) RETURNING id INTO v_prod_id;

    INSERT INTO public.product_images (product_id, image_url, alt_text, sort_order, is_primary)
    VALUES
        (v_prod_id, 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80', 'Crochet daisy granny square phone bag', 1, true);

    INSERT INTO public.product_variants (product_id, name, variant_value, price_adjustment, is_available)
    VALUES
        (v_prod_id, 'Base Color', 'Warm Vanilla & Olive Sage', 0.00, true),
        (v_prod_id, 'Base Color', 'Terracotta & Ivory', 0.00, true);
END $$;

-- Product 3 (Art): Custom Charcoal Portrait (Commission Only)
DO $$
DECLARE
    v_cat_id UUID;
    v_prod_id UUID;
BEGIN
    SELECT id INTO v_cat_id FROM public.categories WHERE slug = 'pencil-and-charcoal-portraits';

    INSERT INTO public.products (
        name,
        slug,
        description,
        price,
        original_price,
        category_id,
        department,
        creator_label,
        availability,
        stock_quantity,
        is_made_to_order,
        estimated_production_days,
        materials,
        dimensions,
        care_instructions,
        customization_available,
        is_featured,
        is_bestseller,
        is_published
    ) VALUES (
        'Custom Hand-Drawn Charcoal Portrait (Single Face)',
        'custom-hand-drawn-charcoal-portrait',
        'Soulful, high-contrast monochrome portrait drawn entirely by hand from your personal photograph. Sealed with matte archival fixative to ensure lifelong preservation.',
        1850.00,
        2200.00,
        v_cat_id,
        'art',
        'Mother''s Fine Art',
        'commission_only',
        null,
        true,
        7,
        'General''s compressed & vine charcoal, blending stumps, 250gsm Fabriano archival paper',
        'A4 (8.3 x 11.7 in) or A3 (11.7 x 16.5 in)',
        'Do not touch face directly. Frame under non-reflective glass with UV protection away from direct sunlight.',
        true,
        true,
        true,
        true
    ) RETURNING id INTO v_prod_id;

    INSERT INTO public.product_images (product_id, image_url, alt_text, sort_order, is_primary)
    VALUES
        (v_prod_id, 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=800&q=80', 'Fine charcoal hand portrait sketch', 1, true);

    INSERT INTO public.product_variants (product_id, name, variant_value, price_adjustment, is_available)
    VALUES
        (v_prod_id, 'Paper Size', 'A4 (21 x 29.7 cm)', 0.00, true),
        (v_prod_id, 'Paper Size', 'A3 (29.7 x 42 cm)', 750.00, true),
        (v_prod_id, 'Framing Option', 'Unframed (Safely rolled in postal tube)', 0.00, true),
        (v_prod_id, 'Framing Option', 'Elegantly framed with mount', 600.00, true);
END $$;

-- Product 4 (Art): Sacred Pichwai Kamdhenu (One of a kind)
DO $$
DECLARE
    v_cat_id UUID;
    v_prod_id UUID;
BEGIN
    SELECT id INTO v_cat_id FROM public.categories WHERE slug = 'devotional-and-traditional-art';

    INSERT INTO public.products (
        name,
        slug,
        description,
        price,
        original_price,
        category_id,
        department,
        creator_label,
        availability,
        stock_quantity,
        is_made_to_order,
        estimated_production_days,
        materials,
        dimensions,
        care_instructions,
        customization_available,
        is_featured,
        is_bestseller,
        is_published
    ) VALUES (
        'Shrinathji Kamdhenu Cow Traditional Pichwai Painting',
        'shrinathji-kamdhenu-cow-traditional-pichwai-painting',
        'Traditional devotional Pichwai artwork adorned with gold leaf embellishments, sacred lotus ponds, and the blessed Kamdhenu cows. Hand-painted with meditative reverence.',
        3400.00,
        3800.00,
        v_cat_id,
        'art',
        'Mother''s Fine Art',
        'one_of_a_kind',
        1,
        false,
        2,
        'Fine acrylics, 24k imitation gold leaf foil, handmade cotton cloth canvas',
        '12 in x 16 in (Stretched canvas ready to hang)',
        'Dust gently with dry microfiber cloth. Avoid dampness and direct sunlight.',
        false,
        true,
        false,
        true
    ) RETURNING id INTO v_prod_id;

    INSERT INTO public.product_images (product_id, image_url, alt_text, sort_order, is_primary)
    VALUES
        (v_prod_id, 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=800&q=80', 'Traditional Indian Pichwai and devotional art', 1, true);
END $$;
