import { Headset, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const benefits = [
  { title: "Free Shipping", description: "On orders over 500 EGP", icon: Truck, color: "text-[#1687f8]", tint: "bg-[#e8f4ff]" },
  { title: "Easy Returns", description: "14-day return policy", icon: RotateCcw, color: "text-[#ff7446]", tint: "bg-[#fff1eb]" },
  { title: "Secure Payment", description: "100% secure transactions", icon: ShieldCheck, color: "text-[#00ad70]", tint: "bg-[#e8f8f3]" },
  { title: "24/7 Support", description: "Dedicated support team", icon: Headset, color: "text-[#9b4dff]", tint: "bg-[#f4edff]" },
];

export function BenefitsStrip({ footer = false }: { footer?: boolean }) {
  return (
    <section aria-label="FreshCart benefits" className={footer ? "border-y border-[#e9f4ee] bg-white" : ""}>
      <div className={footer ? "freshcart-container grid grid-cols-2 gap-3 py-5 md:grid-cols-4" : "grid grid-cols-2 gap-3 py-7 md:grid-cols-4"} id={footer ? undefined : "delivery-info"}>
        {benefits.map(({ title, description, icon: Icon, color, tint }) => (
          <div className={footer ? "flex items-center gap-3 px-1 py-1 sm:px-3" : "flex min-h-[86px] items-center gap-3 rounded-xl border border-[#e8ecef] bg-white px-4 shadow-[0_2px_3px_rgba(16,24,40,0.04)] sm:px-6"} key={title}>
            <span className={`grid size-10 shrink-0 place-items-center rounded-full ${footer ? "rounded-xl" : tint} ${footer ? "bg-[#dcf8e8]" : ""}`}>
              <Icon className={`size-[18px] ${footer ? "text-[#00a85a]" : color}`} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold text-[#202b3c] sm:text-sm">{title}</span>
              <span className="mt-0.5 block text-[11px] leading-snug text-[#788397] sm:text-xs">{footer ? footerDescription(title) : description}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function footerDescription(title: string) {
  switch (title) {
    case "Free Shipping": return "On orders over 500 EGP";
    case "Secure Payment": return "100% secure checkout";
    case "Easy Returns": return "14-day return policy";
    default: return "Contact us anytime";
  }
}
