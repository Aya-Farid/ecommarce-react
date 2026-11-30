import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function PromotionalBanners() {
  return (
    <section aria-label="Current promotions" className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
      <article className="relative isolate min-h-[250px] overflow-hidden rounded-xl bg-[linear-gradient(115deg,#00ae73_0%,#00845c_100%)] p-6 text-white sm:min-h-[280px] sm:p-8 xl:min-h-[300px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25 [background:repeating-linear-gradient(155deg,transparent_0_62px,rgba(255,255,255,.14)_63px_122px)]" />
        <span aria-hidden="true" className="absolute -right-7 -top-12 -z-10 size-32 rounded-full bg-[#50e3b4]/30" />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium">
          <span aria-hidden="true">🔥</span> Deal of the Day
        </span>
        <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] sm:text-[28px]">Fresh Organic Fruits</h3>
        <p className="mt-2 text-sm text-white/90">Get up to 40% off on selected organic fruits</p>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <strong className="text-2xl font-bold">40% OFF</strong>
          <span className="text-xs">Use code: <strong>ORGANIC40</strong></span>
        </div>
        <Link href="/products" className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#07885d] transition-transform hover:translate-y-[-1px]">
          Shop Now <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </article>

      <article className="relative isolate min-h-[250px] overflow-hidden rounded-xl bg-[linear-gradient(115deg,#ff7a12_0%,#fa245e_100%)] p-6 text-white sm:min-h-[280px] sm:p-8 xl:min-h-[300px]">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-25 [background:repeating-linear-gradient(155deg,transparent_0_62px,rgba(255,255,255,.15)_63px_122px)]" />
        <span aria-hidden="true" className="absolute -right-7 -top-12 -z-10 size-32 rounded-full bg-[#ffd166]/30" />
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-xs font-medium">
          <Sparkles className="size-3" aria-hidden="true" /> New Arrivals
        </span>
        <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] sm:text-[28px]">Exotic Vegetables</h3>
        <p className="mt-2 text-sm text-white/90">Discover our latest collection of premium vegetables</p>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <strong className="text-2xl font-bold">25% OFF</strong>
          <span className="text-xs">Use code: <strong>FRESH25</strong></span>
        </div>
        <Link href="/products" className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-[#f34a40] transition-transform hover:translate-y-[-1px]">
          Explore Now <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </article>
    </section>
  );
}
