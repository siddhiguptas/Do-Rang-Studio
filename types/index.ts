import { Database, DepartmentType, ProductAvailability, JournalPostType, CommissionStatus, OrderIntentStatus, UserRole } from "./database";

export * from "./database";

// Domain row aliases
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type Product = Database["public"]["Tables"]["products"]["Row"];
export type ProductImage = Database["public"]["Tables"]["product_images"]["Row"];
export type ProductVariant = Database["public"]["Tables"]["product_variants"]["Row"];
export type JournalPost = Database["public"]["Tables"]["journal_posts"]["Row"];
export type JournalImage = Database["public"]["Tables"]["journal_images"]["Row"];
export type CommissionRequest = Database["public"]["Tables"]["commission_requests"]["Row"];
export type CommissionImage = Database["public"]["Tables"]["commission_images"]["Row"];
export type OrderIntent = Database["public"]["Tables"]["order_intents"]["Row"];
export type OrderIntentItem = Database["public"]["Tables"]["order_intent_items"]["Row"];
export type Enquiry = Database["public"]["Tables"]["enquiries"]["Row"];
export type SiteSettings = Database["public"]["Tables"]["site_settings"]["Row"];
export type FAQItem = Database["public"]["Tables"]["faq_items"]["Row"];
export type Collection = Database["public"]["Tables"]["collections"]["Row"];

// Enriched Domain Types for Front-End & Queries
export interface ProductWithRelations extends Product {
  category?: Category | null;
  images?: ProductImage[];
  variants?: ProductVariant[];
}

export interface JournalPostWithRelations extends JournalPost {
  images?: JournalImage[];
  product?: Product | null;
}

export interface CommissionWithImages extends CommissionRequest {
  images?: CommissionImage[];
}

export interface OrderIntentWithItems extends OrderIntent {
  items: OrderIntentItem[];
}

export interface CollectionWithProducts extends Collection {
  products: ProductWithRelations[];
}

// Shopping Cart Domain
export interface CartVariantSelection {
  name: string;
  value: string;
  priceAdjustment: number;
}

export interface CartItem {
  id: string; // Unique composite key e.g. `${productId}__${variantKey}`
  productId: string;
  title: string;
  slug: string;
  price: number;
  imageUrl: string;
  department: DepartmentType;
  quantity: number;
  isMadeToOrder: boolean;
  selectedVariants?: CartVariantSelection[];
  customizationNote?: string;
}

// User / Auth Profile
export interface AdminProfile {
  id: string;
  fullName: string;
  role: UserRole;
  email?: string;
}
