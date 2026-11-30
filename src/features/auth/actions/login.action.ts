"use server";

import { LoginSchema } from "@/features/auth/schemas/login.schema";
import { AuthResponseSchema } from "@/features/auth/schemas/auth-response.schema";
import { authService } from "@/features/auth/services/auth";
import type { AuthActionResult } from "@/features/auth/types";
import { createAuthSession } from "@/features/auth/session";
import { ApiError } from "@/lib/api-client";

export async function loginAction(formData: FormData): Promise<AuthActionResult> {
  const parsed = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const fieldErrors: NonNullable<Extract<AuthActionResult, { success: false }>["fieldErrors"]> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (field === "email" || field === "password") {
        fieldErrors[field] ??= issue.message;
      }
    }
    return { success: false, message: "Check your email and password.", fieldErrors };
  }

  try {
    const responseResult = AuthResponseSchema.safeParse(await authService.signIn(parsed.data));
    if (!responseResult.success) {
      return { success: false, message: "The login service returned an incomplete response. Please try again." };
    }
    const response = responseResult.data;

    await createAuthSession(response.token, response.user, formData.get("rememberMe") === "on");
    return { success: true, message: response.message, user: response.user };
  } catch (error) {
    return {
      success: false,
      message: error instanceof ApiError ? error.message : "Unable to sign in right now. Please try again.",
    };
  }
}
