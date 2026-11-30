import { apiRequest, buildQueryString } from "@/lib/api-client";
import type { AuthResponse, LoginRequest, SignupRequest, UpdateLoggedUserPayload, UpdateLoggedUserResponse } from "@/features/auth/types";
import { LoginApi } from "@/features/auth/services/login.api";

export const authService = {
  signUp: (body: SignupRequest) =>
    apiRequest<AuthResponse>("/api/v1/auth/signup", { method: "POST", body }),
  signIn: (body: LoginRequest) => LoginApi(body),
  requestPasswordReset: (body: unknown) =>
    apiRequest<unknown>("/api/v1/auth/forgotPasswords", { method: "POST", body }),
  verifyResetCode: (body: unknown) =>
    apiRequest<unknown>("/api/v1/auth/verifyResetCode", { method: "POST", body }),
  resetPassword: (body: unknown) =>
    apiRequest<unknown>("/api/v1/auth/resetPassword", { method: "PUT", body }),
  changeMyPassword: (body: unknown, headers?: HeadersInit) =>
    apiRequest<unknown>("/api/v1/users/changeMyPassword", {
      method: "PUT",
      body,
      headers,
      authenticated: true,
    }),
  updateMe: (body: UpdateLoggedUserPayload) =>
    apiRequest<UpdateLoggedUserResponse>("/api/v1/users/updateMe/", {
      method: "PUT",
      body,
      authenticated: true,
      authTokenHeader: "token",
    }),
  getUsers: (
    params: { limit?: number; keyword?: string } = {},
    headers?: HeadersInit,
  ) => apiRequest<unknown>(`/api/v1/users${buildQueryString(params)}`, { headers, authenticated: true }),
  verifyToken: (headers?: HeadersInit) =>
    apiRequest<unknown>("/api/v1/auth/verifyToken", { headers, authenticated: true }),
};
