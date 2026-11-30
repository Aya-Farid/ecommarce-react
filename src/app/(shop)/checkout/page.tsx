import { CheckoutContent } from "@/components/checkout/checkout-content";
import { requireAuthUser } from "@/features/auth/session";

export default async function CheckoutPage() {
  await requireAuthUser("/checkout");
  return <CheckoutContent />;
}
