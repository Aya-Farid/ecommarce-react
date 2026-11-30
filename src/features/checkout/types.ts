export interface CheckoutShippingAddress {
  details: string;
  phone: string;
  city: string;
}

export interface CheckoutRequest {
  shippingAddress: CheckoutShippingAddress;
}

/** The checkout response body is still undocumented; keep it opaque. */
export type CheckoutApiResponse = unknown;
