"use server";

import { authService } from "@/features/auth/services/auth";
import { getAuthUser, saveAuthUser } from "@/features/auth/session";
import { UpdateUserResponseSchema, UpdateUserSchema } from "@/features/auth/schemas/update-user.schema";
import type { SignupUser, UpdateLoggedUserPayload } from "@/features/auth/types";
import { ApiError } from "@/lib/api-client";

export type UpdateUserActionResult =
  | { success: true; unchanged: true; user: SignupUser; message: string }
  | { success: true; unchanged?: false; user: SignupUser; message: string }
  | { success: false; message: string; fieldErrors?: Partial<Record<"name" | "email" | "phone", string>> };

export async function updateUserAction(formData: FormData): Promise<UpdateUserActionResult> {
  const parsed = UpdateUserSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<"name" | "email" | "phone", string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if ((field === "name" || field === "email" || field === "phone") && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return { success: false, message: "Check the profile fields and try again.", fieldErrors };
  }

  const currentUser = await getAuthUser();
  if (!currentUser) return { success: false, message: "Your session has expired. Please sign in again." };

  const changedFields: UpdateLoggedUserPayload = {};
  if (parsed.data.name !== currentUser.name) changedFields.name = parsed.data.name;
  if (parsed.data.email !== currentUser.email) changedFields.email = parsed.data.email;
  if (parsed.data.phone && parsed.data.phone !== (currentUser.phone ?? "")) {
    changedFields.phone = parsed.data.phone;
  }

  if (Object.keys(changedFields).length === 0) {
    return { success: true, unchanged: true, user: currentUser, message: "No changes to save." };
  }

  try {
    const rawResponse = await authService.updateMe(changedFields);
    const parsedResponse = UpdateUserResponseSchema.safeParse(rawResponse);
    if (!parsedResponse.success) {
      return { success: false, message: "The profile was updated, but the API returned an invalid user response." };
    }
    const response = parsedResponse.data;
    const updatedUser: SignupUser = {
      ...currentUser,
      ...response.user,
      ...(response.user.phone === undefined && changedFields.phone ? { phone: changedFields.phone } : {}),
    };
    await saveAuthUser(updatedUser);
    return { success: true, user: updatedUser, message: response.message };
  } catch (error) {
    return {
      success: false,
      message: error instanceof ApiError ? error.message : "Unable to update your profile right now. Please try again.",
    };
  }
}
