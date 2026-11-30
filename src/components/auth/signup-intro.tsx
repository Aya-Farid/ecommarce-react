import { ShieldCheck, Star, Truck } from "lucide-react";

const benefits = [
  {
    title: "Premium Quality",
    description: "Premium quality products sourced from trusted suppliers.",
    icon: Star,
  },
  {
    title: "Fast Delivery",
    description: "Same-day delivery available in most areas",
    icon: Truck,
  },
  {
    title: "Secure Shopping",
    description: "Your data and payments are completely secure",
    icon: ShieldCheck,
  },
];

function CustomerAvatar() {
  return (
    <svg aria-label="Customer avatar" className="size-12 shrink-0" role="img" viewBox="0 0 48 48">
      <circle cx="24" cy="24" r="24" fill="#63c84f" />
      <path d="M8 46c1-9 7-14 16-14s15 5 16 14" fill="#e76068" />
      <path d="M14 20c0-8 4-13 11-13s11 5 11 13v8H14z" fill="#283342" />
      <ellipse cx="25" cy="22" rx="8" ry="10" fill="#f2bc9e" />
      <path d="M16 19c1-8 5-12 11-12 5 0 9 4 10 10-4-1-7-4-9-7-2 5-6 8-12 9" fill="#283342" />
      <path d="M19 34l6 5 6-5-2-3h-8z" fill="#fff" />
    </svg>
  );
}

export function SignupIntro() {
  return (
    <section className="w-full text-[#344054]">
      <h1 className="text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#344054] sm:text-[40px] xl:text-[36px]">
        Welcome to <span className="text-[#10a94f]">FreshCart</span>
      </h1>
      <p className="mt-2 max-w-[600px] text-lg leading-[1.5] sm:text-xl xl:text-[20px]">
        Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
      </p>

      <ul className="mt-8 grid gap-6 sm:mt-9 sm:gap-7 xl:mt-8 xl:gap-7">
        {benefits.map(({ title, description, icon: Icon }) => (
          <li className="flex items-start gap-4" key={title}>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#b8f5cc] text-[#0a9f48]">
              <Icon className={`size-5 ${title === "Premium Quality" ? "fill-current" : ""}`} aria-hidden="true" />
            </span>
            <span className="pt-0.5">
              <span className="block text-base font-semibold leading-6 text-[#344054] sm:text-lg">{title}</span>
              <span className="mt-0.5 block text-sm leading-[1.5] text-[#526075] sm:text-base">{description}</span>
            </span>
          </li>
        ))}
      </ul>

      <figure className="mt-8 rounded-lg border border-[#edf0f3] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.06)] sm:mt-9 sm:p-4">
        <figcaption className="flex items-center gap-4">
          <CustomerAvatar />
          <span>
            <span className="block text-sm font-medium text-[#344054] sm:text-base">Sarah Johnson</span>
            <span aria-label="5 out of 5 stars" className="mt-0.5 flex text-[#ffd000]">
              {Array.from({ length: 5 }, (_, index) => <Star className="size-[18px] fill-current" key={index} aria-hidden="true" />)}
            </span>
          </span>
        </figcaption>
        <blockquote className="mt-3 text-sm italic leading-[1.55] text-[#526075] sm:text-base">
          &quot;FreshCart has transformed my shopping experience. The quality of the products is outstanding, and the delivery is always on time. Highly recommend!&quot;
        </blockquote>
      </figure>
    </section>
  );
}
