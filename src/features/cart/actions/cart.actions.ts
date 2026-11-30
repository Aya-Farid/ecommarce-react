"use server";

import { cartService } from "@/features/cart/services/cart";
import { ApiError } from "@/lib/api-client";

export type CartActionResult<T> =
  | { success: true; data: T }
  | { success: false; message: string; unauthorized?: boolean };

function failure(error: unknown, fallback: string) {
  return {
    success: false as const,
    message: error instanceof Error ? error.message : fallback,
    unauthorized: error instanceof ApiError && error.status === 401,
  };
}

export async function getCartAction(): Promise<CartActionResult<Awaited<ReturnType<typeof cartService.get>>>> {
  try {
    return { success: true, data: await cartService.get() };
  } catch (error) {
    return failure(error, "Unable to load your cart.");
  }
}

export async function addCartItemAction(productId: string): Promise<CartActionResult<unknown>> {
  try {
    return { success: true, data: await cartService.add(productId) };
  } catch (error) {
    return failure(error, "Unable to add this product to your cart.");
  }
}

export async function updateCartQuantityAction(
  productId: string,
  count: number,
): Promise<CartActionResult<unknown>> {
  if (!Number.isInteger(count) || count < 1) {
    return { success: false, message: "Quantity must be at least 1." };
  }
  try {
    return { success: true, data: await cartService.updateProduct(productId, { count: String(count) }) };
  } catch (error) {
    return failure(error, "Unable to update the product quantity.");
  }
}

export async function removeCartItemAction(productId: string): Promise<CartActionResult<unknown>> {
  try {
    return { success: true, data: await cartService.removeProduct(productId) };
  } catch (error) {
    return failure(error, "Unable to remove this product from your cart.");
  }
}

export async function clearCartAction(): Promise<CartActionResult<unknown>> {
  try {
    return { success: true, data: await cartService.clear() };
  } catch (error) {
    return failure(error, "Unable to clear your cart.");
  }
}
