import Link from "next/link";
import { Menu, ShoppingCart } from "lucide-react";
import { WishlistNavLink } from "@/components/layout/wishlist-nav-link";
import { CartNavLink } from "@/components/layout/cart-nav-link";

export function AuthMobileHeader() {
  return (
    <header className="flex h-[68px] items-center justify-between border-b border-[#e8ebef] bg-white px-4 md:hidden">
      <Link aria-label="FreshCart home" className="inline-flex items-center gap-1.5 text-[20px] font-bold tracking-[-0.04em] text-[#202b3c]" href="/">
        <ShoppingCart className="size-6 stroke-[1.8] text-[#0aad0a]" aria-hidden="true" />FreshCart
      </Link>
      <nav aria-label="Quick links" className="flex items-center gap-4 text-[#667085]">
        <WishlistNavLink className="hover:text-[#0aad0a]" iconClassName="size-5" />
        <CartNavLink className="hover:text-[#0aad0a]" iconClassName="size-5" />
        <button aria-label="Open menu" className="grid size-10 place-items-center rounded-full bg-[#10a94f] text-white" type="button"><Menu className="size-5" aria-hidden="true" /></button>
      </nav>
    </header>
  );
}
