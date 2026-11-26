export type Relationship = {
  foreignKeyName: string;
  columns: string[];
  isOneToOne?: boolean;
  referencedRelation: string;
  referencedColumns: string[];
};
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type DepartmentType = "crochet" | "pipecleaner" | "art" | "other";

export type ProductAvailability =
  | "ready_to_ship"
  | "made_to_order"
  | "one_of_a_kind"
  | "commission_only"
  | "sold_out";

export type JournalPostType =
  | "sketch"
  | "work_in_progress"
  | "finished_creation"
  | "studio_moments"
  | "behind_the_scenes"
  | "creative_experiments";

export type CommissionStatus =
  | "new"
  | "in_discussion"
  | "accepted"
  | "in_progress"
  | "completed"
  | "declined";

export type OrderIntentStatus =
  | "awaiting_whatsapp_confirmation"
  | "confirmed"
  | "fulfilled"
  | "cancelled";

export type UserRole = "admin" | "editor";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name: string;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey";
            columns: ["id"];
            isOneToOne: true;
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          department: DepartmentType;
          description: string | null;
          parent_id: string | null;
          cover_image: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          department?: DepartmentType;
          description?: string | null;
          parent_id?: string | null;
          cover_image?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          department?: DepartmentType;
          description?: string | null;
          parent_id?: string | null;
          cover_image?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          price: number;
          original_price: number | null;
          category_id: string | null;
          department: DepartmentType;
          creator_label: string | null;
          availability: ProductAvailability;
          stock_quantity: number | null;
          is_made_to_order: boolean;
          estimated_production_days: number;
          materials: string | null;
          dimensions: string | null;
          care_instructions: string | null;
          customization_available: boolean;
          is_featured: boolean;
          is_bestseller: boolean;
          is_published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description: string;
          price: number;
          original_price?: number | null;
          category_id?: string | null;
          department?: DepartmentType;
          creator_label?: string | null;
          availability?: ProductAvailability;
          stock_quantity?: number | null;
          is_made_to_order?: boolean;
          estimated_production_days?: number;
          materials?: string | null;
          dimensions?: string | null;
          care_instructions?: string | null;
          customization_available?: boolean;
          is_featured?: boolean;
          is_bestseller?: boolean;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string;
          price?: number;
          original_price?: number | null;
          category_id?: string | null;
          department?: DepartmentType;
          creator_label?: string | null;
          availability?: ProductAvailability;
          stock_quantity?: number | null;
          is_made_to_order?: boolean;
          estimated_production_days?: number;
          materials?: string | null;
          dimensions?: string | null;
          care_instructions?: string | null;
          customization_available?: boolean;
          is_featured?: boolean;
          is_bestseller?: boolean;
          is_published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      product_images: {
        Row: {
          id: string;
          product_id: string;
          image_url: string;
          alt_text: string | null;
          sort_order: number;
          is_primary: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          image_url: string;
          alt_text?: string | null;
          sort_order?: number;
          is_primary?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          image_url?: string;
          alt_text?: string | null;
          sort_order?: number;
          is_primary?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      product_variants: {
        Row: {
          id: string;
          product_id: string;
          name: string;
          variant_value: string;
          price_adjustment: number;
          stock_quantity: number | null;
          is_available: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id: string;
          name: string;
          variant_value: string;
          price_adjustment?: number;
          stock_quantity?: number | null;
          is_available?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string;
          name?: string;
          variant_value?: string;
          price_adjustment?: number;
          stock_quantity?: number | null;
          is_available?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      journal_posts: {
        Row: {
          id: string;
          title: string;
          slug: string;
          content: string;
          post_type: JournalPostType;
          product_id: string | null;
          is_published: boolean;
          published_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          content: string;
          post_type?: JournalPostType;
          product_id?: string | null;
          is_published?: boolean;
          published_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          content?: string;
          post_type?: JournalPostType;
          product_id?: string | null;
          is_published?: boolean;
          published_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      journal_images: {
        Row: {
          id: string;
          journal_post_id: string;
          image_url: string;
          caption: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          journal_post_id: string;
          image_url: string;
          caption?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          journal_post_id?: string;
          image_url?: string;
          caption?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Relationships: [];
      };
      commission_requests: {
        Row: {
          id: string;
          customer_name: string;
          customer_phone: string;
          customer_email: string | null;
          department: DepartmentType;
          description: string;
          preferred_colors: string | null;
          budget: string | null;
          deadline: string | null;
          status: CommissionStatus;
          private_admin_notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_name: string;
          customer_phone: string;
          customer_email?: string | null;
          department?: DepartmentType;
          description: string;
          preferred_colors?: string | null;
          budget?: string | null;
          deadline?: string | null;
          status?: CommissionStatus;
          private_admin_notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_name?: string;
          customer_phone?: string;
          customer_email?: string | null;
          department?: DepartmentType;
          description?: string;
          preferred_colors?: string | null;
          budget?: string | null;
          deadline?: string | null;
          status?: CommissionStatus;
          private_admin_notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      commission_images: {
        Row: {
          id: string;
          commission_request_id: string;
          image_url: string;
          original_filename: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          commission_request_id: string;
          image_url: string;
          original_filename?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          commission_request_id?: string;
          image_url?: string;
          original_filename?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      order_intents: {
        Row: {
          id: string;
          reference_number: string;
          customer_name: string;
          customer_phone: string;
          customer_email: string | null;
          customer_city: string;
          customer_pincode: string | null;
          customer_notes: string | null;
          subtotal: number;
          status: OrderIntentStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          reference_number: string;
          customer_name: string;
          customer_phone: string;
          customer_email?: string | null;
          customer_city: string;
          customer_pincode?: string | null;
          customer_notes?: string | null;
          subtotal: number;
          status?: OrderIntentStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          reference_number?: string;
          customer_name?: string;
          customer_phone?: string;
          customer_email?: string | null;
          customer_city?: string;
          customer_pincode?: string | null;
          customer_notes?: string | null;
          subtotal?: number;
          status?: OrderIntentStatus;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      order_intent_items: {
        Row: {
          id: string;
          order_intent_id: string;
          product_id: string;
          product_name_snapshot: string;
          product_slug_snapshot: string;
          unit_price_snapshot: number;
          selected_variants: Json;
          quantity: number;
          item_subtotal: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          order_intent_id: string;
          product_id: string;
          product_name_snapshot: string;
          product_slug_snapshot: string;
          unit_price_snapshot: number;
          selected_variants?: Json;
          quantity: number;
          item_subtotal: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          order_intent_id?: string;
          product_id?: string;
          product_name_snapshot?: string;
          product_slug_snapshot?: string;
          unit_price_snapshot?: number;
          selected_variants?: Json;
          quantity?: number;
          item_subtotal?: number;
          created_at?: string;
        };
        Relationships: [];
      };
      enquiries: {
        Row: {
          id: string;
          name: string;
          email: string | null;
          phone: string;
          subject: string | null;
          message: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email?: string | null;
          phone: string;
          subject?: string | null;
          message: string;
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string | null;
          phone?: string;
          subject?: string | null;
          message?: string;
          is_read?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      site_settings: {
        Row: {
          id: string;
          brand_name: string;
          tagline: string;
          whatsapp_number: string;
          email_address: string | null;
          instagram_url: string | null;
          youtube_url: string | null;
          pinterest_url: string | null;
          announcement_text: string;
          is_announcement_active: boolean;
          hero_title: string;
          hero_subtitle: string;
          hero_image_url: string | null;
          footer_text: string;
          commission_notice: string | null;
          is_accepting_commissions: boolean;
          updated_at: string;
        };
        Insert: {
          id?: string;
          brand_name?: string;
          tagline?: string;
          whatsapp_number?: string;
          email_address?: string | null;
          instagram_url?: string | null;
          youtube_url?: string | null;
          pinterest_url?: string | null;
          announcement_text?: string;
          is_announcement_active?: boolean;
          hero_title?: string;
          hero_subtitle?: string;
          hero_image_url?: string | null;
          footer_text?: string;
          commission_notice?: string | null;
          is_accepting_commissions?: boolean;
          updated_at?: string;
        };
        Update: {
          id?: string;
          brand_name?: string;
          tagline?: string;
          whatsapp_number?: string;
          email_address?: string | null;
          instagram_url?: string | null;
          youtube_url?: string | null;
          pinterest_url?: string | null;
          announcement_text?: string;
          is_announcement_active?: boolean;
          hero_title?: string;
          hero_subtitle?: string;
          hero_image_url?: string | null;
          footer_text?: string;
          commission_notice?: string | null;
          is_accepting_commissions?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      faq_items: {
        Row: {
          id: string;
          department: DepartmentType;
          question: string;
          answer: string;
          sort_order: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          department?: DepartmentType;
          question: string;
          answer: string;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          department?: DepartmentType;
          question?: string;
          answer?: string;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      collections: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string | null;
          cover_image: string | null;
          is_active: boolean;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description?: string | null;
          cover_image?: string | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          description?: string | null;
          cover_image?: string | null;
          is_active?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Relationships: [];
      };
      collection_products: {
        Row: {
          id: string;
          collection_id: string;
          product_id: string;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          collection_id: string;
          product_id: string;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          collection_id?: string;
          product_id?: string;
          sort_order?: number;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: {
      department_type: DepartmentType;
      product_availability: ProductAvailability;
      journal_post_type: JournalPostType;
      commission_status: CommissionStatus;
      order_intent_status: OrderIntentStatus;
      user_role: UserRole;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
