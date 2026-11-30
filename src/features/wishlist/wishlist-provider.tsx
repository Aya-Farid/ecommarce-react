"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Product } from "@/features/catalog/types";
import { useAuth } from "@/components/auth/auth-provider";
import {
  addWishlistProductAction,
  getWishlistAction,
  removeWishlistProductAction,
} from "@/features/wishlist/actions/wishlist.actions";

type WishlistStatus = "loading" | "ready" | "error" | "signed-out";
type ToastMessage = { id: number; message: string; kind: "success" | "error" };
export type AppToastKind = ToastMessage["kind"];

interface WishlistContextValue {
  products: Product[];
  productIds: Set<string>;
  count: number;
  status: WishlistStatus;
  error: string | null;
  pendingIds: Set<string>;
  toasts: ToastMessage[];
  dismissToast: (id: number) => void;
  notify: (message: string, kind: AppToastKind) => void;
  toggleProduct: (product: Product) => Promise<void>;
  removeProduct: (product: Product) => Promise<void>;
  reload: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

function WishlistState({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<WishlistStatus>(user ? "loading" : "signed-out");
  const [error, setError] = useState<string | null>(null);
  const [pendingIds, setPendingIds] = useState<Set<string>>(() => new Set());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const inFlightIds = useRef(new Set<string>());
  const toastId = useRef(0);

  const redirectToLogin = useCallback(() => {
    const callbackUrl = encodeURIComponent(pathname || "/wishlist");
    router.push(`/login?callbackUrl=${callbackUrl}`);
  }, [pathname, router]);

  const load = useCallback(async () => {
    if (!user) {
      setProducts([]);
      setStatus("signed-out");
      setError(null);
      return;
    }

    setStatus("loading");
    setError(null);
    const result = await getWishlistAction();
    if (result.success) {
      setProducts(result.data);
      setStatus("ready");
      return;
    }

    setError(result.message);
    setStatus("error");
    if (result.unauthorized) redirectToLogin();
  }, [redirectToLogin, user]);

  useEffect(() => {
    if (!user?.email) return;
    let active = true;

    void getWishlistAction().then((result) => {
      if (!active) return;
      if (result.success) {
        setProducts(result.data);
        setStatus("ready");
      } else {
        setError(result.message);
        setStatus("error");
        if (result.unauthorized) router.push("/login?callbackUrl=%2Fwishlist");
      }
    });

    return () => {
      active = false;
    };
  }, [user?.email, router]);

  function notify(message: string, kind: AppToastKind) {
    const id = ++toastId.current;
    setToasts((current) => [...current, { id, message, kind }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 4000);
  }

  async function removeProduct(product: Product) {
    await mutateWishlist(product, true);
  }

  async function toggleProduct(product: Product) {
    if (!user) {
      redirectToLogin();
      return;
    }
    const exists = products.some((item) => item._id === product._id);
    await mutateWishlist(product, exists);
  }

  async function mutateWishlist(product: Product, remove: boolean) {
    if (!user) {
      redirectToLogin();
      return;
    }
    if (status !== "ready" || inFlightIds.current.has(product._id)) return;

    inFlightIds.current.add(product._id);
    setPendingIds((current) => new Set(current).add(product._id));
    let result;
    try {
      result = remove
        ? await removeWishlistProductAction(product._id)
        : await addWishlistProductAction(product._id);
    } catch {
      notify("Wishlist request failed. Please try again.", "error");
      result = null;
    } finally {
      inFlightIds.current.delete(product._id);
      setPendingIds((current) => {
        const next = new Set(current);
        next.delete(product._id);
        return next;
      });
    }

    if (!result) return;

    if (!result.success) {
      notify(result.message, "error");
      if (result.unauthorized) redirectToLogin();
      return;
    }

    setProducts((current) =>
      remove
        ? current.filter((item) => item._id !== product._id)
        : current.some((item) => item._id === product._id)
          ? current
          : [...current, product],
    );
    notify(result.message ?? (remove ? "Product removed successfully to your wishlist" : "Product added successfully to your wishlist"), "success");
  }

  const productIds = new Set(products.map((product) => product._id));

  return (
    <WishlistContext.Provider
      value={{
        products,
        productIds,
        count: products.length,
        status,
        error,
        pendingIds,
        toasts,
        notify,
        dismissToast: (id) => setToasts((current) => current.filter((toast) => toast.id !== id)),
        toggleProduct,
        removeProduct,
        reload: load,
      }}
    >
      {children}
      <div aria-live="polite" className="fixed right-4 top-4 z-[100] flex w-[min(22rem,calc(100vw-2rem))] flex-col gap-2">
        {toasts.map((toast) => (
          <div
            className={`flex items-start justify-between gap-3 rounded-lg border bg-white px-4 py-3 text-sm shadow-lg ${toast.kind === "success" ? "border-[#b8ebca] text-[#137a3a]" : "border-[#fecaca] text-[#b42318]"}`}
            key={toast.id}
            role={toast.kind === "error" ? "alert" : "status"}
          >
            <span>{toast.message}</span>
            <button aria-label="Dismiss notification" className="font-semibold opacity-70 hover:opacity-100" onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))} type="button">×</button>
          </div>
        ))}
      </div>
    </WishlistContext.Provider>
  );
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  return <WishlistState key={user?.email ?? "signed-out"}>{children}</WishlistState>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider");
  return context;
}
