import { apiRequest } from "@/lib/api-client";

// Review response fields and request bodies are intentionally opaque for now.
export const reviewsService = {
  getForProduct: (productId: string, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/products/${encodeURIComponent(productId)}/reviews`, { headers }),
  getAll: (headers?: HeadersInit) => apiRequest<unknown>("/api/v1/reviews", { headers }),
  getById: (reviewId: string, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/reviews/${encodeURIComponent(reviewId)}`, { headers }),
  createForProduct: (productId: string, body: unknown, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/products/${encodeURIComponent(productId)}/reviews`, {
      method: "POST",
      body,
      headers,
    }),
  update: (reviewId: string, body: unknown, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/reviews/${encodeURIComponent(reviewId)}`, {
      method: "PUT",
      body,
      headers,
    }),
  remove: (reviewId: string, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/reviews/${encodeURIComponent(reviewId)}`, {
      method: "DELETE",
      headers,
    }),
};
