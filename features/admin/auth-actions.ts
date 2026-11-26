"use server";

import { createClient } from "@/lib/supabase/server";
import { loginSchema, passwordResetRequestSchema, updatePasswordSchema } from "@/lib/validations";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export type AuthActionResult = {
  success: boolean;
  error?: string;
  message?: string;
};

/**
 * Signs in an administrator and validates their profile role.
 * Public users cannot log into the admin portal even if they exist in auth.users.
 */
export async function loginAdmin(
  prevState: AuthActionResult | null,
  formData: FormData
): Promise<AuthActionResult> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const validation = loginSchema.safeParse({ email, password });
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0]?.message || "Invalid credentials format",
    };
  }

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: validation.data.email,
    password: validation.data.password,
  });

  if (error || !data.user) {
    console.error("Supabase login error:", error);
    const friendlyError =
      error?.message === "fetch failed"
        ? "Connection timeout to database. Please click Sign In again."
        : error?.message || "Invalid email or password. Please try again.";
    return {
      success: false,
      error: friendlyError,
    };
  }

  // Verify that the user has an admin profile in the profiles table
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  if (profileError || !profile || (profile.role !== "admin" && profile.role !== "editor")) {
    // Immediately terminate session if user is not an administrator
    await supabase.auth.signOut();
    return {
      success: false,
      error: "Access restricted. This account does not have administrator privileges.",
    };
  }

  revalidatePath("/admin", "layout");
  redirect("/admin");
}

/**
 * Logs out the active administrator and clears the session cookies.
 */
export async function logoutAdmin(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/admin/login");
}

/**
 * Initiates a password reset email for an administrator.
 */
export async function requestPasswordReset(
  prevState: AuthActionResult | null,
  formData: FormData
): Promise<AuthActionResult> {
  const email = formData.get("email") as string;

  const validation = passwordResetRequestSchema.safeParse({ email });
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0]?.message || "Please enter a valid email",
    };
  }

  const supabase = await createClient();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const { error } = await supabase.auth.resetPasswordForEmail(validation.data.email, {
    redirectTo: `${siteUrl}/admin/update-password`,
  });

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  return {
    success: true,
    message: "Password reset link has been sent to your email address.",
  };
}

/**
 * Updates the administrator password once authenticated or redirected from reset link.
 */
export async function updateAdminPassword(
  prevState: AuthActionResult | null,
  formData: FormData
): Promise<AuthActionResult> {
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;

  const validation = updatePasswordSchema.safeParse({ password, confirmPassword });
  if (!validation.success) {
    return {
      success: false,
      error: validation.error.errors[0]?.message || "Invalid password",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: validation.data.password,
  });

  if (error) {
    return {
      success: false,
      error: error.message,
    };
  }

  redirect("/admin");
}
