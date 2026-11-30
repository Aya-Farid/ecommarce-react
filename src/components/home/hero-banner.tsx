"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeroSlide {
  title: string;
  description: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

const slides: HeroSlide[] = [
  {
    title: "Fresh Products Delivered to your Door",
    description: "Get 20% off your first order",
    primaryLabel: "Shop Now",
    primaryHref: "/products",
    secondaryLabel: "View Deals",
    secondaryHref: "#featured-products",
  },
  {
    title: "Premium Quality Guaranteed",
    description: "Fresh from farm to your table",
    primaryLabel: "Shop Now",
    primaryHref: "/products",
    secondaryLabel: "Learn More",
    secondaryHref: "#categories",
  },
  {
    title: "Fast & Free Delivery",
    description: "Same day delivery available",
    primaryLabel: "Order Now",
    primaryHref: "/products",
    secondaryLabel: "Delivery Info",
    secondaryHref: "#delivery-info",
  },
];

export function HeroBanner() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slide = slides[activeSlide];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, []);

  function showPrevious() {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  }

  function showNext() {
    setActiveSlide((current) => (current + 1) % slides.length);
  }

  return (
    <section aria-label="FreshCart offers" aria-roledescription="carousel" className="relative isolate h-[300px] overflow-hidden bg-[#04a957] sm:h-[350px] lg:h-[400px]">
      <Image
        src="/images/home/hero-grocery.jpg"
        alt="Fresh produce in a grocery market"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(18,196,103,0.91)_0%,rgba(0,174,89,0.82)_38%,rgba(0,129,70,0.68)_100%)]" />

      <div className="freshcart-container flex h-full items-center">
        <div aria-live="polite" aria-atomic="true" className="max-w-[430px] text-white" key={activeSlide}>
          <h1 className="hero-copy-enter text-[30px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[36px]">
            {slide.title}
          </h1>
          <p className="hero-copy-enter mt-4 text-sm font-medium [animation-delay:70ms]">
            {slide.description}
          </p>
          <div className="hero-copy-enter mt-5 flex flex-wrap gap-2 [animation-delay:120ms]">
            <Link href={slide.primaryHref} className={cn(buttonVariants({ size: "sm" }), "h-11 min-w-[128px] rounded-md bg-white px-5 text-xs font-semibold text-[#172536] hover:bg-[#f2fff8]")}>
              {slide.primaryLabel}
            </Link>
            <Link href={slide.secondaryHref} className="inline-flex h-11 min-w-[132px] items-center justify-center rounded-md border border-white/80 px-5 text-xs font-semibold text-white transition-colors hover:bg-white/10">
              {slide.secondaryLabel}
            </Link>
          </div>
        </div>
      </div>

      <button aria-label="Previous offer" className="absolute inset-y-0 left-4 my-auto grid size-12 place-items-center rounded-full bg-white text-[#00a85a] shadow-sm transition-transform hover:scale-105 sm:left-5" onClick={showPrevious} type="button">
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <button aria-label="Next offer" className="absolute inset-y-0 right-4 my-auto grid size-12 place-items-center rounded-full bg-white text-[#00a85a] shadow-sm transition-transform hover:scale-105 sm:right-5" onClick={showNext} type="button">
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>

      <div aria-label="Choose offer" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {slides.map((item, index) => (
          <button
            aria-current={activeSlide === index ? "true" : undefined}
            aria-label={`Show offer: ${item.title}`}
            className={cn(
              "transition-all duration-300",
              activeSlide === index ? "h-2.5 w-8 rounded-full bg-white" : "size-2.5 rounded-full bg-white/50 hover:bg-white/80",
            )}
            key={item.title}
            onClick={() => setActiveSlide(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  );
}
