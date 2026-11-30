import { apiRequest } from "@/lib/api-client";

// Order response fields are intentionally opaque until examples are supplied.
export const ordersService = {
  getAll: (headers?: HeadersInit) => apiRequest<unknown>("/api/v1/orders/", { headers, authenticated: true, authTokenHeader: "token" }),
  getForUser: (userId: string, headers?: HeadersInit) =>
    apiRequest<unknown>(`/api/v1/orders/user/${encodeURIComponent(userId)}`, { headers, authenticated: true, authTokenHeader: "token" }),
};
