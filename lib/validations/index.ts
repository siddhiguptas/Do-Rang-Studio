import { z } from "zod";

// ==============================================================================
// AUTHENTICATION SCHEMAS
// ==============================================================================
export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
export type LoginFormValues = z.infer<typeof loginSchema>;

export const passwordResetRequestSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});
export type PasswordResetRequestValues = z.infer<typeof passwordResetRequestSchema>;

export const updatePasswordSchema = z.object({
  password: z.string().min(8, "New password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Confirm password must match"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});
export type UpdatePasswordValues = z.infer<typeof updatePasswordSchema>;

// ==============================================================================
// CATEGORY SCHEMAS
// ==============================================================================
export const departmentEnum = z.enum(["crochet", "pipecleaner", "art", "other"]);

export const categorySchema = z.object({
  name: z.string().min(2, "Category name must be at least 2 characters").max(60),
  slug: z.string().min(2).max(70).regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  department: departmentEnum,
  description: z.string().max(300).optional().nullable(),
  parent_id: z.string().uuid().optional().nullable(),
  cover_image: z.string().url("Must be a valid URL").optional().nullable(),
  sort_order: z.coerce.number().int().default(0),
  is_active: z.boolean().default(true),
});
export type CategoryFormValues = z.infer<typeof categorySchema>;

// ==============================================================================
// PRODUCT & VARIANT SCHEMAS
// ==============================================================================
export const productAvailabilitySchema = z.enum([
  "ready_to_ship",
  "made_to_order",
  "one_of_a_kind",
  "commission_only",
  "sold_out",
]);

export const productVariantSchema = z.object({
  name: z.string().min(1, "Variant name required (e.g. Color)"),
  variant_value: z.string().min(1, "Option value required (e.g. Pastel Pink)"),
  price_adjustment: z.coerce.number().default(0),
  stock_quantity: z.coerce.number().int().min(0).optional().nullable(),
  is_available: z.boolean().default(true),
});
export type ProductVariantFormValues = z.infer<typeof productVariantSchema>;

export const productSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(120),
  slug: z.string().min(2).max(140).regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.coerce.number().min(0, "Price must be a positive number"),
  original_price: z.coerce.number().min(0).optional().nullable(),
  category_id: z.string().uuid("Please select a category").optional().nullable(),
  department: departmentEnum,
  creator_label: z.string().max(60).optional().nullable(),
  availability: productAvailabilitySchema.default("made_to_order"),
  stock_quantity: z.coerce.number().int().min(0).optional().nullable(),
  is_made_to_order: z.boolean().default(true),
  estimated_production_days: z.coerce.number().int().min(1).default(5),
  materials: z.string().max(250).optional().nullable(),
  dimensions: z.string().max(100).optional().nullable(),
  care_instructions: z.string().max(500).optional().nullable(),
  customization_available: z.boolean().default(true),
  is_featured: z.boolean().default(false),
  is_bestseller: z.boolean().default(false),
  is_published: z.boolean().default(true),
  images: z.array(z.string().url()).default([]),
  variants: z.array(productVariantSchema).default([]),
});
export type ProductFormValues = z.infer<typeof productSchema>;

// ==============================================================================
// CREATIVE JOURNAL SCHEMAS
// ==============================================================================
export const journalPostTypeSchema = z.enum([
  "sketch",
  "work_in_progress",
  "finished_creation",
  "studio_moments",
  "behind_the_scenes",
  "creative_experiments",
]);

export const journalPostSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(120),
  slug: z.string().min(2).max(140).regex(/^[a-z0-9-]+$/),
  content: z.string().min(10, "Content must be at least 10 characters"),
  post_type: journalPostTypeSchema.default("work_in_progress"),
  product_id: z.string().uuid().optional().nullable(),
  is_published: z.boolean().default(true),
  images: z.array(z.object({
    image_url: z.string().url(),
    caption: z.string().max(200).optional().nullable(),
  })).default([]),
});
export type JournalPostFormValues = z.infer<typeof journalPostSchema>;

// ==============================================================================
// CUSTOM COMMISSION SCHEMAS
// ==============================================================================
export const commissionFormSchema = z.object({
  customer_name: z.string().min(2, "Please enter your name"),
  customer_phone: z.string().min(10, "Please enter a valid phone number (at least 10 digits)"),
  customer_email: z.string().email("Invalid email").optional().or(z.literal("")),
  department: departmentEnum,
  creation_type: z.string().max(120).optional().nullable(),
  description: z.string().min(10, "Please describe your vision in at least 10 characters"),
  preferred_colors: z.string().max(200).optional().nullable(),
  budget: z.string().max(100).optional().nullable(),
  deadline: z.string().optional().nullable(),
  additional_notes: z.string().max(500).optional().nullable(),
  reference_image_urls: z.array(z.string()).default([]),
});
export type CommissionFormValues = z.infer<typeof commissionFormSchema>;

// ==============================================================================
// WHATSAPP ORDER INTENT SCHEMAS
// ==============================================================================
export const orderIntentItemSchema = z.object({
  product_id: z.string().uuid(),
  product_name_snapshot: z.string(),
  product_slug_snapshot: z.string(),
  unit_price_snapshot: z.number().min(0),
  selected_variants: z.array(z.object({
    name: z.string(),
    value: z.string(),
    priceAdjustment: z.number(),
  })).default([]),
  quantity: z.number().int().min(1),
  item_subtotal: z.number().min(0),
});

export const orderIntentSchema = z.object({
  customer_name: z.string().min(2, "Please enter your name"),
  customer_phone: z.string().min(10, "Please enter your 10-digit WhatsApp phone number"),
  customer_email: z.string().email("Invalid email").optional().or(z.literal("")),
  customer_city: z.string().min(2, "Please enter your delivery city"),
  customer_pincode: z.string().optional().nullable(),
  customer_notes: z.string().max(500).optional().nullable(),
  items: z.array(orderIntentItemSchema).min(1, "Cart cannot be empty"),
});
export type OrderIntentFormValues = z.infer<typeof orderIntentSchema>;

// ==============================================================================
// GENERAL ENQUIRY SCHEMAS
// ==============================================================================
export const enquirySchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(10, "Please enter your contact phone number"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  subject: z.string().max(100).optional().nullable(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
export type EnquiryFormValues = z.infer<typeof enquirySchema>;

// ==============================================================================
// SITE SETTINGS SCHEMAS
// ==============================================================================
export const siteSettingsSchema = z.object({
  brand_name: z.string().min(2).max(60),
  tagline: z.string().max(140),
  whatsapp_number: z.string().min(10).max(15),
  email_address: z.string().email().optional().nullable(),
  instagram_url: z.string().url().optional().nullable().or(z.literal("")),
  youtube_url: z.string().url().optional().nullable().or(z.literal("")),
  pinterest_url: z.string().url().optional().nullable().or(z.literal("")),
  announcement_text: z.string().max(250),
  is_announcement_active: z.boolean(),
  hero_title: z.string().max(100),
  hero_subtitle: z.string().max(250),
  hero_image_url: z.string().url().optional().nullable().or(z.literal("")),
  footer_text: z.string().max(300),
  commission_notice: z.string().max(200).optional().nullable(),
  is_accepting_commissions: z.boolean(),
});
export type SiteSettingsFormValues = z.infer<typeof siteSettingsSchema>;
