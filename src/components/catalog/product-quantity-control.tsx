"use client";

import { useState } from "react";
import { ShoppingCart, Zap } from "lucide-react";
import { CartAddButton } from "@/components/cart/cart-add-button";
import { useCart } from "@/features/cart/cart-provider";

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-EG", { maximumFractionDigits: 2 }).format(value);
}

export function ProductQuantityControl({
  unitPrice,
  maxQuantity,
  productId,
  productTitle,
}: {
  unitPrice: number;
  maxQuantity: number;
  productId: string;
  productTitle: string;
}) {
  const [quantity, setQuantity] = useState(1);
  const { cart, status } = useCart();
  const alreadyInCart = cart?.products.find((item) => item.product._id === productId)?.count ?? 0;
  const availableToAdd = Math.max(0, maxQuantity - alreadyInCart);
  const selectedQuantity = availableToAdd > 0 ? Math.min(quantity, availableToAdd) : 0;
  const canDecrease = selectedQuantity > 1;
  const canIncrease = selectedQuantity < availableToAdd;

  return (
    <>
      <div className="mt-4">
        <p className="mb-2 text-xs font-semibold text-[#465267]">Quantity</p>
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex h-10 items-center overflow-hidden rounded-md border border-[#dfe4ea] text-sm text-[#465267]">
            <button
              aria-label="Decrease quantity"
              className="grid h-full w-10 place-items-center hover:bg-[#f7f8fa] disabled:cursor-not-allowed disabled:opacity-40"
              disabled={!canDecrease}
              onClick={() => setQuantity(Math.max(1, selectedQuantity - 1))}
              type="button"
            >
              −
            </button>
            <span aria-live="polite" className="grid h-full w-10 place-items-center border-x border-[#e8ebef]">
              {selectedQuantity}
            </span>
            <button
              aria-label="Increase quantity"
              className="grid h-full w-10 place-items-center hover:bg-[#f7f8fa] disabled:cursor-not-allowed disabled:opacity-40"
              disabled={!canIncrease}
              onClick={() => setQuantity(Math.min(availableToAdd, selectedQuantity + 1))}
              type="button"
            >
              +
            </button>
          </div>
          <span className="text-[11px] text-[#778397]">
              {new Intl.NumberFormat("en-EG").format(availableToAdd)} available
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 rounded-md bg-[#f7f8fa] px-4 py-3">
        <span className="text-xs font-medium text-[#657186]">Total Price:</span>
        <span aria-live="polite" className="text-lg font-bold text-[#10a94f]">
          {formatPrice(unitPrice * selectedQuantity)} EGP
        </span>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <CartAddButton
          productId={productId}
          quantity={selectedQuantity}
          maxQuantity={maxQuantity}
          disabled={availableToAdd < 1 || status !== "ready"}
          label={`Add ${productTitle} to cart`}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#10a94f] px-4 text-xs font-semibold text-white shadow-[0_3px_7px_rgba(16,169,79,0.2)] transition-colors hover:bg-[#0b963f] disabled:cursor-not-allowed disabled:opacity-50 sm:h-11 sm:text-sm"
        >
          <ShoppingCart className="size-4" aria-hidden="true" /> Add to Cart
        </CartAddButton>
        <button className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#202b3c] disabled:cursor-not-allowed disabled:opacity-50 sm:h-11 sm:text-sm" disabled={maxQuantity <= 0} type="button">
          <Zap className="size-4" aria-hidden="true" /> Buy Now
        </button>
      </div>
    </>
  );
}
