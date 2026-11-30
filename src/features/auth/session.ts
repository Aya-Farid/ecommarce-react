import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import * as z from "zod";
import type { SignupUser } from "@/features/auth/types";

const authUserSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  role: z.string(),
  phone: z.string().optional(),
});

const sessionCookieOptions = {
  httpOnly: true,
  maxAge: 60 * 60 * 24,
  secure: true,
  sameSite: "strict" as const,
  path: "/",
};

export async function createAuthSession(
  token: string,
  user: SignupUser,
  rememberMe = false,
) {
  const cookieStore = await cookies();
  const persistence = rememberMe ? { maxAge: 60 * 60 * 24 } : {};

  cookieStore.set("freshcart_token", token, {
    ...sessionCookieOptions,
    ...persistence,
  });
  cookieStore.set("freshcart_user", JSON.stringify(user), {
    ...sessionCookieOptions,
    ...persistence,
  });
}

export async function clearAuthSession() {
  const cookieStore = await cookies();
  cookieStore.delete("freshcart_token");
  cookieStore.delete("freshcart_user");
}

export async function saveAuthUser(user: SignupUser) {
  const cookieStore = await cookies();
  cookieStore.set("freshcart_user", JSON.stringify(user), sessionCookieOptions);
}

export async function getAuthUser(): Promise<SignupUser | null> {
  const cookieStore = await cookies();
  const rawUser = cookieStore.get("freshcart_user")?.value;
  if (!cookieStore.get("freshcart_token")?.value || !rawUser) return null;

  try {
    const parsed: unknown = JSON.parse(rawUser);
    const result = authUserSchema.safeParse(parsed);
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

/** Reads the API-issued user id from the JWT payload without exposing the token to the client. */
export async function getAuthUserId(): Promise<string | null> {
  const token = (await cookies()).get("freshcart_token")?.value;
  if (!token) return null;

  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const parsed: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (typeof parsed !== "object" || parsed === null || !("id" in parsed)) return null;
    const id = parsed.id;
    return typeof id === "string" && /^[a-f\d]{24}$/i.test(id) ? id : null;
  } catch {
    return null;
  }
}

export async function requireAuthUser(returnTo: string): Promise<SignupUser> {
  const user = await getAuthUser();
  if (!user) {
    const loginUrl = new URLSearchParams({ callbackUrl: returnTo });
    redirect(`/login?${loginUrl.toString()}`);
  }
  return user;
}
