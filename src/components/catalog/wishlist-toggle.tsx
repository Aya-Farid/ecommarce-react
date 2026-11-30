"use client";

import { Heart } from "lucide-react";
import type { ReactNode } from "react";
import type { Product } from "@/features/catalog/types";
import { useWishlist } from "@/features/wishlist/wishlist-provider";

export function WishlistToggle({ product, className = "", children }: { product: Product; className?: string; children?: ReactNode }) {
  const { productIds, pendingIds, status, toggleProduct } = useWishlist();
  const active = productIds.has(product._id);
  const pending = pendingIds.has(product._id);

  return (
    <button
      aria-label={active ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
      aria-pressed={active}
      className={`${className} ${active ? "text-[#ef3340]" : "text-[#273447] hover:text-[#ef3340]"} ${pending || status === "loading" ? "cursor-wait opacity-60" : ""}`}
      disabled={pending || status === "loading"}
      onClick={() => void toggleProduct(product)}
      type="button"
    >
      <Heart className={`size-[15px] ${active ? "fill-current" : ""}`} aria-hidden="true" />
      {children}
    </button>
  );
}
