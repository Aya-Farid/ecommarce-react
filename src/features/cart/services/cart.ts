import { apiRequest } from "@/lib/api-client";
import type { CartResponse, UpdateCartQuantityRequest } from "@/features/cart/types";

export const cartService = {
  get: (headers?: HeadersInit) => apiRequest<CartResponse>("/api/v1/cart", { headers, authenticated: true, authTokenHeader: "token" }),
  add: (productId: string, headers?: HeadersInit) =>
    apiRequest<unknown>("/api/v1/cart", {
      method: "POST",
      body: { productId },
      headers,
      authenticated: true,
      authTokenHeader: "token",
    }),
  updateProduct: (productId: string, body: UpdateCartQuantityRequest, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/cart/${encodeURIComponent(productId)}`, {
      method: "PUT",
      body,
      headers,
      authenticated: true,
      authTokenHeader: "token",
    }),
  removeProduct: (productId: string, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/cart/${encodeURIComponent(productId)}`, {
      method: "DELETE",
      headers,
      authenticated: true,
      authTokenHeader: "token",
    }),
  clear: (headers?: HeadersInit) =>
    apiRequest<unknown>("/api/v1/cart", { method: "DELETE", headers, authenticated: true, authTokenHeader: "token" }),
};
