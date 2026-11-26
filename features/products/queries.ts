import { createClient } from "@/lib/supabase/server";
import { ProductWithRelations, Category, DepartmentType, ProductAvailability } from "@/types";

export interface ProductQueryFilters {
  department?: DepartmentType;
  categorySlug?: string;
  availability?: ProductAvailability;
  searchQuery?: string;
  minPrice?: number;
  maxPrice?: number;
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
    slug: "diyas-festive-decor",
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
    slug: "flower-pots-planters",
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
    slug: "wearable-accessories",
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
 * Fetches all active categories, optionally filtered by department
 */
export async function getCategories(department?: DepartmentType): Promise<Category[]> {
  const supabase = await createClient();

  let query = supabase
    .from("categories")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (department) {
    if (department === "pipecleaner") {
      // Try to query pipecleaner department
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
    }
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
  // If requesting all categories and no pipecleaner in DB yet, append defaults
  if (!department && !result.some((c) => c.department === "pipecleaner")) {
    return [...result, ...DEFAULT_PIPE_CLEANER_CATEGORIES];
  }

  return result;
}

/**
 * Fetches published products with comprehensive filtering, sorting, and pagination
 */
export async function getFilteredProducts(
  filters: ProductQueryFilters = {}
): Promise<PaginatedProductsResult> {
  const supabase = await createClient();

  const {
    department,
    categorySlug,
    availability,
    searchQuery,
    minPrice,
    maxPrice,
    sortBy = "newest",
    page = 1,
    pageSize = 12,
  } = filters;

  // If a categorySlug is provided, lookup its ID first
  let categoryId: string | undefined = undefined;
  if (categorySlug) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", categorySlug)
      .single();
    if (cat) {
      categoryId = cat.id;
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
      } else if (department === "crochet") {
      query = query.eq("department", "crochet").neq("slug", "pipe-cleaner-crafts");
    } else {
      query = query.eq("department", department);
    }
    }
  }

  if (categoryId) {
    query = query.eq("category_id", categoryId);
  }

  if (availability) {
    query = query.eq("availability", availability);
  }

  if (minPrice !== undefined && minPrice > 0) {
    query = query.gte("price", minPrice);
  }

  if (maxPrice !== undefined && maxPrice > 0) {
    query = query.lte("price", maxPrice);
  }

  if (searchQuery && searchQuery.trim().length > 0) {
    const sanitized = searchQuery.trim();
    query = query.or(
      `name.ilike.%${sanitized}%,description.ilike.%${sanitized}%,materials.ilike.%${sanitized}%`
    );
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
 * Fetches featured published products
 */
export async function getPublishedProducts(options: {
  department?: DepartmentType;
  categorySlug?: string;
  isFeatured?: boolean;
  limit?: number;
} = {}): Promise<ProductWithRelations[]> {
  const result = await getFilteredProducts({
    department: options.department,
    categorySlug: options.categorySlug,
    pageSize: options.limit || 8,
  });

  return result.products;
}

/**
 * Fetches a single published product by its unique slug
 */
export async function getProductBySlug(slug: string): Promise<ProductWithRelations | null> {
  const supabase = await createClient();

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
}

/**
 * Fetches related creations in the same department or category
 */
export async function getRelatedProducts(
  currentProductId: string,
  department: DepartmentType,
  categoryId?: string | null,
  limit: number = 4
): Promise<ProductWithRelations[]> {
  const supabase = await createClient();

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
}
