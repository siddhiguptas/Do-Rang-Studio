import { createClient } from "./server";

export class AuthError extends Error {
  constructor(message: string, public statusCode: number = 401) {
    super(message);
    this.name = "AuthError";
  }
}

/**
 * Asserts that the current request has an authenticated administrator session.
 * Throws AuthError if not logged in or lacks admin role.
 */
export async function assertAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new AuthError("Authentication required to access Studio Desk.", 401);
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profileError || !profile || (profile.role !== "admin" && profile.role !== "editor")) {
    throw new AuthError("Administrator privileges required.", 403);
  }

  return { supabase, user, profile };
}
