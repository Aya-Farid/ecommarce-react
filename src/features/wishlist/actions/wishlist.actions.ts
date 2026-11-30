"use server";

import { wishlistService } from "@/features/wishlist/services/wishlist";
import { ApiError } from "@/lib/api-client";

export type WishlistActionResult<T> =
  | { success: true; data: T; message?: string }
  | { success: false; message: string; unauthorized?: boolean };

export async function getWishlistAction() {
  try {
    const response = await wishlistService.get();
    return { success: true as const, data: response.data };
  } catch (error) {
    return {
      success: false as const,
      message: error instanceof Error ? error.message : "Unable to load your wishlist.",
      unauthorized: error instanceof ApiError && error.status === 401,
    };
  }
}

export async function addWishlistProductAction(productId: string) {
  try {
    const response = await wishlistService.add(productId);
    return { success: true as const, data: response.data, message: response.message };
  } catch (error) {
    return {
      success: false as const,
      message: error instanceof Error ? error.message : "Unable to add this product to your wishlist.",
      unauthorized: error instanceof ApiError && error.status === 401,
    };
  }
}

export async function removeWishlistProductAction(productId: string) {
  try {
    const response = await wishlistService.remove(productId);
    return { success: true as const, data: response.data, message: response.message };
  } catch (error) {
    return {
      success: false as const,
      message: error instanceof Error ? error.message : "Unable to remove this product from your wishlist.",
      unauthorized: error instanceof ApiError && error.status === 401,
    };
  }
}
