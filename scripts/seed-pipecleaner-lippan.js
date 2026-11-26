const { createClient } = require('@supabase/supabase-js');

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error("Please provide NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables.");
  process.exit(1);
}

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
      name: 'Pipe Cleaner Crafts & Florals',
      slug: 'pipe-cleaner-crafts',
      department: 'pipecleaner',
      description: 'Velvety soft fuzzy wire florals, tulips, miniature potted blooms, and bendable keepsakes.',
      sort_order: 4,
      is_active: true
    }).select('id').single();
    pipeCat = res.data;
  }

  console.log('Categories ready:', { lippan: lippanCat?.id, pipeCleaner: pipeCat?.id });
}

seed().catch(console.error);
