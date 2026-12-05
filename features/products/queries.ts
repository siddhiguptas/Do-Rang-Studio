import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { ProductWithRelations, Category, DepartmentType, ProductAvailability } from "@/types";

export interface ProductQueryFilters {
  department?: DepartmentType;
  categorySlug?: string;
  availability?: ProductAvailability;
  searchQuery?: string;
  minPrice?: number;
  maxPrice?: number;
  isFeatured?: boolean;
  sortBy?: "newest" | "price_asc" | "price_desc";
  page?: number;
  pageSize?: number;
}

export interface PaginatedProductsResult {
  products: ProductWithRelations[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export const DEFAULT_PIPE_CLEANER_CATEGORIES: Category[] = [
  {
    id: "pc-cat-1",
    name: "Flower Bouquets",
    slug: "pipe-cleaner-flower-bouquets",
    department: "pipecleaner",
    description: "Velvety fuzzy chenille bouquets, everlasting tulips, sunflowers, and customized floral bunches.",
    parent_id: null,
    cover_image: null,
    sort_order: 1,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "pc-cat-2",
    name: "Keychains & Charms",
    slug: "pipe-cleaner-keychains-charms",
    department: "pipecleaner",
    description: "Adorable fuzzy bag charms, bendable miniature characters, and cheerful pocket keepsakes.",
    parent_id: null,
    cover_image: null,
    sort_order: 2,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "pc-cat-3",
    name: "Diyas & Festive Décor",
    slug: "pipe-cleaner-diyas-festive-decor",
    department: "pipecleaner",
    description: "Handcrafted chenille diyas, Diwali floral rangolis, pooja thali decor, and holiday ornaments.",
    parent_id: null,
    cover_image: null,
    sort_order: 3,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "pc-cat-4",
    name: "Flower Pots & Planters",
    slug: "pipe-cleaner-flower-pots-planters",
    department: "pipecleaner",
    description: "Mini potted desk flowers, tabletop potted daisies, and velvety botanical desk companions.",
    parent_id: null,
    cover_image: null,
    sort_order: 4,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "pc-cat-5",
    name: "Home Décor",
    slug: "pipe-cleaner-home-decor",
    department: "pipecleaner",
    description: "Chenille wall displays, floral framed art, aesthetic tabletop centerpieces, and festival decor.",
    parent_id: null,
    cover_image: null,
    sort_order: 5,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
  {
    id: "pc-cat-6",
    name: "Wearable Accessories",
    slug: "pipe-cleaner-wearable-accessories",
    department: "pipecleaner",
    description: "Whimsical fuzzy hair clips, floral headbands, craft brooches, and wearable petal rings.",
    parent_id: null,
    cover_image: null,
    sort_order: 6,
    is_active: true,
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z",
  },
];

/**
 * Fetches all active categories, optionally filtered by department (cached via Data Cache)
 */
export async function getCategories(department?: DepartmentType): Promise<Category[]> {
  return unstable_cache(
    async () => {
      const supabase = createPublicClient();

      let query = supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (department) {
        if (department === "pipecleaner") {
          try {
            const { data, error } = await supabase
              .from("categories")
              .select("*")
              .eq("is_active", true)
              .eq("department", "pipecleaner")
              .order("sort_order", { ascending: true });

            if (!error && data && data.length > 0) {
              return data;
            }
          } catch {
            // Fallback below
          }
          return DEFAULT_PIPE_CLEANER_CATEGORIES;
        } else if (department === "crochet") {
          query = query.eq("department", "crochet").neq("slug", "pipe-cleaner-crafts");
        } else {
          query = query.eq("department", department);
        }
      }

      const { data, error } = await query;
      if (error) {
        console.error("Error fetching categories:", error);
        return [];
      }

      const result = data || [];
      if (!department && !result.some((c) => c.department === "pipecleaner")) {
        return [...result, ...DEFAULT_PIPE_CLEANER_CATEGORIES];
      }

      return result;
    },
    ["categories", department || "all"],
    { revalidate: 300, tags: ["categories", "catalog"] }
  )();
}

/**
 * Fetches published products with comprehensive filtering, sorting, and pagination
 */
export async function getFilteredProducts(
  filters: ProductQueryFilters = {}
): Promise<PaginatedProductsResult> {
  const supabase = createPublicClient();

  const {
    department,
    categorySlug,
    availability,
    searchQuery,
    minPrice,
    maxPrice,
    isFeatured,
    sortBy = "newest",
    page = 1,
    pageSize = 12,
  } = filters;

  // 1. Cross-department category mapping
  // When browsing all works, selecting common categories (like keychains, bouquets, decor)
  // automatically matches products across BOTH crochet and pipe cleaner!
  let categoryIds: string[] = [];
  if (categorySlug) {
    const isAllDept = !department;
    const COMMON_CATEGORY_ALIASES: Record<string, string[]> = {
      // Keychains & Charms
      keychains: ["keychains-and-charms", "pipe-cleaner-keychains-charms"],
      "keychains-and-charms": isAllDept
        ? ["keychains-and-charms", "pipe-cleaner-keychains-charms"]
        : ["keychains-and-charms"],
      "pipe-cleaner-keychains-charms": isAllDept
        ? ["keychains-and-charms", "pipe-cleaner-keychains-charms"]
        : ["pipe-cleaner-keychains-charms"],

      // Home Decor
      "home-decor": isAllDept
        ? ["home-decor", "pipe-cleaner-home-decor"]
        : ["home-decor"],
      "pipe-cleaner-home-decor": isAllDept
        ? ["home-decor", "pipe-cleaner-home-decor"]
        : ["pipe-cleaner-home-decor"],

      // Flowers & Bouquets
      bouquets: ["crochet-flowers-and-bouquets", "pipe-cleaner-flower-bouquets"],
      flowers: ["crochet-flowers-and-bouquets", "pipe-cleaner-flower-bouquets"],
      "crochet-flowers-and-bouquets": isAllDept
        ? ["crochet-flowers-and-bouquets", "pipe-cleaner-flower-bouquets"]
        : ["crochet-flowers-and-bouquets"],
      "pipe-cleaner-flower-bouquets": isAllDept
        ? ["crochet-flowers-and-bouquets", "pipe-cleaner-flower-bouquets"]
        : ["pipe-cleaner-flower-bouquets"],

      // Flower Pots & Planters
      "flower-pots-planters": ["pipe-cleaner-flower-pots-planters"],
      "pipe-cleaner-flower-pots-planters": ["pipe-cleaner-flower-pots-planters"],

      // Festive & Traditional Decor
      "festive-decor": [
        "pipe-cleaner-diyas-festive-decor",
        "festive-and-decorative-art",
        "devotional-and-traditional-art",
      ],
      "diyas-festive-decor": isAllDept
        ? ["pipe-cleaner-diyas-festive-decor", "festive-and-decorative-art"]
        : ["pipe-cleaner-diyas-festive-decor"],
      "pipe-cleaner-diyas-festive-decor": isAllDept
        ? ["pipe-cleaner-diyas-festive-decor", "festive-and-decorative-art"]
        : ["pipe-cleaner-diyas-festive-decor"],
      "festive-and-decorative-art": isAllDept
        ? ["pipe-cleaner-diyas-festive-decor", "festive-and-decorative-art"]
        : ["festive-and-decorative-art"],

      // Wearables / Hair Accessories & Sub-sections
      "hair-accessories": [
        "hair-accessories",
        "scrunchies",
        "headbands",
        "hair-clips",
        "hair-bows",
        "bun-covers",
        "bandanas",
        "floral-gajras",
      ],
      scrunchies: ["scrunchies"],
      headbands: ["headbands"],
      hairbands: ["headbands"],
      clips: ["hair-clips"],
      cliffs: ["hair-clips"],
      "hair-clips": ["hair-clips"],
      "hair-bows": ["hair-bows"],
      bows: ["hair-bows"],
      "bun-covers": ["bun-covers"],
      "juda-covers": ["bun-covers"],
      bandanas: ["bandanas"],
      "floral-gajras": ["floral-gajras"],
      gajras: ["floral-gajras"],

      wearables: [
        "hair-accessories",
        "scrunchies",
        "headbands",
        "hair-clips",
        "hair-bows",
        "bun-covers",
        "bandanas",
        "floral-gajras",
        "crochet-jewellery",
        "pipe-cleaner-wearable-accessories",
      ],
      "wearable-accessories": isAllDept
        ? [
            "hair-accessories",
            "scrunchies",
            "headbands",
            "hair-clips",
            "hair-bows",
            "bun-covers",
            "bandanas",
            "floral-gajras",
            "crochet-jewellery",
            "pipe-cleaner-wearable-accessories",
          ]
        : ["pipe-cleaner-wearable-accessories"],
      "pipe-cleaner-wearable-accessories": isAllDept
        ? [
            "hair-accessories",
            "scrunchies",
            "headbands",
            "hair-clips",
            "hair-bows",
            "bun-covers",
            "bandanas",
            "floral-gajras",
            "crochet-jewellery",
            "pipe-cleaner-wearable-accessories",
          ]
        : ["pipe-cleaner-wearable-accessories"],
    };

    const slugsToLookup = COMMON_CATEGORY_ALIASES[categorySlug] || [categorySlug];
    const allCategories = await getCategories();
    const matchedBySlug = allCategories.filter((c) => slugsToLookup.includes(c.slug));

    if (matchedBySlug.length > 0) {
      categoryIds = matchedBySlug.map((c) => c.id);
    } else {
      const normalizedTitle = categorySlug.replace(/-/g, " ").trim().toLowerCase();
      const matchedByName = allCategories.filter((c) =>
        c.name.toLowerCase().includes(normalizedTitle)
      );

      if (matchedByName.length > 0) {
        categoryIds = matchedByName.map((c) => c.id);
      } else {
        // Explicit category requested was not found: ensure 0 products returned rather than unconstrained
        categoryIds = ["00000000-0000-0000-0000-000000000000"];
      }
    }
  }

  // Base query with count
  let query = supabase
    .from("products")
    .select(
      `
      *,
      category:categories(*),
      images:product_images(*),
      variants:product_variants(*)
    `,
      { count: "exact" }
    )
    .eq("is_published", true);

  if (department) {
    if (department === "pipecleaner") {
      query = query.or("department.eq.pipecleaner,name.ilike.%pipe cleaner%,description.ilike.%pipe cleaner%");
    } else if (department === "crochet") {
      query = query.eq("department", "crochet").not("name", "ilike", "%pipe cleaner%");
    } else {
      query = query.eq("department", department);
    }
  }

  // Apply mapped category filter
  if (categoryIds.length === 1) {
    query = query.eq("category_id", categoryIds[0]);
  } else if (categoryIds.length > 1) {
    query = query.in("category_id", categoryIds);
  }

  if (availability) {
    query = query.eq("availability", availability);
  }

  if (isFeatured !== undefined) {
    query = query.eq("is_featured", isFeatured);
  }

  if (minPrice !== undefined && minPrice > 0) {
    query = query.gte("price", minPrice);
  }

  if (maxPrice !== undefined && maxPrice > 0) {
    query = query.lte("price", maxPrice);
  }

  // Enhanced intelligent multi-field search:
  // Matches product names, descriptions, materials, department names, AND related category names/slugs
  if (searchQuery && searchQuery.trim().length > 0) {
    const raw = searchQuery.trim();
    const lower = raw.toLowerCase();

    // 1. Check if the search term matches any category name, slug or description
    const { data: catMatches } = await supabase
      .from("categories")
      .select("id, slug")
      .or(`name.ilike.%${raw}%,slug.ilike.%${raw}%,description.ilike.%${raw}%`);

    const matchedCatIds: string[] = catMatches ? catMatches.map((c) => c.id) : [];

    // 2. Base text match conditions
    const orConditions: string[] = [
      `name.ilike.%${raw}%`,
      `description.ilike.%${raw}%`,
      `materials.ilike.%${raw}%`,
      `creator_label.ilike.%${raw}%`,
    ];

    // 3. Synonym / concept expansion:
    // Keychains / charms
    if (lower.includes("keychain") || lower.includes("charm")) {
      const { data: kc } = await supabase
        .from("categories")
        .select("id")
        .in("slug", ["keychains-and-charms", "pipe-cleaner-keychains-charms"]);
      if (kc) kc.forEach((k) => matchedCatIds.push(k.id));
    }

    // Flowers / bouquets / tulips / flora
    if (
      lower.includes("flower") ||
      lower.includes("bouquet") ||
      lower.includes("tulip") ||
      lower.includes("rose") ||
      lower.includes("flora")
    ) {
      const { data: fl } = await supabase
        .from("categories")
        .select("id")
        .in("slug", [
          "crochet-flowers-and-bouquets",
          "pipe-cleaner-flower-bouquets",
          "flower-pots-planters",
          "pipe-cleaner-flower-pots-planters",
        ]);
      if (fl) fl.forEach((f) => matchedCatIds.push(f.id));
    }

    // Planters / flower pots
    if (lower.includes("pot") || lower.includes("planter") || lower.includes("desk")) {
      const { data: pots } = await supabase
        .from("categories")
        .select("id")
        .in("slug", ["pipe-cleaner-flower-pots-planters", "flower-pots-planters"]);
      if (pots) pots.forEach((p) => matchedCatIds.push(p.id));
    }

    // Diyas / Festive / Rangoli / Sacred
    if (
      lower.includes("diya") ||
      lower.includes("festive") ||
      lower.includes("rangoli") ||
      lower.includes("diwali") ||
      lower.includes("pooja")
    ) {
      const { data: fest } = await supabase
        .from("categories")
        .select("id")
        .in("slug", [
          "pipe-cleaner-diyas-festive-decor",
          "festive-and-decorative-art",
          "devotional-and-traditional-art",
        ]);
      if (fest) fest.forEach((f) => matchedCatIds.push(f.id));
    }

    // Bags & pouches
    if (lower.includes("bag") || lower.includes("pouch") || lower.includes("sling")) {
      const { data: bg } = await supabase
        .from("categories")
        .select("id")
        .in("slug", ["mini-bags-and-phone-pouches"]);
      if (bg) bg.forEach((b) => matchedCatIds.push(b.id));
    }

    // Pipe cleaner crafts
    if (lower.includes("pipe") || lower.includes("cleaner") || lower.includes("chenille")) {
      orConditions.push("department.eq.pipecleaner");
      orConditions.push("name.ilike.%pipe cleaner%");
    }

    // Crochet creations
    if (lower.includes("crochet") || lower.includes("yarn") || lower.includes("knit") || lower.includes("wool")) {
      orConditions.push("department.eq.crochet");
    }

    // Art studio / portraits / lippan / sketches / mandalas
    if (
      lower.includes("art") ||
      lower.includes("sketch") ||
      lower.includes("portrait") ||
      lower.includes("lippan") ||
      lower.includes("mandala") ||
      lower.includes("charcoal") ||
      lower.includes("pencil")
    ) {
      orConditions.push("department.eq.art");
    }

    // Append matched category IDs
    const uniqueCatIds = Array.from(new Set(matchedCatIds));
    for (const cid of uniqueCatIds) {
      orConditions.push(`category_id.eq.${cid}`);
    }

    query = query.or(orConditions.join(","));
  }

  // Sorting
  switch (sortBy) {
    case "price_asc":
      query = query.order("price", { ascending: true });
      break;
    case "price_desc":
      query = query.order("price", { ascending: false });
      break;
    case "newest":
    default:
      query = query.order("created_at", { ascending: false });
      break;
  }

  // Pagination calculation
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;
  query = query.range(from, to);

  const { data, count, error } = await query;

  if (error) {
    console.error("Error fetching filtered products:", error);
    return {
      products: [],
      totalCount: 0,
      page,
      pageSize,
      totalPages: 0,
    };
  }

  const totalCount = count || 0;
  const totalPages = Math.ceil(totalCount / pageSize);

  return {
    products: (data as unknown as ProductWithRelations[]) || [],
    totalCount,
    page,
    pageSize,
    totalPages,
  };
}

/**
 * Fetches featured or recent published products (cached ISR)
 */
export async function getPublishedProducts(options: {
  department?: DepartmentType;
  categorySlug?: string;
  isFeatured?: boolean;
  limit?: number;
} = {}): Promise<ProductWithRelations[]> {
  return unstable_cache(
    async () => {
      const result = await getFilteredProducts({
        department: options.department,
        categorySlug: options.categorySlug,
        isFeatured: options.isFeatured,
        pageSize: options.limit || 8,
      });

      return result.products;
    },
    [
      "published-products",
      options.department || "all",
      options.categorySlug || "all",
      String(options.isFeatured ?? "any"),
      String(options.limit || 8),
    ],
    { revalidate: 60, tags: ["products", "catalog"] }
  )();
}

/**
 * Fetches a single published product by its unique slug (cached ISR)
 */
export async function getProductBySlug(slug: string): Promise<ProductWithRelations | null> {
  return unstable_cache(
    async () => {
      const supabase = createPublicClient();

      const { data, error } = await supabase
        .from("products")
        .select(`
          *,
          category:categories(*),
          images:product_images(*),
          variants:product_variants(*)
        `)
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (error || !data) {
        return null;
      }

      return data as unknown as ProductWithRelations;
    },
    ["product-by-slug", slug],
    { revalidate: 60, tags: ["products", "catalog"] }
  )();
}

/**
 * Fetches related creations in the same department or category (cached ISR)
 */
export async function getRelatedProducts(
  currentProductId: string,
  department: DepartmentType,
  categoryId?: string | null,
  limit: number = 4
): Promise<ProductWithRelations[]> {
  return unstable_cache(
    async () => {
      const supabase = createPublicClient();

      let query = supabase
        .from("products")
        .select(`
          *,
          category:categories(*),
          images:product_images(*),
          variants:product_variants(*)
        `)
        .eq("is_published", true)
        .eq("department", department)
        .neq("id", currentProductId)
        .limit(limit);

      if (categoryId) {
        query = query.eq("category_id", categoryId);
      }

      const { data, error } = await query;
      if (error || !data) {
        return [];
      }

      return data as unknown as ProductWithRelations[];
    },
    ["related-products", currentProductId, department, categoryId || "any", String(limit)],
    { revalidate: 60, tags: ["products", "catalog"] }
  )();
}
