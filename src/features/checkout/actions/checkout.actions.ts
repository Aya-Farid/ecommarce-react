"use server";

import { z } from "zod";
import { cartService } from "@/features/cart/services/cart";
import { checkoutService } from "@/features/checkout/services/checkout";
import type { CheckoutRequest } from "@/features/checkout/types";
import { getAuthUserId } from "@/features/auth/session";
import { ordersService } from "@/features/orders/services/orders";
import { ApiError } from "@/lib/api-client";

const checkoutSchema = z.object({
  details: z.string().trim().min(5, "Enter a complete street address."),
  phone: z.string().trim().regex(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian mobile number."),
  city: z.string().trim().min(2, "Enter your city."),
  origin: z.string().url(),
});
const addressSchema = checkoutSchema.omit({ origin: true });

export type CheckoutActionResult =
  | { success: true; redirectUrl: null; message: string }
  | { success: false; message: string; fieldErrors?: Partial<Record<"details" | "phone" | "city", string>>; unauthorized?: boolean };

export async function createCheckoutAction(input: FormData): Promise<CheckoutActionResult> {
  const parsed = checkoutSchema.safeParse({
    details: input.get("details"),
    phone: input.get("phone"),
    city: input.get("city"),
    origin: input.get("origin"),
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<"details" | "phone" | "city", string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if ((field === "details" || field === "phone" || field === "city") && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return { success: false, message: "Review your shipping address and try again.", fieldErrors };
  }

  try {
    const cart = await cartService.get();
    if (!cart.cartId || cart.data.products.length === 0) {
      return { success: false, message: "Your cart is empty. Add products before checking out." };
    }

    const body: CheckoutRequest = {
      shippingAddress: {
        details: parsed.data.details,
        phone: parsed.data.phone,
        city: parsed.data.city,
      },
    };
    await checkoutService.createStripeSession(cart.cartId, parsed.data.origin, body);

    // The published contract does not define the Stripe URL response property.
    return {
      success: true,
      redirectUrl: null,
      message: "Checkout was accepted, but the API response does not document the Stripe redirect URL.",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof ApiError ? error.message : "Unable to start checkout. Please try again.",
      unauthorized: error instanceof ApiError && error.status === 401,
    };
  }
}

export type CashOrderActionResult =
  | { success: true; message: string; cartRefreshSucceeded: boolean; ordersRefreshSucceeded: boolean }
  | { success: false; message: string; fieldErrors?: Partial<Record<"details" | "phone" | "city", string>>; unauthorized?: boolean };

export async function createCashOrderAction(input: FormData): Promise<CashOrderActionResult> {
  const parsed = addressSchema.safeParse({
    details: input.get("details"),
    phone: input.get("phone"),
    city: input.get("city"),
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<"details" | "phone" | "city", string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0];
      if ((field === "details" || field === "phone" || field === "city") && !fieldErrors[field]) fieldErrors[field] = issue.message;
    }
    return { success: false, message: "Review your shipping address and try again.", fieldErrors };
  }

  try {
    const [cart, userId] = await Promise.all([cartService.get(), getAuthUserId()]);
    if (!cart.cartId || cart.data.products.length === 0) {
      return { success: false, message: "Your cart is empty. Add products before placing an order." };
    }
    if (!userId) return { success: false, message: "Your session does not include a user ID. Please sign in again." };

    const body: CheckoutRequest = { shippingAddress: parsed.data };
    await checkoutService.createCashOrder(cart.cartId, body);

    // The API has no response body; refresh both sources and use their actual results.
    const [cartRefresh, ordersRefresh] = await Promise.allSettled([
      cartService.get(),
      ordersService.getForUser(userId),
    ]);
    return {
      success: true,
      message: "Your cash-on-delivery order was submitted.",
      cartRefreshSucceeded: cartRefresh.status === "fulfilled",
      ordersRefreshSucceeded: ordersRefresh.status === "fulfilled",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof ApiError ? error.message : "Unable to place your order. Please try again.",
      unauthorized: error instanceof ApiError && error.status === 401,
    };
  }
}
