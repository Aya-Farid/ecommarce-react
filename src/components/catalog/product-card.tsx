import Image from "next/image";
import Link from "next/link";
import { ArrowLeftRight, Eye, Plus, Star } from "lucide-react";
import type { Product } from "@/features/catalog/types";
import { WishlistToggle } from "@/components/catalog/wishlist-toggle";
import { CartAddButton } from "@/components/cart/cart-add-button";

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 }).format(value);
}

function getDiscount(product: Product) {
  if (
    product.priceAfterDiscount === undefined ||
    product.priceAfterDiscount >= product.price ||
    product.price <= 0
  ) return null;

  return Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100);
}

export function ProductCard({ product }: { product: Product }) {
  const discount = getDiscount(product);
  const currentPrice = product.priceAfterDiscount ?? product.price;

  return (
    <article className="group relative flex min-w-0 flex-col overflow-hidden rounded-[8px] border border-[#e8ebef] bg-white transition-shadow duration-200 hover:shadow-[0_8px_22px_rgba(16,24,40,0.09)]">
      <div className="relative h-[210px] w-full shrink-0 bg-white sm:h-[228px] xl:h-[240px]">
        <Link href={`/products/${product.id}`} className="absolute inset-0" aria-label={`View ${product.title}`}>
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 176px"
            className="object-contain"
          />
        </Link>

        {discount ? (
          <span className="absolute left-2 top-2 rounded-[3px] bg-[#ff3446] px-1.5 py-1 text-[9px] font-semibold leading-none text-white">
            -{discount}%
          </span>
        ) : null}

        <div className="absolute right-2 top-2 flex flex-col gap-1.5">
          <WishlistToggle product={product} className="grid size-[30px] place-items-center rounded-full border border-[#edf0f3] bg-white/95 shadow-sm transition-colors" />
          <button aria-label={`Compare ${product.title}`} className="grid size-[30px] place-items-center rounded-full border border-[#edf0f3] bg-white/95 text-[#273447] shadow-sm transition-colors hover:text-[#0aad0a]" type="button">
            <ArrowLeftRight className="size-[15px]" aria-hidden="true" />
          </button>
          <Link aria-label={`Quick view ${product.title}`} className="grid size-[30px] place-items-center rounded-full border border-[#edf0f3] bg-white/95 text-[#273447] shadow-sm transition-colors hover:text-[#0aad0a]" href={`/products/${product.id}`}>
            <Eye className="size-[15px]" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-2 sm:px-4">
        <p className="truncate text-[11px] leading-5 text-[#7c8797] sm:text-xs">{product.category.name}</p>
        <Link href={`/products/${product.id}`} className="mt-0.5 line-clamp-2 text-[13px] font-medium leading-[1.4] text-[#202b3c] hover:text-[#00a85a] sm:text-sm">
          {product.title}
        </Link>
        <div className="mt-1.5 flex items-center gap-1.5" aria-label={`Rated ${product.ratingsAverage} out of 5 from ${product.ratingsQuantity} reviews`}>
          <span className="flex items-center gap-[1px] text-[#ffbd00]" aria-hidden="true">
            {Array.from({ length: 5 }, (_, index) => (
              <Star className={`size-3.5 ${index < Math.round(product.ratingsAverage) ? "fill-current" : ""}`} key={index} />
            ))}
          </span>
          <span className="text-[10px] text-[#687589] sm:text-[11px]">{product.ratingsAverage.toFixed(1)} ({product.ratingsQuantity})</span>
        </div>
        <div className="mt-auto flex min-h-9 items-end justify-between gap-2 pt-2">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className={`text-[13px] font-bold sm:text-sm ${discount ? "text-[#00a85a]" : "text-[#202b3c]"}`}>
              {formatPrice(currentPrice)} EGP
            </span>
            {discount ? <span className="text-[10px] text-[#7c8797] line-through sm:text-[11px]">{formatPrice(product.price)} EGP</span> : null}
          </div>
          <CartAddButton productId={product._id} maxQuantity={product.quantity} label={`Add ${product.title} to cart`} disabled={product.quantity <= 0} className="grid size-[38px] shrink-0 place-items-center rounded-full bg-[#10a94f] text-white shadow-[0_3px_7px_rgba(16,169,79,0.2)] transition-transform hover:scale-105">
            <Plus className="size-[19px]" strokeWidth={2.5} aria-hidden="true" />
          </CartAddButton>
        </div>
      </div>
    </article>
  );
}
