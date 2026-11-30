"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  LockKeyhole,
  LoaderCircle,
  Minus,
  Plus,
  ShieldCheck,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import type { CartItem } from "@/features/cart/types";
import { useCart } from "@/features/cart/cart-provider";

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 }).format(value);
}

function StockBadge({ item }: { item: CartItem }) {
  const inStock = item.product.quantity > 0;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-white ${inStock ? "bg-[#08c765]" : "bg-[#e5484d]"}`}>
      {inStock ? <Check className="size-3" aria-hidden="true" /> : null}
      {inStock ? "In Stock" : "Out of Stock"}
    </span>
  );
}

function QuantityControl({ item }: { item: CartItem }) {
  const { pendingIds, isMutating, updateQuantity } = useCart();
  const pending = pendingIds.has(item.product._id);

  return (
    <div aria-label={`Quantity for ${item.product.title}`} className="inline-flex h-10 items-center gap-1 rounded-xl border border-[#e5e9ee] bg-[#f9fafb] p-1">
      <button
        aria-label={`Decrease ${item.product.title} quantity`}
        className="grid size-8 place-items-center rounded-lg bg-white text-[#667085] shadow-sm hover:text-[#0aad0a] disabled:cursor-not-allowed disabled:opacity-40"
        disabled={isMutating || pending || item.count <= 1}
        onClick={() => void updateQuantity(item.product._id, item.count - 1)}
        type="button"
      >
        {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Minus className="size-4" aria-hidden="true" />}
      </button>
      <span aria-live="polite" className="min-w-8 text-center text-sm font-semibold text-[#172033]">{item.count}</span>
      <button
        aria-label={`Increase ${item.product.title} quantity`}
        className="grid size-8 place-items-center rounded-lg bg-[#10a94f] text-white shadow-sm hover:bg-[#0b963f] disabled:cursor-not-allowed disabled:opacity-40"
        disabled={isMutating || pending || item.count >= item.product.quantity}
        onClick={() => void updateQuantity(item.product._id, item.count + 1)}
        type="button"
      >
        <Plus className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function RemoveCartButton({ item }: { item: CartItem }) {
  const { pendingIds, isMutating, removeProduct } = useCart();
  const pending = pendingIds.has(item.product._id);

  return (
    <button
      aria-label={`Remove ${item.product.title} from cart`}
      className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#ffd1d5] bg-[#fff5f5] text-[#ff3048] transition-colors hover:bg-[#ffe8ea] disabled:opacity-50"
      disabled={pending || isMutating}
      onClick={() => void removeProduct(item.product._id)}
      type="button"
    >
      {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Trash2 className="size-4" aria-hidden="true" />}
    </button>
  );
}

function CartProductImage({ item }: { item: CartItem }) {
  return (
    <Link aria-label={`View ${item.product.title}`} className="relative grid size-28 shrink-0 place-items-center overflow-hidden rounded-xl border border-[#edf0f3] bg-[#f9fafb] p-3" href={`/products/${item.product._id}`}>
      <Image alt={item.product.title} className="object-contain" fill sizes="112px" src={item.product.imageCover} />
    </Link>
  );
}

function CartDesktopItem({ item }: { item: CartItem }) {
  const unitTotal = item.price * item.count;
  return (
    <article className="grid min-h-[206px] grid-cols-[128px_minmax(0,1fr)_120px_44px] items-center gap-6 rounded-2xl border border-[#edf0f3] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,.08)]">
      <div className="flex flex-col items-center gap-4">
        <CartProductImage item={item} />
        <StockBadge item={item} />
      </div>
      <div className="flex min-w-0 flex-col self-stretch py-1">
        <Link className="line-clamp-2 text-lg font-semibold leading-6 text-[#172033] hover:text-[#0aad0a]" href={`/products/${item.product._id}`}>{item.product.title}</Link>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#667085]">
          <span className="rounded-full bg-[#effbf3] px-3 py-1 font-medium text-[#078b43]">{item.product.category.name}</span>
        </div>
        <p className="mt-3 text-lg font-bold text-[#10a94f]">{formatPrice(item.price)} EGP <span className="text-xs font-normal text-[#98a2b3]">per unit</span></p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <QuantityControl item={item} />
          <div className="flex items-end gap-4">
            <p className="text-right"><span className="block text-xs text-[#98a2b3]">Total</span><strong className="text-xl leading-none text-[#172033]">{formatPrice(unitTotal)}</strong><span className="text-xs text-[#98a2b3]"> EGP</span></p>
            <RemoveCartButton item={item} />
          </div>
        </div>
      </div>
    </article>
  );
}

function CartMobileItem({ item }: { item: CartItem }) {
  const unitTotal = item.price * item.count;
  return (
    <article className="grid grid-cols-[112px_minmax(0,1fr)] gap-4 rounded-2xl border border-[#edf0f3] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,.08)]">
      <div className="flex flex-col items-center gap-3">
        <CartProductImage item={item} />
        <StockBadge item={item} />
      </div>
      <div className="flex min-w-0 flex-col">
        <Link className="line-clamp-2 text-base font-semibold leading-6 text-[#172033]" href={`/products/${item.product._id}`}>{item.product.title}</Link>
        <div className="mt-2 flex items-center gap-2 text-xs text-[#667085]">
          <span className="max-w-[120px] rounded-full bg-[#f2f5f5] px-3 py-1.5 text-[#078b43]">{item.product.category.name}</span>
        </div>
        <p className="mt-2.5 text-base font-bold text-[#10a94f]">{formatPrice(item.price)} EGP <span className="text-xs font-normal text-[#98a2b3]">per unit</span></p>
        <div className="mt-4"><QuantityControl item={item} /></div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <p className="text-right"><span className="block text-xs text-[#98a2b3]">Total</span><strong className="text-xl leading-none text-[#172033]">{formatPrice(unitTotal)}</strong><span className="text-xs text-[#98a2b3]"> EGP</span></p>
          <RemoveCartButton item={item} />
        </div>
      </div>
    </article>
  );
}

function OrderSummary() {
  const { cart, count, status } = useCart();
  const subtotal = cart?.products.reduce((total, item) => total + item.price * item.count, 0) ?? 0;
  const total = cart?.totalCartPrice ?? 0;

  return (
    <aside className="overflow-hidden rounded-2xl border border-[#e8ebef] bg-white shadow-[0_1px_3px_rgba(16,24,40,.1)]">
      <div className="bg-gradient-to-r from-[#10a94f] to-[#12813f] px-6 py-4 text-white">
        <h2 className="flex items-center gap-3 text-lg font-semibold"><LockKeyhole className="size-5" aria-hidden="true" /> Order Summary</h2>
        <p className="mt-1 text-sm text-white/90">{count} {count === 1 ? "item" : "items"} in your cart</p>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#eefbf3] to-[#f3f4f6] px-4 py-4 text-[#078b43]">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#d9fae7]"><Truck className="size-5 text-[#0aad0a]" aria-hidden="true" /></span>
          <span><strong className="block text-sm">Free Shipping!</strong><span className="mt-0.5 block text-sm">You qualify for free delivery</span></span>
        </div>
        <dl className="mt-5 space-y-4 text-sm">
          <div className="flex justify-between gap-4 text-[#596579]"><dt>Subtotal</dt><dd className="font-medium text-[#172033]">{formatPrice(subtotal)} EGP</dd></div>
          <div className="flex justify-between gap-4 text-[#596579]"><dt>Shipping</dt><dd className="font-medium text-[#08a94f]">FREE</dd></div>
          <div className="flex items-baseline justify-between gap-4 border-t border-dashed border-[#dfe4ea] pt-4 text-[#172033]"><dt className="font-semibold">Total</dt><dd><strong className="text-2xl">{formatPrice(total)}</strong><span className="ml-1 text-xs text-[#98a2b3]">EGP</span></dd></div>
        </dl>
        <button className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#cbd3dd] text-sm font-medium text-[#596579] transition-colors hover:bg-[#f9fafb]" type="button"><Tag className="size-4" aria-hidden="true" /> Apply Promo Code</button>
        <Link aria-disabled={status !== "ready" || count === 0} className={`mt-5 flex h-14 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#10a94f] to-[#12813f] text-base font-semibold text-white shadow-[0_4px_8px_rgba(16,169,79,.2)] transition-opacity hover:opacity-95 ${(status !== "ready" || count === 0) ? "pointer-events-none opacity-55" : ""}`} href="/checkout"><LockKeyhole className="size-4" aria-hidden="true" /> Secure Checkout</Link>
        <div className="mt-6 flex items-center justify-center gap-4 text-xs text-[#667085]">
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="size-3.5 text-[#0aad0a]" aria-hidden="true" /> Secure Payment</span><span className="h-4 w-px bg-[#e1e5ea]" /><span className="inline-flex items-center gap-1.5"><Truck className="size-3.5 text-[#3182f6]" aria-hidden="true" /> Fast Delivery</span>
        </div>
        <Link className="mt-8 block text-center text-sm font-medium text-[#0aad0a] hover:text-[#078b08]" href="/products">← Continue Shopping</Link>
      </div>
    </aside>
  );
}

function CartLoading() {
  return <div aria-label="Loading cart" className="space-y-4">{[0, 1, 2].map((item) => <div className="h-48 animate-pulse rounded-2xl bg-white shadow-sm" key={item} />)}</div>;
}

export function CartPageContent() {
  const { cart, count, status, error, reload, clear, isClearing, isMutating } = useCart();
  const items = cart?.products ?? [];

  return (
    <main className="min-h-[60vh] bg-[#f9fafb]">
      <div className="freshcart-container py-6 sm:py-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-sm text-[#667085]"><Link className="hover:text-[#0aad0a]" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-[#172033]">Shopping Cart</span></nav>
        <header className="mb-8 flex items-center gap-3.5">
          <span className="grid size-12 place-items-center rounded-xl bg-[#10984c] text-white"><svg aria-hidden="true" className="size-7" fill="none" viewBox="0 0 24 24"><path d="M3 4h2l2.1 10.3a2 2 0 0 0 2 1.6h8.3a2 2 0 0 0 1.9-1.4L21 8H6M10 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm7 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.3" /></svg></span>
          <div><h1 className="text-2xl font-bold leading-tight text-[#111827] sm:text-[30px]">Shopping Cart</h1><p className="mt-1 text-sm text-[#667085]">{status === "loading" ? "Loading your cart…" : status === "error" ? "Cart could not be refreshed" : <>You have <strong className="text-[#0aad0a]">{count} items</strong> in your cart</>}</p></div>
        </header>

        {status === "error" ? (
          <section className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-[#edf0f3] bg-white px-5 py-12 text-center">
            <AlertCircle className="size-10 text-[#dc2626]" aria-hidden="true" /><h2 className="mt-3 text-lg font-semibold text-[#202b3c]">Couldn&apos;t load your cart</h2><p className="mt-2 max-w-lg text-sm text-[#667085]">{error}</p><button className="mt-5 rounded-lg bg-[#10a94f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b963f]" onClick={() => void reload()} type="button">Try again</button>
          </section>
        ) : null}

        {status === "loading" ? <CartLoading /> : null}

        {status === "ready" && items.length === 0 ? (
          <section className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-[#edf0f3] bg-white px-5 py-12 text-center shadow-sm">
            <span className="grid size-16 place-items-center rounded-full bg-[#effbf3] text-[#10a94f]"><Truck className="size-8" aria-hidden="true" /></span><h2 className="mt-4 text-xl font-semibold text-[#202b3c]">Your cart is empty</h2><p className="mt-2 text-sm text-[#667085]">Browse products and add your favorites to get started.</p><Link className="mt-5 rounded-lg bg-[#10a94f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b963f]" href="/products">Continue Shopping</Link>
          </section>
        ) : null}

        {status === "ready" && items.length > 0 ? (
          <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(360px,.98fr)] xl:gap-8">
            <div className="min-w-0">
              <div className="hidden space-y-4 md:block">{items.map((item) => <CartDesktopItem item={item} key={item._id} />)}</div>
              <div className="space-y-4 md:hidden">{items.map((item) => <CartMobileItem item={item} key={item._id} />)}</div>
              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#dfe4ea] pt-5">
                <Link className="inline-flex items-center gap-1 text-sm font-medium text-[#0aad0a] hover:text-[#078b08]" href="/products"><ArrowLeft className="size-4" aria-hidden="true" /> Continue Shopping</Link>
                <button className="inline-flex items-center gap-2 text-sm text-[#98a2b3] transition-colors hover:text-[#e03142] disabled:opacity-50" disabled={isMutating || isClearing} onClick={() => void clear()} type="button">{isClearing ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Trash2 className="size-4" aria-hidden="true" />} Clear all items</button>
              </div>
            </div>
            <div className="lg:sticky lg:top-6"><OrderSummary /></div>
          </div>
        ) : null}
      </div>
    </main>
  );
}
