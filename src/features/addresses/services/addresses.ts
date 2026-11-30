import { apiRequest } from "@/lib/api-client";

// Address response fields and request bodies are intentionally opaque for now.
export const addressesService = {
  getAll: (headers?: HeadersInit) => apiRequest<unknown>("/api/v1/addresses", { headers, authenticated: true }),
  getById: (addressId: string, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/addresses/${encodeURIComponent(addressId)}`, { headers, authenticated: true }),
  create: (body: unknown, headers?: HeadersInit) =>
    apiRequest<unknown>("/api/v1/addresses", { method: "POST", body, headers, authenticated: true }),
  remove: (addressId: string, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/addresses/${encodeURIComponent(addressId)}`, {
      method: "DELETE",
      headers,
      authenticated: true,
    }),
};
