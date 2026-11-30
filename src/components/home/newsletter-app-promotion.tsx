import { Apple, Check, Mail, Play } from "lucide-react";

const subscriberBenefits = ["Fresh Picks Weekly", "Free Delivery Codes", "Members-Only Deals"];

export function NewsletterAppPromotion() {
  return (
    <section aria-label="Newsletter and mobile app" className="relative grid gap-8 overflow-hidden rounded-[28px] border border-[#dcefe5] bg-[#fbfefd] p-6 shadow-[0_18px_35px_rgba(11,173,87,0.08)] sm:p-9 lg:min-h-[580px] lg:grid-cols-[1.5fr_.9fr] lg:items-center lg:gap-10 lg:p-10">
      <div className="min-w-0">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded-2xl bg-[#00b875] text-white shadow-[0_5px_0_#bcebd8]">
            <Mail className="size-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#00a85a]">Newsletter</span>
            <span className="block text-xs text-[#7c8796]">50,000+ subscribers</span>
          </span>
        </div>
        <h2 className="mt-5 max-w-[620px] text-[25px] font-semibold leading-tight tracking-[-0.025em] text-[#202b3c] sm:text-[30px]">
          Get the Freshest Updates <span className="text-[#00a85a]">Delivered Free</span>
        </h2>
        <p className="mt-3 text-sm text-[#687589]">Weekly recipes, seasonal offers &amp; exclusive member perks.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {subscriberBenefits.map((benefit) => (
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e0f0e7] bg-white px-3 py-2 text-[11px] font-medium text-[#465366] sm:text-xs" key={benefit}>
              <Check className="size-3 text-[#00ae67]" aria-hidden="true" /> {benefit}
            </span>
          ))}
        </div>
        <div className="mt-5 flex max-w-[800px] gap-2">
          <label className="sr-only" htmlFor="newsletter-email">Email address</label>
          <input className="h-12 min-w-0 flex-1 rounded-xl border border-[#d8dfe4] bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-[#00b875]" id="newsletter-email" placeholder="you@example.com" type="email" />
          <button className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-[#00ad70] px-5 text-sm font-semibold text-white shadow-[0_4px_0_#aee6d0] transition-colors hover:bg-[#00965f]" type="button">
            Subscribe <span aria-hidden="true">→</span>
          </button>
        </div>
        <p className="mt-2 text-[11px] text-[#a0a9b5]">* Unsubscribe anytime. No spam, ever.</p>
      </div>

      <aside className="relative isolate flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[22px] bg-[#111a2a] p-6 text-white sm:p-7">
        <span aria-hidden="true" className="absolute -right-12 -top-8 -z-10 size-40 rounded-full bg-[#00b979]/20" />
        <span aria-hidden="true" className="absolute -bottom-14 -left-8 -z-10 size-36 rounded-full bg-[#00b979]/15" />
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00c782]/35 bg-[#00b979]/15 px-3 py-1 text-[9px] font-bold uppercase tracking-wide text-[#00d58e]">
            <span aria-hidden="true">♧</span> Mobile App
          </span>
          <h3 className="mt-4 text-xl font-semibold">Shop Faster on Our App</h3>
          <p className="mt-2 max-w-[270px] text-xs leading-relaxed text-[#b7c1d0]">Get app-exclusive deals &amp; 15% off your first order.</p>
        </div>
        <div className="mt-5 grid gap-2">
          <button className="flex h-10 items-center gap-3 rounded-lg border border-white/10 bg-white/10 px-3 text-left" type="button">
            <Apple className="size-4" aria-hidden="true" />
            <span className="text-[10px] leading-tight"><span className="block text-[#b7c1d0]">Download on the</span><strong className="text-sm">App Store</strong></span>
          </button>
          <button className="flex h-10 items-center gap-3 rounded-lg border border-white/10 bg-white/10 px-3 text-left" type="button">
            <Play className="size-4 fill-white" aria-hidden="true" />
            <span className="text-[10px] leading-tight"><span className="block text-[#b7c1d0]">Get it on</span><strong className="text-sm">Google Play</strong></span>
          </button>
        </div>
        <p className="mt-4 text-[11px] tracking-wide text-[#ffd34f]">★★★★★ <span className="text-[#aab5c5]">4.9 | 100K+ downloads</span></p>
      </aside>
    </section>
  );
}
