import { apiRequest } from "@/lib/api-client";
import type { CheckoutApiResponse, CheckoutRequest } from "@/features/checkout/types";

export const checkoutService = {
  createCashOrder: (cartId: string, body: CheckoutRequest) =>
    apiRequest<undefined>(`/api/v1/orders/${encodeURIComponent(cartId)}`, {
      method: "POST",
      body,
      authenticated: true,
      authTokenHeader: "token",
      responseType: "empty",
    }),
  createStripeSession: (cartId: string, origin: string, body: CheckoutRequest) => {
    const query = new URLSearchParams({ url: origin });
    return apiRequest<CheckoutApiResponse>(
      `/api/v1/orders/checkout-session/${encodeURIComponent(cartId)}?${query.toString()}`,
      { method: "POST", body, authenticated: true, authTokenHeader: "token" },
    );
  },
};
