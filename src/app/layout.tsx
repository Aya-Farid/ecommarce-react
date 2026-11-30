import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import "./globals.css";
import { AuthProvider } from "@/components/auth/auth-provider";
import { getAuthUser } from "@/features/auth/session";
import { WishlistProvider } from "@/features/wishlist/wishlist-provider";
import { CartProvider } from "@/features/cart/cart-provider";

export const metadata: Metadata = {
  title: "FreshCart | Online Grocery Store",
  description: "Fresh groceries delivered to your door.",
};

async function AuthSession({ children }: { children: ReactNode }) {
  const initialUser = await getAuthUser();
  return (
    <AuthProvider initialUser={initialUser}>
      <WishlistProvider>
        <CartProvider>{children}</CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Suspense fallback={null}>
          <AuthSession>{children}</AuthSession>
        </Suspense>
      </body>
    </html>
  );
}
