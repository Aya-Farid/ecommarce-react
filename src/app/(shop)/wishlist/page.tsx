import { WishlistPageContent } from "@/components/wishlist/wishlist-page-content";
import { requireAuthUser } from "@/features/auth/session";

export default async function WishlistPage() {
  await requireAuthUser("/wishlist");
  return <WishlistPageContent />;
}
