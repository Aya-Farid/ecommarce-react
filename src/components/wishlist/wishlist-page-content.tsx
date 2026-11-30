"use client";

import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Heart, LoaderCircle, ShoppingCart, Trash2 } from "lucide-react";
import type { Product } from "@/features/catalog/types";
import { useWishlist } from "@/features/wishlist/wishlist-provider";
import { CartAddButton } from "@/components/cart/cart-add-button";

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 }).format(value);
}

function ProductImage({ product }: { product: Product }) {
  return (
    <Link aria-label={`View ${product.title}`} className="relative grid size-20 shrink-0 place-items-center overflow-hidden rounded-xl border border-[#eef0f2] bg-[#f8f9fa] p-2" href={`/products/${product.id}`}>
      <Image alt={product.title} className="object-contain" fill sizes="80px" src={product.imageCover} />
    </Link>
  );
}

function StockBadge({ product }: { product: Product }) {
  const inStock = product.quantity > 0;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs ${inStock ? "bg-[#effbf3] text-[#078b43]" : "bg-[#fff1f1] text-[#b42318]"}`}>
      <span className={`size-1.5 rounded-full ${inStock ? "bg-[#10c76f]" : "bg-[#dc2626]"}`} />
      {inStock ? "In Stock" : "Out of Stock"}
    </span>
  );
}

function AddToCartButton({ product }: { product: Product }) {
  const { removeProduct } = useWishlist();

  return (
    <CartAddButton productId={product._id} maxQuantity={product.quantity} onSuccess={() => removeProduct(product)} label={`Add ${product.title} to cart`} disabled={product.quantity <= 0} className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#10a94f] px-3 text-sm font-medium text-white transition-colors hover:bg-[#0b963f] disabled:cursor-not-allowed disabled:opacity-50 md:w-auto md:min-w-32">
      <ShoppingCart className="size-4" aria-hidden="true" /> Add to Cart
    </CartAddButton>
  );
}

function RemoveButton({ product }: { product: Product }) {
  const { pendingIds, removeProduct } = useWishlist();
  const pending = pendingIds.has(product._id);

  return (
    <button
      aria-label={`Remove ${product.title} from wishlist`}
      className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#e2e6eb] text-[#98a2b3] transition-colors hover:border-[#f2b8bd] hover:bg-[#fff4f4] hover:text-[#e03142] disabled:opacity-50"
      disabled={pending}
      onClick={() => void removeProduct(product)}
      type="button"
    >
      {pending ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Trash2 className="size-4" aria-hidden="true" />}
    </button>
  );
}

function WishlistMobileItem({ product }: { product: Product }) {
  const currentPrice = product.priceAfterDiscount ?? product.price;
  return (
    <article className="border-b border-[#edf0f3] p-4 last:border-b-0">
      <div className="flex items-start gap-4">
        <ProductImage product={product} />
        <div className="min-w-0 flex-1 pt-1">
          <Link className="line-clamp-2 text-base font-medium leading-6 text-[#172033] hover:text-[#0aad0a]" href={`/products/${product.id}`}>{product.title}</Link>
          <p className="mt-1 text-sm text-[#98a2b3]">{product.category.name}</p>
        </div>
      </div>
      <div className="mt-4 flex items-baseline gap-2 text-sm">
        <span className="text-[#667085]">Price:</span>
        <strong className="text-[#172033]">{formatPrice(currentPrice)} EGP</strong>
        {currentPrice < product.price ? <span className="text-xs text-[#98a2b3] line-through">{formatPrice(product.price)} EGP</span> : null}
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm text-[#667085]">Status: <StockBadge product={product} /></div>
      <div className="mt-4 flex gap-2">
        <AddToCartButton product={product} />
        <RemoveButton product={product} />
      </div>
    </article>
  );
}

function WishlistDesktopItem({ product }: { product: Product }) {
  const currentPrice = product.priceAfterDiscount ?? product.price;
  return (
    <div className="grid min-h-[120px] grid-cols-[minmax(0,1fr)_210px_180px_220px] items-center gap-4 border-t border-[#edf0f3] px-6 py-4">
      <div className="flex min-w-0 items-center gap-4">
        <ProductImage product={product} />
        <div className="min-w-0">
          <Link className="line-clamp-2 text-sm font-medium leading-6 text-[#172033] hover:text-[#0aad0a]" href={`/products/${product.id}`}>{product.title}</Link>
          <p className="mt-1 text-sm text-[#98a2b3]">{product.category.name}</p>
        </div>
      </div>
      <div className="text-sm font-semibold text-[#172033]">
        {formatPrice(currentPrice)} EGP
        {currentPrice < product.price ? <span className="mt-1 block text-xs font-normal text-[#98a2b3] line-through">{formatPrice(product.price)} EGP</span> : null}
      </div>
      <div><StockBadge product={product} /></div>
      <div className="flex items-center justify-end gap-2">
        <AddToCartButton product={product} />
        <RemoveButton product={product} />
      </div>
    </div>
  );
}

function WishlistSkeleton() {
  return (
    <div aria-label="Loading wishlist" className="divide-y divide-[#edf0f3]">
      {Array.from({ length: 3 }, (_, index) => (
        <div className="flex animate-pulse items-center gap-4 p-5" key={index}>
          <span className="size-20 rounded-xl bg-[#f1f3f5]" />
          <span className="h-4 w-1/3 rounded bg-[#f1f3f5]" />
          <span className="ml-auto h-8 w-28 rounded bg-[#f1f3f5]" />
        </div>
      ))}
    </div>
  );
}

export function WishlistPageContent() {
  const { products, count, status, error, reload } = useWishlist();

  return (
    <>
      <section className="border-b border-[#edf0f3] bg-white">
        <div className="freshcart-container py-6 sm:py-7">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-sm text-[#667085]">
            <Link className="hover:text-[#0aad0a]" href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-[#172033]">Wishlist</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="grid size-12 place-items-center rounded-xl bg-[#fff0f1] text-[#ff3048]"><Heart className="size-6 fill-current" aria-hidden="true" /></span>
            <div>
              <h1 className="text-2xl font-bold leading-tight text-[#111827]">My Wishlist</h1>
              <p className="mt-1 text-sm text-[#667085]">{status === "loading" ? "Loading saved items…" : `${count} ${count === 1 ? "item" : "items"} saved`}</p>
            </div>
          </div>
        </div>
      </section>

      <main className="min-h-[60vh] bg-[#fcfdfd]">
        <div className="freshcart-container py-8 sm:py-9">
          <section aria-label="Wishlist products" className="overflow-hidden rounded-2xl border border-[#edf0f3] bg-white">
            {status === "loading" ? <WishlistSkeleton /> : null}
            {status === "error" ? (
              <div className="flex flex-col items-center px-5 py-16 text-center">
                <AlertCircle className="size-10 text-[#dc2626]" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-semibold text-[#202b3c]">Couldn&apos;t load your wishlist</h2>
                <p className="mt-2 max-w-lg text-sm text-[#667085]">{error}</p>
                <button className="mt-5 rounded-lg bg-[#10a94f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b963f]" onClick={() => void reload()} type="button">Try again</button>
              </div>
            ) : null}
            {status === "ready" && products.length === 0 ? (
              <div className="flex flex-col items-center px-5 py-16 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-[#fff0f1] text-[#ff3048]"><Heart className="size-8" aria-hidden="true" /></span>
                <h2 className="mt-4 text-xl font-semibold text-[#202b3c]">Your wishlist is empty</h2>
                <p className="mt-2 text-sm text-[#667085]">Save products you like and find them here later.</p>
                <Link className="mt-5 rounded-lg bg-[#10a94f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b963f]" href="/products">Browse Products</Link>
              </div>
            ) : null}
            {status === "ready" && products.length > 0 ? (
              <>
                <div className="hidden h-[52px] grid-cols-[minmax(0,1fr)_210px_180px_220px] items-center gap-4 bg-[#f9fafb] px-6 text-sm text-[#667085] md:grid">
                  <span>Product</span><span>Price</span><span>Status</span><span className="text-right">Actions</span>
                </div>
                <div className="hidden md:block">{products.map((product) => <WishlistDesktopItem key={product._id} product={product} />)}</div>
                <div className="md:hidden">{products.map((product) => <WishlistMobileItem key={product._id} product={product} />)}</div>
              </>
            ) : null}
          </section>
          <Link className="mt-7 inline-flex items-center gap-1 text-sm text-[#667085] hover:text-[#0aad0a]" href="/products"><ArrowLeft className="size-4" aria-hidden="true" /> Continue Shopping</Link>
        </div>
      </main>
    </>
  );
}
