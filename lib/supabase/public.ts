import { createClient as createSupabaseClient, type SupabaseClient } from "@supabase/supabase-js";
import { Database } from "@/types/database";

/**
 * Creates a cookie-free public Supabase client suitable for Next.js Data Cache (`unstable_cache`)
 * and static/ISR rendering without opting routes into dynamic cookie reads.
 */
export function createPublicClient(): SupabaseClient<Database> {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-url.supabase.co";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

  return createSupabaseClient<Database>(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
