import Link from "next/link";
import {
  ChevronDown,
  Headset,
  Mail,
  Phone,
  Search,
  ShoppingCart,
  Sparkles,
  Truck,
} from "lucide-react";
import { AuthHeaderControls } from "@/components/auth/auth-header-controls";
import { WishlistNavLink } from "@/components/layout/wishlist-nav-link";
import { CartNavLink } from "@/components/layout/cart-nav-link";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/categories", label: "Categories", dropdown: true },
  { href: "/products", label: "Brands" },
];

export function SiteHeader() {
  return (
    <header className="bg-white text-[#202b3c]">
      <div className="border-b border-[#eef0f2]">
        <div className="freshcart-header-container flex h-10 items-center justify-between text-xs text-[#647084] lg:h-[52px] lg:text-base">
          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-2 sm:inline-flex">
              <Truck className="size-3.5 text-[#0aad0a]" aria-hidden="true" />
              Free Shipping on Orders 500 EGP
            </span>
            <span className="inline-flex items-center gap-2">
              <Sparkles className="size-3.5 text-[#0aad0a]" aria-hidden="true" />
              New Arrivals Daily
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+18001234567" className="hidden items-center gap-1.5 lg:inline-flex">
              <Phone className="size-3" aria-hidden="true" /> +1 (800) 123-4567
            </a>
            <a href="mailto:support@freshcart.com" className="hidden items-center gap-1.5 xl:inline-flex">
              <Mail className="size-3" aria-hidden="true" /> support@freshcart.com
            </a>
            <AuthHeaderControls variant="top" />
          </div>
        </div>
      </div>

      <div className="border-b border-[#eef0f2]">
        <div className="freshcart-header-container flex min-h-[72px] flex-wrap items-center gap-x-6 gap-y-3 py-3 lg:min-h-[84px] min-[1280px]:flex-nowrap min-[1280px]:gap-x-3 min-[1280px]:py-0 min-[1760px]:gap-x-6">
          <Link href="/" className="flex shrink-0 items-center gap-2 text-[27px] font-bold tracking-[-0.04em] text-[#202b3c] lg:text-[30px] min-[1760px]:mr-5" aria-label="FreshCart home">
            <ShoppingCart className="size-8 stroke-[1.7] text-[#0aad0a] lg:size-9" aria-hidden="true" />
            <span>FreshCart</span>
          </Link>

          <form action="/search" className="order-3 flex h-12 w-full min-w-0 overflow-hidden rounded-full border border-[#e5e7eb] bg-white sm:order-none sm:flex-[1_1_415px] sm:max-w-[415px] lg:h-14 min-[1280px]:min-w-[180px] min-[1760px]:mr-5">
            <label className="sr-only" htmlFor="site-search">Search products and brands</label>
            <input
              id="site-search"
              name="q"
              type="search"
              placeholder="Search for products, brands and more..."
              className="min-w-0 flex-1 bg-transparent px-5 text-sm text-[#202b3c] outline-none placeholder:text-[#9399a4] lg:text-base"
            />
            <button aria-label="Search" className="m-1 grid size-10 shrink-0 place-items-center rounded-full bg-[#0aad0a] text-white transition-colors hover:bg-[#078b08] lg:size-11" type="submit">
              <Search className="size-5" aria-hidden="true" />
            </button>
          </form>

          <nav aria-label="Main navigation" className="order-4 flex w-full items-center justify-center gap-5 text-sm font-medium sm:order-none sm:w-auto sm:justify-start lg:text-lg xl:gap-6">
            {links.map((link) => (
              <Link className="inline-flex items-center gap-1 whitespace-nowrap transition-colors hover:text-[#0aad0a]" href={link.href} key={link.label}>
                {link.label}
                {link.dropdown ? <ChevronDown className="size-4" aria-hidden="true" /> : null}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-3 xl:gap-4">
            <div className="hidden items-center gap-2 text-xs leading-tight text-[#647084] lg:flex">
              <span className="grid size-12 place-items-center rounded-full bg-[#ecf9f1]"><Headset className="size-5 text-[#0aad0a]" aria-hidden="true" /></span>
              <span>Support<br /><strong className="text-sm font-semibold text-[#202b3c]">24/7 Help</strong></span>
            </div>
            <WishlistNavLink className="text-[#526174] transition-colors hover:text-[#0aad0a]" />
            <CartNavLink className="text-[#526174] transition-colors hover:text-[#0aad0a]" />
            <AuthHeaderControls variant="main" />
          </div>
        </div>
      </div>
    </header>
  );
}
