"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth/auth-provider";
import { useWishlist } from "@/features/wishlist/wishlist-provider";
import type { CartData, CartResponse } from "@/features/cart/types";
import {
  addCartItemAction,
  clearCartAction,
  getCartAction,
  removeCartItemAction,
  updateCartQuantityAction,
} from "@/features/cart/actions/cart.actions";

type CartStatus = "loading" | "ready" | "error" | "signed-out";
type CartMutation = Awaited<ReturnType<typeof addCartItemAction>>;
interface CartContextValue {
  cart: CartData | null;
  count: number;
  status: CartStatus;
  error: string | null;
  pendingIds: Set<string>;
  isMutating: boolean;
  isClearing: boolean;
  addProduct: (productId: string, quantity?: number, maxQuantity?: number) => Promise<boolean>;
  updateQuantity: (productId: string, count: number) => Promise<void>;
  removeProduct: (productId: string) => Promise<void>;
  clear: () => Promise<void>;
  reload: () => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

function getResponseMessage(response: unknown) {
  if (typeof response === "object" && response !== null && "message" in response && typeof response.message === "string") {
    return response.message;
  }
  return undefined;
}

function findCartItem(cart: CartData | null, productId: string) {
  return cart?.products.find((item) => item.product._id === productId);
}

function CartState({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { notify } = useWishlist();
  const router = useRouter();
  const pathname = usePathname();
  const [cartResponse, setCartResponse] = useState<CartResponse | null>(null);
  const [status, setStatus] = useState<CartStatus>(user ? "loading" : "signed-out");
  const [error, setError] = useState<string | null>(null);
  const [pendingIds, setPendingIds] = useState<Set<string>>(() => new Set());
  const [isMutating, setIsMutating] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const inFlightIds = useRef(new Set<string>());
  const mutationInFlight = useRef(false);

  const redirectToLogin = useCallback(() => {
    const callbackUrl = encodeURIComponent(pathname || "/cart");
    router.push(`/login?callbackUrl=${callbackUrl}`);
  }, [pathname, router]);

  const applyCartResult = useCallback((result: Awaited<ReturnType<typeof getCartAction>>) => {
    if (result.success) {
      setCartResponse(result.data);
      setStatus("ready");
      setError(null);
      return true;
    }
    setError(result.message);
    setStatus("error");
    return false;
  }, []);

  useEffect(() => {
    if (!user?.email) return;
    let active = true;

    void getCartAction().then((result) => {
      if (!active) return;
      applyCartResult(result);
      if (!result.success && result.unauthorized) router.push("/login?callbackUrl=%2Fcart");
    });

    return () => {
      active = false;
    };
  }, [applyCartResult, router, user?.email]);

  const reload = useCallback(async () => {
    if (!user) return;
    setStatus("loading");
    setError(null);
    const result = await getCartAction();
    applyCartResult(result);
    if (!result.success && result.unauthorized) redirectToLogin();
  }, [applyCartResult, redirectToLogin, user]);

  async function synchronizeMutation(
    lockId: string,
    request: () => Promise<CartMutation>,
    didApply: (before: CartData | null, after: CartData) => boolean,
    successFallback: string,
  ): Promise<boolean> {
    if (!user) {
      redirectToLogin();
      return false;
    }
    if (status !== "ready" || inFlightIds.current.has(lockId) || mutationInFlight.current) return false;

    const before = cartResponse?.data ?? null;
    mutationInFlight.current = true;
    setIsMutating(true);
    inFlightIds.current.add(lockId);
    setPendingIds((current) => new Set(current).add(lockId));
    let mutation: CartMutation;
    try {
      mutation = await request();
    } catch {
      mutation = { success: false, message: "The cart request failed. Please try again." };
    }

    try {
      const refreshed = await getCartAction();
      const refreshedSuccessfully = applyCartResult(refreshed);
      if (!mutation.success) {
        notify(mutation.message, "error");
        if (mutation.unauthorized) redirectToLogin();
        return false;
      }
      if (!refreshedSuccessfully || !refreshed.success) {
        if (!refreshed.success && refreshed.unauthorized) redirectToLogin();
        notify("The cart was updated by the server, but its latest state could not be confirmed.", "error");
        return false;
      }
      if (!didApply(before, refreshed.data.data)) {
        notify("The server response did not match the latest cart. The displayed cart shows the data returned by the API.", "error");
        return false;
      }
      notify(getResponseMessage(mutation.data) ?? successFallback, "success");
      return true;
    } finally {
      mutationInFlight.current = false;
      setIsMutating(false);
      inFlightIds.current.delete(lockId);
      setPendingIds((current) => {
        const next = new Set(current);
        next.delete(lockId);
        return next;
      });
    }
  }

  async function addProduct(productId: string, quantity = 1, maxQuantity?: number): Promise<boolean> {
    if (!Number.isInteger(quantity) || quantity < 1) return false;
    const beforeCount = findCartItem(cartResponse?.data ?? null, productId)?.count ?? 0;
    if (maxQuantity !== undefined && beforeCount + quantity > maxQuantity) {
      notify("The requested quantity is higher than the available stock.", "error");
      return false;
    }
    return synchronizeMutation(
      productId,
      async () => {
        const added = await addCartItemAction(productId);
        if (!added.success || quantity === 1) return added;
        return updateCartQuantityAction(productId, beforeCount + quantity);
      },
      (before, after) => (findCartItem(after, productId)?.count ?? 0) === (findCartItem(before, productId)?.count ?? beforeCount) + quantity,
      "Product added to your cart.",
    );
  }

  async function updateQuantity(productId: string, count: number) {
    if (count < 1 || !Number.isInteger(count)) return;
    await synchronizeMutation(
      productId,
      () => updateCartQuantityAction(productId, count),
      (_before, after) => findCartItem(after, productId)?.count === count,
      "Cart quantity updated.",
    );
  }

  async function removeProduct(productId: string) {
    await synchronizeMutation(
      productId,
      () => removeCartItemAction(productId),
      (_before, after) => !findCartItem(after, productId),
      "Product removed from your cart.",
    );
  }

  async function clear() {
    if (!user) {
      redirectToLogin();
      return;
    }
    if (status !== "ready" || mutationInFlight.current || inFlightIds.current.size > 0) return;

    const before = cartResponse?.data ?? null;
    mutationInFlight.current = true;
    setIsMutating(true);
    setIsClearing(true);
    try {
      const mutation = await clearCartAction();
      const refreshed = await getCartAction();
      const refreshedSuccessfully = applyCartResult(refreshed);

      if (!mutation.success) {
        notify(mutation.message, "error");
        if (mutation.unauthorized) redirectToLogin();
      } else if (!refreshedSuccessfully || !refreshed.success) {
        if (!refreshed.success && refreshed.unauthorized) redirectToLogin();
        notify("The clear request was sent, but the latest cart state could not be confirmed.", "error");
      } else if (refreshed.data.data.products.length === 0) {
        notify(getResponseMessage(mutation.data) ?? "Your cart is clear.", "success");
      } else {
        notify("The server response said success, but the latest cart still contains items.", "error");
      }
    } catch {
      notify("Unable to clear your cart. Please try again.", "error");
      if (before) applyCartResult(await getCartAction());
    } finally {
      mutationInFlight.current = false;
      setIsMutating(false);
      setIsClearing(false);
    }
  }

  const cart = cartResponse?.data ?? null;

  return (
    <CartContext.Provider
      value={{
        cart,
        count: cartResponse?.numOfCartItems ?? 0,
        status,
        error,
        pendingIds,
        isMutating,
        isClearing,
        addProduct,
        updateQuantity,
        removeProduct,
        clear,
        reload,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  return <CartState key={user?.email ?? "signed-out"}>{children}</CartState>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
