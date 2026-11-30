"use client";

import { useState } from "react";
import {
  Archive,
  Check,
  RotateCcw,
  Shield,
  Star,
  Truck,
} from "lucide-react";
import type { Product } from "@/features/catalog/types";

type ProductTab = "details" | "reviews" | "shipping";

function TabButton({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      aria-selected={active}
      className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-5 py-4 text-xs transition-colors sm:px-6 sm:text-sm ${
        active
          ? "border-[#10a94f] bg-[#f1fbf5] font-semibold text-[#10a94f]"
          : "border-transparent font-medium text-[#596579] hover:bg-[#f8faf9] hover:text-[#10a94f]"
      }`}
      onClick={onClick}
      role="tab"
      type="button"
    >
      {children}
    </button>
  );
}

function ProductDetailsPanel({ product }: { product: Product }) {
  return (
    <div className="p-4 sm:p-6" role="tabpanel">
      <h2 className="text-sm font-semibold text-[#202b3c] sm:text-base">About this Product</h2>
      <p className="mt-3 text-xs leading-6 text-[#657186] sm:text-sm sm:leading-7">{product.description}</p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-[#f7f8fa] p-4 sm:p-5">
          <h3 className="text-sm font-semibold text-[#303b4d]">Product Information</h3>
          <dl className="mt-3 space-y-2 text-xs sm:text-[13px]">
            <div className="flex justify-between gap-4"><dt className="text-[#778397]">Category</dt><dd className="text-right font-medium text-[#465267]">{product.category.name}</dd></div>
            {product.subcategory[0] ? <div className="flex justify-between gap-4"><dt className="text-[#778397]">Subcategory</dt><dd className="text-right font-medium text-[#465267]">{product.subcategory[0].name}</dd></div> : null}
            <div className="flex justify-between gap-4"><dt className="text-[#778397]">Brand</dt><dd className="text-right font-medium text-[#465267]">{product.brand.name}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-[#778397]">Items Sold</dt><dd className="text-right font-medium text-[#465267]">{new Intl.NumberFormat("en-EG").format(product.sold)}</dd></div>
          </dl>
        </div>
        <div className="rounded-lg bg-[#f7f8fa] p-4 sm:p-5">
          <h3 className="text-sm font-semibold text-[#303b4d]">Key Features</h3>
          <ul className="mt-3 grid gap-2.5 text-xs text-[#657186] sm:text-[13px]">
            {["Premium Quality Product", "100% Authentic Guarantee", "Fast & Secure Packaging", "Quality Tested"].map((feature) => (
              <li className="flex items-center gap-2" key={feature}><Check className="size-3.5 text-[#10a94f]" aria-hidden="true" />{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function ReviewsPanel({ product }: { product: Product }) {
  const ratingRows = [5, 4, 3, 2, 1];

  return (
    <div className="p-4 sm:px-7 sm:py-6" role="tabpanel">
      <div className="grid items-center gap-5 md:grid-cols-[190px_minmax(0,1fr)] md:gap-4">
        <div className="text-center">
          <p className="text-5xl font-bold leading-none text-[#111827]">{Math.round(product.ratingsAverage)}</p>
          <div className="mt-3 flex justify-center text-[#ffb900]" aria-label={`${product.ratingsAverage} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, index) => <Star className={`size-5 ${index < Math.round(product.ratingsAverage) ? "fill-current" : ""}`} key={index} aria-hidden="true" />)}
          </div>
          <p className="mt-3 text-sm text-[#657186]">Based on {product.ratingsQuantity} reviews</p>
        </div>

        <div className="grid gap-2.5" aria-label="Ratings by star">
          {ratingRows.map((rating) => (
            <div className="grid grid-cols-[42px_minmax(0,1fr)_40px] items-center gap-3 text-sm text-[#657186] sm:grid-cols-[44px_minmax(0,1fr)_42px]" key={rating}>
              <span className="leading-5">{rating} star</span>
              <div className="h-2.5 overflow-hidden rounded-full bg-[#e5e7eb]" aria-hidden="true">
                <div className="h-full rounded-full bg-[#ffc400]" style={{ width: 0 }} />
              </div>
              <span className="text-right">—</span>
            </div>
          ))}
          {/* Star-by-star percentages aren't included in the product data. */}
        </div>
      </div>

      <div className="mt-7 border-t border-[#e1e5ea] pt-8 text-center sm:mt-9 sm:pt-10">
        <Star className="mx-auto size-12 fill-[#d1d5db] text-[#d1d5db]" aria-hidden="true" />
        <p className="mt-3 text-sm text-[#657186]">Customer reviews will be displayed here.</p>
        <button className="mt-4 text-sm font-medium text-[#0aad0a] hover:text-[#078b08]" type="button">Write a Review</button>
      </div>
    </div>
  );
}

function ShippingPanel() {
  const shipping = [
    "Free shipping on orders over $50",
    "Standard delivery: 3-5 business days",
    "Express delivery available (1-2 business days)",
    "Track your order in real-time",
  ];
  const returns = [
    "30-day hassle-free returns",
    "Full refund or exchange available",
    "Free return shipping on defective items",
    "Easy online return process",
  ];

  return (
    <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-2" role="tabpanel">
      <div className="rounded-xl bg-gradient-to-br from-[#eafbf1] to-[#d9f8e5] p-5 sm:p-7">
        <h2 className="flex items-center gap-3 text-sm font-semibold text-[#111827] sm:text-base">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#10a94f] text-white"><Truck className="size-6" aria-hidden="true" /></span>
          Shipping Information
        </h2>
        <ul className="mt-4 grid gap-3 text-xs leading-5 text-[#303b4d] sm:text-sm">
          {shipping.map((item) => <li className="flex items-start gap-2.5" key={item}><Check className="mt-0.5 size-4 shrink-0 text-[#10a94f]" aria-hidden="true" />{item}</li>)}
        </ul>
      </div>

      <div className="rounded-xl bg-gradient-to-br from-[#eafbf1] to-[#d9f8e5] p-5 sm:p-7">
        <h2 className="flex items-center gap-3 text-sm font-semibold text-[#111827] sm:text-base">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#08ad4a] text-white"><RotateCcw className="size-6" aria-hidden="true" /></span>
          Returns &amp; Refunds
        </h2>
        <ul className="mt-4 grid gap-3 text-xs leading-5 text-[#303b4d] sm:text-sm">
          {returns.map((item) => <li className="flex items-start gap-2.5" key={item}><Check className="mt-0.5 size-4 shrink-0 text-[#10a94f]" aria-hidden="true" />{item}</li>)}
        </ul>
      </div>

      <div className="flex items-center gap-4 rounded-xl bg-[#f7f8fa] p-5 sm:col-span-2 sm:px-7 sm:py-6">
        <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[#e5e7eb] text-[#596579]"><Shield className="size-7" aria-hidden="true" /></span>
        <div>
          <h2 className="text-sm font-semibold text-[#111827] sm:text-base">Buyer Protection Guarantee</h2>
          <p className="mt-1 text-xs leading-5 text-[#465267] sm:text-sm">Get a full refund if your order doesn&apos;t arrive or isn&apos;t as described. We ensure your shopping experience is safe and secure.</p>
        </div>
      </div>
    </div>
  );
}

export function ProductInformation({ product }: { product: Product }) {
  const [activeTab, setActiveTab] = useState<ProductTab>("details");

  return (
    <section className="mt-9 overflow-hidden rounded-xl border border-[#e8ebef] bg-white shadow-[0_2px_4px_rgba(16,24,40,0.06)] sm:mt-10">
      <div className="flex overflow-x-auto border-b border-[#e1e5ea]" role="tablist" aria-label="Product information">
        <TabButton active={activeTab === "details"} onClick={() => setActiveTab("details")}><Archive className="size-4" aria-hidden="true" /> Product Details</TabButton>
        <TabButton active={activeTab === "reviews"} onClick={() => setActiveTab("reviews")}><Star className="size-4" aria-hidden="true" /> Reviews ({product.ratingsQuantity})</TabButton>
        <TabButton active={activeTab === "shipping"} onClick={() => setActiveTab("shipping")}><Truck className="size-4" aria-hidden="true" /> Shipping &amp; Returns</TabButton>
      </div>

      {activeTab === "details" ? <ProductDetailsPanel product={product} /> : null}
      {activeTab === "reviews" ? <ReviewsPanel product={product} /> : null}
      {activeTab === "shipping" ? <ShippingPanel /> : null}
    </section>
  );
}
