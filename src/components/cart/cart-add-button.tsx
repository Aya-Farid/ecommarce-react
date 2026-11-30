"use client";

import { useState, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { useCart } from "@/features/cart/cart-provider";

export function CartAddButton({
  productId,
  className,
  children,
  label = "Add to cart",
  disabled = false,
  quantity = 1,
  maxQuantity,
  onSuccess,
}: {
  productId: string;
  className: string;
  children?: ReactNode;
  label?: string;
  disabled?: boolean;
  quantity?: number;
  maxQuantity?: number;
  onSuccess?: () => void | Promise<void>;
}) {
  const [isFollowingUp, setIsFollowingUp] = useState(false);
  const { status, cart, pendingIds, isMutating, addProduct } = useCart();
  const pending = pendingIds.has(productId);
  const waitingForCart = status === "loading" || status === "error";
  const alreadyInCart = cart?.products.find((item) => item.product._id === productId)?.count ?? 0;
  const outOfStock = maxQuantity !== undefined && alreadyInCart >= maxQuantity;

  return (
    <button
      aria-label={label}
      className={`${className} disabled:cursor-not-allowed disabled:opacity-60`}
      disabled={pending || isMutating || isFollowingUp || waitingForCart || disabled || outOfStock}
      onClick={async () => {
        const added = await addProduct(productId, quantity, maxQuantity);
        if (!added || !onSuccess) return;
        setIsFollowingUp(true);
        try {
          await onSuccess();
        } finally {
          setIsFollowingUp(false);
        }
      }}
      type="button"
    >
      {pending || isFollowingUp ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : children}
    </button>
  );
}
