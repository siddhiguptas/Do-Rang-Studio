import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  // Only execute Supabase Auth session checks on Studio Desk (`/admin`) routes.
  // Public storefront visitors never hit an Auth round-trip or edge cold-start delay.
  matcher: ["/admin/:path*"],
};
