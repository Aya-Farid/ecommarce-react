import Link from "next/link";
import { Mail, MapPin, Phone, ShoppingCart } from "lucide-react";
import { BenefitsStrip } from "@/components/home/benefits-strip";

const footerGroups = [
  { title: "Shop", links: ["All Products", "Categories", "Brands", "Electronics", "Men’s Fashion", "Women’s Fashion"] },
  { title: "Account", links: ["My Account", "Order History", "Wishlist", "Shopping Cart", "Sign In", "Create Account"] },
  { title: "Support", links: ["Contact Us", "Help Center", "Shipping Info", "Returns & Refunds", "Track Order"] },
  { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy"] },
];

const linkTargets: Record<string, string> = {
  "All Products": "/products",
  Categories: "/categories",
  "My Account": "/login",
  "Order History": "/account/orders",
  Wishlist: "/wishlist",
  "Shopping Cart": "/cart",
  "Sign In": "/login",
  "Create Account": "/register",
};

const socialMarks = [
  {
    name: "Facebook",
    mark: <path d="M13.6 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.4V13h2.8v8h3.4Z" />,
  },
  {
    name: "Twitter",
    mark: <path d="M22 5.9a8.2 8.2 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.3 8.3 0 0 1-2.7 1 4.2 4.2 0 0 0-7.2 3.8A11.9 11.9 0 0 1 2.9 4.7a4.2 4.2 0 0 0 1.3 5.6 4.1 4.1 0 0 1-1.9-.5v.1a4.2 4.2 0 0 0 3.4 4.1 4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 3.9 2.9A8.4 8.4 0 0 1 1.5 19a11.8 11.8 0 0 0 6.4 1.9c7.7 0 11.9-6.4 11.9-11.9v-.5A8.5 8.5 0 0 0 22 5.9Z" />,
  },
  {
    name: "Instagram",
    mark: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="17.7" cy="6.6" r="1.1" /></>,
  },
  {
    name: "YouTube",
    mark: <><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="m10 9 5 3-5 3z" fill="#1b2638" /></>,
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-white">
      <BenefitsStrip footer />

      <div className="bg-[#101828] text-white">
        <div className="freshcart-container grid grid-cols-2 gap-x-8 gap-y-10 py-10 md:grid-cols-3 lg:grid-cols-[1.7fr_1fr_1fr_1fr_1fr] lg:gap-10 xl:py-12">
          <div className="col-span-2 max-w-[380px] md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 text-[19px] font-bold tracking-tight text-[#202b3c]">
              <ShoppingCart className="size-5 text-[#0aad0a]" aria-hidden="true" /> FreshCart
            </Link>
            <p className="mt-4 text-xs leading-[1.8] text-[#c3cad5] sm:text-[13px]">
              FreshCart is your one-stop destination for quality products. From fashion to electronics, we bring you the best brands at competitive prices with a seamless shopping experience.
            </p>
            <address className="mt-4 grid gap-2.5 text-[11px] not-italic text-[#c3cad5] sm:text-xs">
              <a className="inline-flex items-center gap-2 hover:text-white" href="tel:+18001234567"><Phone className="size-3.5 text-[#00c878]" aria-hidden="true" /> +1 (800) 123-4567</a>
              <a className="inline-flex items-center gap-2 hover:text-white" href="mailto:support@freshcart.com"><Mail className="size-3.5 text-[#00c878]" aria-hidden="true" /> support@freshcart.com</a>
              <span className="inline-flex items-center gap-2"><MapPin className="size-3.5 text-[#00c878]" aria-hidden="true" /> 123 Commerce Street, New York, NY 10001</span>
            </address>
            <div className="mt-5 flex items-center gap-2">
              {socialMarks.map(({ name, mark }) => (
                <span className="grid size-8 place-items-center rounded-full bg-[#1b2638] text-[#c3cad5]" key={name}>
                  <svg aria-label={name} className="size-3.5 fill-current" role="img" viewBox="0 0 24 24">{mark}</svg>
                </span>
              ))}
            </div>
          </div>

          {footerGroups.map((group) => (
            <nav aria-label={group.title} key={group.title}>
              <h2 className="mb-4 text-sm font-semibold">{group.title}</h2>
              <ul className="grid gap-3">
                {group.links.map((label) => (
                  <li key={label}>
                    <Link className="text-[11px] text-[#c3cad5] transition-colors hover:text-white sm:text-xs" href={linkTargets[label] ?? "/products"}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-t border-white/10">
          <div className="freshcart-container flex flex-col gap-3 py-4 text-[11px] text-[#a8b1c0] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 FreshCart. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>▰ Visa</span><span>▦ Mastercard</span><span>◉ PayPal</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
