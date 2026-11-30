"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlist } from "@/features/wishlist/wishlist-provider";

export function WishlistNavLink({ className = "", iconClassName = "size-6" }: { className?: string; iconClassName?: string }) {
  const { count } = useWishlist();

  return (
    <Link aria-label={`Wishlist${count ? `, ${count} items` : ""}`} className={`relative inline-flex ${className}`} href="/wishlist">
      <Heart className={iconClassName} aria-hidden="true" />
      {count > 0 ? <span className="absolute -right-2 -top-2 grid min-h-[18px] min-w-[18px] place-items-center rounded-full bg-[#ff3048] px-1 text-[10px] font-bold leading-none text-white">{count}</span> : null}
    </Link>
  );
}
