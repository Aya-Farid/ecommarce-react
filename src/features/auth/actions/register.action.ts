"use server";

import { RegisterSchema } from "@/features/auth/schemas/register.schema";
import { AuthResponseSchema } from "@/features/auth/schemas/auth-response.schema";
import { authService } from "@/features/auth/services/auth";
import type { SignupActionResult, SignupRequest } from "@/features/auth/types";
import { ApiError } from "@/lib/api-client";
import { createAuthSession } from "@/features/auth/session";

export async function registerAction(formData: FormData): Promise<SignupActionResult> {
  const parsed = RegisterSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    rePassword: formData.get("rePassword"),
    phone: formData.get("phone"),
  });

  if (!parsed.success) {
    const fieldErrors: NonNullable<Extract<SignupActionResult, { success: false }>["fieldErrors"]> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if (
        field === "name" ||
        field === "email" ||
        field === "password" ||
        field === "rePassword" ||
        field === "phone"
      ) {
        fieldErrors[field] ??= issue.message;
      }
    }
    return { success: false, message: "Check the form fields and try again.", fieldErrors };
  }

  const request: SignupRequest = parsed.data;

  try {
    const responseResult = AuthResponseSchema.safeParse(await authService.signUp(request));
    if (!responseResult.success) {
      return {
        success: false,
        message: "The signup service returned an incomplete response. Please try again.",
      };
    }
    const response = responseResult.data;

    await createAuthSession(response.token, response.user);

    return {
      success: true,
      message: response.message,
      user: response.user,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof ApiError
          ? error.message
          : "Unable to create your account right now. Please try again.",
    };
  }
}
