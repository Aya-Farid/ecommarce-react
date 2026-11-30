"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, BadgeCheck, Banknote, CreditCard, Info, LoaderCircle, MapPin, PackageCheck, ShoppingBag, Truck } from "lucide-react";
import { useCart } from "@/features/cart/cart-provider";
import { useWishlist } from "@/features/wishlist/wishlist-provider";
import { createCashOrderAction, createCheckoutAction } from "@/features/checkout/actions/checkout.actions";

const money = (value: number) => new Intl.NumberFormat("en-EG", { maximumFractionDigits: 0 }).format(value);

export function CheckoutContent() {
  const { cart, status, error, reload } = useCart();
  const { notify } = useWishlist();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<"details" | "phone" | "city", string>>>({});
  const [checkoutNotice, setCheckoutNotice] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "online">("cash");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("origin", window.location.origin);
    setPending(true);
    setFieldErrors({});
    setCheckoutNotice("");
    try {
      const result = paymentMethod === "cash"
        ? await createCashOrderAction(formData)
        : await createCheckoutAction(formData);
      if (!result.success) {
        setFieldErrors(result.fieldErrors ?? {});
        notify(result.message, "error");
        if (result.unauthorized) router.push("/login?callbackUrl=%2Fcheckout");
        return;
      }
      if (paymentMethod === "cash") {
        notify(result.message, "success");
        if (!("cartRefreshSucceeded" in result) || !result.cartRefreshSucceeded || !result.ordersRefreshSucceeded) {
          notify("The order was submitted, but refreshing some order data failed. The Orders page will try again.", "error");
        }
        await reload();
        router.push("/account/orders");
      } else {
        setCheckoutNotice(result.message);
      }
    } catch {
      notify("Unable to start checkout. Please try again.", "error");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="min-h-[60vh] bg-[#f8fafb] pb-16">
      <div className="mx-auto max-w-[1320px] px-5 py-7 sm:px-8 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-3 text-sm text-[#667085]"><Link href="/">Home</Link><span>/</span><Link href="/cart">Cart</Link><span>/</span><span className="text-[#111827]">Checkout</span></nav>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><div className="flex items-center gap-3"><span className="grid size-12 place-items-center rounded-xl bg-[#13a64b] text-white shadow-md"><ShoppingBag className="size-6" /></span><h1 className="text-3xl font-bold tracking-tight text-[#111827]">Complete Your Order</h1></div><p className="mt-2 text-[#667085]">Review your items and complete your purchase</p></div>
          <Link href="/cart" className="inline-flex items-center gap-2 text-sm font-medium text-[#0a9f45]"><ArrowLeft className="size-4" />Back to Cart</Link>
        </div>

        {status === "loading" ? <div className="rounded-2xl border bg-white p-10 text-center text-[#667085]">Loading your cart…</div>
          : status === "error" ? <div className="rounded-2xl border border-red-200 bg-white p-8 text-center"><p className="text-red-700">{error ?? "Unable to load your cart."}</p><button onClick={() => void reload()} className="mt-4 rounded-lg bg-[#13a64b] px-5 py-2 text-white">Try again</button></div>
          : !cart || cart.products.length === 0 ? <div className="rounded-2xl border bg-white p-10 text-center"><p className="text-lg font-semibold">Your cart is empty</p><Link href="/products" className="mt-4 inline-flex rounded-lg bg-[#13a64b] px-5 py-3 font-semibold text-white">Continue Shopping</Link></div>
          : <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
            <div className="space-y-5">
              <section className="overflow-hidden rounded-2xl border border-[#e7eaee] bg-white shadow-sm">
                <div className="bg-gradient-to-r from-[#13a64b] to-[#137d3d] px-6 py-4 text-white"><h2 className="flex items-center gap-2 text-lg font-bold"><MapPin className="size-5" />Shipping Address</h2><p className="mt-1 text-sm text-white/90">Where should we deliver your order?</p></div>
                <form id="checkout-form" onSubmit={submit} className="space-y-5 p-6">
                  <div className="flex gap-3 rounded-xl border border-[#c9f3d6] bg-[#effcf4] p-4 text-sm text-[#087b37]"><Info className="mt-0.5 size-5 shrink-0" /><p>Enter the delivery city, street address, and phone number for this order.</p></div>
                  <Field label="City" name="city" placeholder="e.g. Cairo, Alexandria, Giza" error={fieldErrors.city} />
                  <Field label="Street Address" name="details" placeholder="Street name, building number, floor, apartment…" error={fieldErrors.details} multiline />
                  <Field label="Phone Number" name="phone" placeholder="01xxxxxxxxx" error={fieldErrors.phone} inputMode="tel" />
                </form>
              </section>
              <section className="overflow-hidden rounded-2xl border border-[#e7eaee] bg-white shadow-sm">
                <div className="bg-gradient-to-r from-[#13a64b] to-[#137d3d] px-6 py-4 text-white"><h2 className="flex items-center gap-2 text-lg font-bold"><CreditCard className="size-5" />Payment Method</h2><p className="mt-1 text-sm text-white/90">Choose how you&apos;d like to pay</p></div>
                <div className="space-y-4 p-6">
                  <label className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition ${paymentMethod === "cash" ? "border-[#13b955] bg-gradient-to-r from-[#effcf4] to-[#f7f8f8]" : "border-[#dfe3e8] bg-white"}`}>
                    <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${paymentMethod === "cash" ? "bg-[#13b955] text-white" : "bg-[#f0f2f4] text-[#98a2b3]"}`}><Banknote className="size-6" /></span>
                    <span className="min-w-0 flex-1"><span className={`block font-semibold ${paymentMethod === "cash" ? "text-[#087b37]" : "text-[#344054]"}`}>Cash on Delivery</span><span className="mt-1 block text-sm text-[#667085]">Pay when your order arrives at your doorstep</span></span>
                    <input aria-label="Cash on Delivery" checked={paymentMethod === "cash"} className="size-6 accent-[#13a64b]" name="payment-method" onChange={() => setPaymentMethod("cash")} type="radio" />
                  </label>
                  <label className={`flex cursor-pointer items-center gap-4 rounded-xl border-2 p-4 transition ${paymentMethod === "online" ? "border-[#13b955] bg-gradient-to-r from-[#effcf4] to-[#f7f8f8]" : "border-[#dfe3e8] bg-white"}`}>
                    <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${paymentMethod === "online" ? "bg-[#13b955] text-white" : "bg-[#f0f2f4] text-[#98a2b3]"}`}><CreditCard className="size-6" /></span>
                    <span className="min-w-0 flex-1"><span className={`block font-semibold ${paymentMethod === "online" ? "text-[#087b37]" : "text-[#172033]"}`}>Pay Online</span><span className="mt-1 block text-sm text-[#667085]">Secure payment with Credit/Debit Card via Stripe</span><span aria-label="Accepted cards" className="mt-2 flex items-center gap-1.5 text-[9px] font-bold"><span className="rounded-sm bg-[#1769aa] px-1.5 py-0.5 text-white">VISA</span><span className="flex items-center rounded-sm bg-white px-1 py-0.5"><i className="size-2.5 rounded-full bg-[#eb001b]" /><i className="-ml-1 size-2.5 rounded-full bg-[#f79e1b]" /></span><span className="rounded-sm bg-[#1769aa] px-1 py-0.5 text-white">AMEX</span></span></span>
                    <input aria-label="Pay Online" checked={paymentMethod === "online"} className="size-6 accent-[#13a64b]" name="payment-method" onChange={() => setPaymentMethod("online")} type="radio" />
                  </label>
                  <div className="flex gap-3 rounded-xl border border-[#c9f3d6] bg-gradient-to-r from-[#effcf4] to-[#f7f8f8] p-4 text-sm text-[#087b37]"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#dcfce8]"><BadgeCheck className="size-5" /></span><div><p className="font-medium">Secure &amp; Encrypted</p><p className="text-xs">Your payment info is protected with secure encryption.</p></div></div>
                </div>
              </section>
            </div>

            <aside className="overflow-hidden rounded-2xl border border-[#e7eaee] bg-white shadow-sm lg:sticky lg:top-6">
              <div className="bg-gradient-to-r from-[#13a64b] to-[#137d3d] px-6 py-4 text-white"><h2 className="flex items-center gap-2 text-lg font-bold"><PackageCheck className="size-5" />Order Summary</h2><p className="mt-1 text-sm text-white/90">{cart.products.length} {cart.products.length === 1 ? "item" : "items"}</p></div>
              <div className="p-5">
                <div className="mb-5 max-h-72 space-y-3 overflow-y-auto pr-1">
                  {cart.products.map((item) => <div key={item._id} className="flex items-center gap-3 rounded-xl bg-[#f8f9fa] p-3">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-[#eef0f2] bg-white">{item.product.imageCover ? <Image src={item.product.imageCover} alt={item.product.title} fill sizes="56px" className="object-contain p-1" unoptimized /> : null}</div>
                    <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-[#172033]">{item.product.title}</p><p className="text-xs text-[#667085]">{item.count} × {money(item.price)} EGP</p></div><strong className="text-sm text-[#172033]">{money(item.count * item.price)}</strong>
                  </div>)}
                </div>
                <div className="border-t border-dashed pt-4"><div className="flex justify-between text-sm text-[#667085]"><span>Order Total</span><span>{money(cart.totalCartPrice)} EGP</span></div><div className="mt-4 flex items-baseline justify-between border-t pt-4 font-bold text-[#111827]"><span>Total</span><span className="text-2xl text-[#13a64b]">{money(cart.totalCartPrice)} <small className="text-sm font-normal text-[#667085]">EGP</small></span></div></div>
                {checkoutNotice ? <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" role="status">{checkoutNotice} Please provide the documented response field so the payment redirect can be completed.</p> : null}
                <button form="checkout-form" type="submit" disabled={pending} className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#13a64b] to-[#137d3d] font-semibold text-white shadow-md transition hover:brightness-105 disabled:cursor-wait disabled:opacity-70">{pending ? <><LoaderCircle className="size-5 animate-spin" />{paymentMethod === "cash" ? "Placing order…" : "Starting checkout…"}</> : paymentMethod === "cash" ? <><ShoppingBag className="size-5" />Place Order</> : <><CreditCard className="size-5" />Continue to Payment</>}</button>
                <div className="mt-4 flex items-center justify-center gap-4 border-t pt-4 text-xs text-[#667085]"><span className="flex items-center gap-1"><BadgeCheck className="size-4 text-emerald-500" />Secure</span><span className="flex items-center gap-1"><Truck className="size-4 text-blue-500" />Delivery</span></div>
              </div>
            </aside>
          </div>}
      </div>
    </main>
  );
}

function Field({ label, name, placeholder, error, multiline = false, inputMode }: { label: string; name: "city" | "details" | "phone"; placeholder: string; error?: string; multiline?: boolean; inputMode?: "tel" }) {
  const classes = "w-full rounded-xl border border-[#d9dee5] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#98a2b3] focus:border-[#13a64b] focus:ring-2 focus:ring-[#13a64b]/10";
  return <label className="block space-y-2 text-sm font-medium text-[#344054]">{label}<span className="text-red-500"> *</span>{multiline ? <textarea className={`${classes} min-h-24 resize-y`} name={name} placeholder={placeholder} required /> : <input className={classes} name={name} placeholder={placeholder} required inputMode={inputMode} />}{error ? <span className="block text-xs font-normal text-red-600">{error}</span> : null}</label>;
}
