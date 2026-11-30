import Link from "next/link";
import { ArrowRight, LockKeyhole, Package } from "lucide-react";
import { getAuthUserId, requireAuthUser } from "@/features/auth/session";
import { ordersService } from "@/features/orders/services/orders";
import { OrdersList } from "@/components/account/orders-list";

export default async function OrdersPage() {
  const user = await requireAuthUser("/account/orders");
  const userId = await getAuthUserId();
  let orders: unknown = null;
  let error: string | null = null;

  if (!userId) {
    error = "The authenticated session does not include a readable user ID. Sign in again to refresh your session.";
  } else {
    try {
      orders = await ordersService.getForUser(userId);
    } catch (requestError) {
      error = requestError instanceof Error ? requestError.message : "Unable to load your orders.";
    }
  }

  return (
    <main className="min-h-[60vh] bg-white pb-16">
      <div className="mx-auto max-w-[1320px] px-5 py-7 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-3 text-sm text-[#667085]"><Link href="/">Home</Link><span>/</span><span className="text-[#172033]">My Orders</span></nav>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4"><span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#19b957] to-[#0d9142] text-white shadow-lg"><Package className="size-7" /></span><div><h1 className="text-3xl font-bold text-[#111827]">My Orders</h1><p className="mt-1 text-sm text-[#667085]">Track and manage your orders{user.name ? `, ${user.name}` : ""}</p></div></div>
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-[#079a43]"><LockKeyhole className="size-4" />Continue Shopping<ArrowRight className="size-4" /></Link>
        </div>
        {error ? <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">{error}</div> : <OrdersList response={orders} />}
      </div>
    </main>
  );
}
