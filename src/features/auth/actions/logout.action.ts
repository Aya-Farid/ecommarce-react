"use server";

import { clearAuthSession } from "@/features/auth/session";

export async function logoutAction() {
  await clearAuthSession();
  return { success: true as const };
}
