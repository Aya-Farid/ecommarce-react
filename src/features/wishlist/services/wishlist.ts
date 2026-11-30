import { apiRequest } from "@/lib/api-client";
import type { Product } from "@/features/catalog/types";

export interface WishlistResponse {
  status: "success";
  count: number;
  data: Product[];
}

export interface WishlistMutationResponse {
  status: "success";
  message: string;
  data: string[];
}

export const wishlistService = {
  get: (headers?: HeadersInit) =>
    apiRequest<WishlistResponse>("/api/v1/wishlist", {
      headers,
      authenticated: true,
      authTokenHeader: "token",
    }),
  add: (productId: string, headers?: HeadersInit) =>
    apiRequest<WishlistMutationResponse>("/api/v1/wishlist", {
      method: "POST",
      body: { productId },
      headers,
      authenticated: true,
      authTokenHeader: "token",
    }),
  remove: (productId: string, headers?: HeadersInit) =>
    apiRequest<WishlistMutationResponse>(`/api/v1/wishlist/${encodeURIComponent(productId)}`, {
      method: "DELETE",
      headers,
      authenticated: true,
      authTokenHeader: "token",
    }),
};
