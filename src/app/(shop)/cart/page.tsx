import { CartPageContent } from "@/components/cart/cart-page-content";
import { requireAuthUser } from "@/features/auth/session";

export default async function CartPage() {
  await requireAuthUser("/cart");
  return <CartPageContent />;
}
