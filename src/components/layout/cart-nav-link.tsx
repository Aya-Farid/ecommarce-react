"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/features/cart/cart-provider";

export function CartNavLink({ className = "", iconClassName = "size-6" }: { className?: string; iconClassName?: string }) {
  const { count } = useCart();

  return (
    <Link aria-label={`Shopping cart${count ? `, ${count} items` : ""}`} className={`relative inline-flex ${className}`} href="/cart">
      <ShoppingCart className={iconClassName} aria-hidden="true" />
      {count > 0 ? <span className="absolute -right-2 -top-2 grid min-h-[18px] min-w-[18px] place-items-center rounded-full bg-[#10a94f] px-1 text-[10px] font-bold leading-none text-white">{count}</span> : null}
    </Link>
  );
}
