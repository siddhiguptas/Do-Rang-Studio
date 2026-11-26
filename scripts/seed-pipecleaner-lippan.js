const { createClient } = require('@supabase/supabase-js');

const url = 'https://nthoocbqejetwkuboloj.supabase.co';
const key = 'sb_secret_Z8nlJLKKbD1xKPWwIX4ivQ_31uXZVNr';
const supabase = createClient(url, key);

async function seed() {
  console.log('Seeding Lippan Art and Pipe Cleaner products...');

  // 1. Get or create Lippan category
  let { data: lippanCat } = await supabase.from('categories').select('id').eq('slug', 'lippan-art').single();
  if (!lippanCat) {
    const res = await supabase.from('categories').insert({
      name: 'Lippan Art and Mirror Work',
      slug: 'lippan-art',
      department: 'art',
      description: 'Traditional Kutch mud relief artwork with detailed mirror work and sacred geometric patterns.',
      sort_order: 5,
      is_active: true
    }).select('id').single();
    lippanCat = res.data;
  }

  // 2. Get or create Pipe cleaner category
  let { data: pipeCat } = await supabase.from('categories').select('id').eq('slug', 'pipe-cleaner-crafts').single();
  if (!pipeCat) {
    const res = await supabase.from('categories').insert({
      name: 'Pipe Cleaner Crafts and Bouquets',
      slug: 'pipe-cleaner-crafts',
      department: 'crochet',
      description: 'Velvety fuzzy chenille pipe cleaner flowers, tulips, sunflowers, and cute craft decor.',
      sort_order: 8,
      is_active: true
    }).select('id').single();
    pipeCat = res.data;
  }

  console.log('Categories:', { lippanCatId: lippanCat?.id, pipeCatId: pipeCat?.id });

  // 3. Upsert Lippan Art Product
  if (lippanCat) {
    const { data: lippanProd, error: lippanErr } = await supabase.from('products').upsert({
      name: 'Peacock Radiance Traditional Lippan Art Mirror Mural',
      slug: 'peacock-radiance-traditional-lippan-art-mirror-mural',
      department: 'art',
      category_id: lippanCat.id,
      description: 'Authentic Kutch mud-relief wall art adorned with diamond and circular glass mirrors. Hand-crafted on sturdy wooden board with traditional Indian motifs that reflect ambient candlelight.',
      price: 1850,
      original_price: 2200,
      availability: 'made_to_order',
      is_made_to_order: true,
      estimated_production_days: 7,
      creator_label: "Beti's Art Studio",
      materials: 'Waterproof MDF board, clay relief dough, glass mirrors, white acrylic seal',
      dimensions: '12 x 12 inches',
      is_featured: true,
      is_published: true
    }, { onConflict: 'slug' }).select('id').single();

    if (lippanProd) {
      await supabase.from('product_images').insert({
        product_id: lippanProd.id,
        image_url: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?auto=format&fit=crop&w=800&q=80',
        alt_text: 'Peacock Radiance Traditional Lippan Art Mirror Mural',
        is_primary: true,
        sort_order: 1
      });
    }
    console.log('Lippan product created/updated:', lippanProd?.id, lippanErr);
  }

  // 4. Upsert Pipe Cleaner Bouquet Product
  if (pipeCat) {
    const { data: pipeProd, error: pipeErr } = await supabase.from('products').upsert({
      name: 'Fuzzy Pastel Tulip and Daisy Pipe Cleaner Bouquet',
      slug: 'fuzzy-pastel-tulip-and-daisy-pipe-cleaner-bouquet',
      department: 'crochet',
      category_id: pipeCat.id,
      description: 'Handcrafted velvety soft pipe cleaner everlasting floral bouquet. Includes 3 pastel pink tulips, 2 yellow daisies, and leafy greenery wrapped in Korean Kraft paper and tied with twine.',
      price: 799,
      original_price: 950,
      availability: 'made_to_order',
      is_made_to_order: true,
      estimated_production_days: 4,
      creator_label: 'Mummy and Beti Studio',
      materials: 'Premium fuzzy chenille stems, floral wire, Korean wrapping sheet, satin ribbon',
      dimensions: 'Height 32 cm, Width 22 cm',
      is_featured: true,
      is_published: true
    }, { onConflict: 'slug' }).select('id').single();

    if (pipeProd) {
      await supabase.from('product_images').insert({
        product_id: pipeProd.id,
        image_url: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=80',
        alt_text: 'Fuzzy Pastel Tulip and Daisy Pipe Cleaner Bouquet',
        is_primary: true,
        sort_order: 1
      });
    }
    console.log('Pipe cleaner product created/updated:', pipeProd?.id, pipeErr);
  }

  console.log('Seeding finished successfully!');
}

seed();
