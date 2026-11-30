import { apiRequest } from "@/lib/api-client";
import type { AuthResponse, LoginRequest } from "@/features/auth/types";

/** Sends the credentials to the confirmed FreshCart sign-in endpoint. */
export function LoginApi(data: LoginRequest): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/v1/auth/signin", {
    method: "POST",
    body: data,
  });
}
