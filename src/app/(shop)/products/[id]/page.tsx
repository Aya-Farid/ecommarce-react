import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  Home,
  RotateCcw,
  Share2,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { ProductGrid } from "@/components/catalog/product-grid";
import { ProductGallery } from "@/components/catalog/product-gallery";
import { ProductInformation } from "@/components/catalog/product-information";
import { ProductQuantityControl } from "@/components/catalog/product-quantity-control";
import { WishlistToggle } from "@/components/catalog/wishlist-toggle";
import { HomeSectionHeading } from "@/components/home/section-heading";
import { getProductById, getProducts } from "@/features/catalog/services/products";
import type { Product } from "@/features/catalog/types";
import { ApiError } from "@/lib/api-client";

export const instant = false;

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-EG", { maximumFractionDigits: 2 }).format(value);
}

function ProductBreadcrumb({ product }: { product: Product }) {
  const subcategory = product.subcategory[0];

  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex min-w-0 items-center gap-2 overflow-hidden text-xs text-[#778397] sm:text-sm">
      <Link className="inline-flex shrink-0 items-center gap-1 hover:text-[#0aad0a]" href="/">
        <Home className="size-3.5" aria-hidden="true" /> Home
      </Link>
      <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
      <Link className="shrink-0 hover:text-[#0aad0a]" href={`/categories/${product.category.slug}`}>
        {product.category.name}
      </Link>
      {subcategory ? (
        <>
          <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="shrink-0">{subcategory.name}</span>
        </>
      ) : null}
      <ChevronRight className="size-3.5 shrink-0" aria-hidden="true" />
      <span aria-current="page" className="truncate font-semibold text-[#202b3c]">{product.title}</span>
    </nav>
  );
}

function DetailBenefit({ icon: Icon, title, caption }: { icon: typeof Truck; title: string; caption: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e7f8ee] text-[#10a94f]">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[11px] font-semibold text-[#303b4d] sm:text-xs">{title}</span>
        <span className="mt-0.5 block truncate text-[10px] text-[#7c8797]">{caption}</span>
      </span>
    </div>
  );
}

export default async function ProductDetailsPage({ params }: PageProps<"/products/[id]">) {
  const { id } = await params;
  let product: Product;

  try {
    product = await getProductById(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }

  const relatedResponse = await getProducts({ "category[in]": product.category._id, limit: 5 }).catch(() => null);
  const relatedProducts = relatedResponse?.data.filter((item) => item.id !== product.id && item._id !== product._id) ?? [];
  const hasDiscount = product.priceAfterDiscount !== undefined && product.priceAfterDiscount < product.price;
  const currentPrice = hasDiscount ? product.priceAfterDiscount! : product.price;
  const inStock = product.quantity > 0;

  return (
    <main className="freshcart-container min-h-[60vh] py-6 sm:py-8 lg:py-10">
      <ProductBreadcrumb product={product} />

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(260px,0.62fr)_minmax(0,1.8fr)] xl:gap-6">
        <ProductGallery product={product} />

        <section className="rounded-xl border border-[#e8ebef] bg-white p-4 shadow-[0_2px_4px_rgba(16,24,40,0.06)] sm:p-6 lg:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={`/categories/${product.category.slug}`} className="rounded-full bg-[#effbf3] px-3 py-1 text-[11px] font-semibold text-[#10a94f] sm:text-xs">{product.category.name}</Link>
            <Link href={`/products?brand=${encodeURIComponent(product.brand._id)}`} className="rounded-full bg-[#f3f4f6] px-3 py-1 text-[11px] font-medium text-[#687589] sm:text-xs">{product.brand.name}</Link>
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#202b3c] sm:text-3xl">{product.title}</h1>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="flex items-center text-[#ffb900]" aria-label={`${product.ratingsAverage} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, index) => <Star key={index} className={`size-[17px] ${index < Math.round(product.ratingsAverage) ? "fill-current" : ""}`} aria-hidden="true" />)}
            </span>
            <span className="text-xs font-medium text-[#657186]">{product.ratingsAverage.toFixed(1)} ({product.ratingsQuantity} reviews)</span>
          </div>

          <div className="mt-3 flex flex-wrap items-baseline gap-3">
            <span className="text-2xl font-bold text-[#202b3c] sm:text-3xl">{formatPrice(currentPrice)} EGP</span>
            {hasDiscount ? <><span className="text-sm text-[#8892a2] line-through">{formatPrice(product.price)} EGP</span><span className="rounded bg-[#fff0f1] px-2 py-1 text-[11px] font-semibold text-[#f04452]">-{Math.round(((product.price - currentPrice) / product.price) * 100)}%</span></> : null}
          </div>

          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#effbf3] px-3 py-1.5 text-[11px] font-semibold text-[#10a94f]">
            <span className={`size-1.5 rounded-full ${inStock ? "bg-[#10c76f]" : "bg-[#f04452]"}`} />
            {inStock ? "In Stock" : "Out of Stock"}
          </div>

          <p className="mt-4 border-t border-[#edf0f3] pt-4 text-xs leading-6 text-[#657186] sm:text-sm sm:leading-7">{product.description}</p>

          <ProductQuantityControl unitPrice={currentPrice} maxQuantity={product.quantity} productId={product._id} productTitle={product.title} />
          <div className="mt-3 flex gap-2">
            <div className="flex flex-1">
              <WishlistToggle
                product={product}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#dfe4ea] text-xs font-medium text-[#596579] transition-colors hover:bg-[#f7f8fa] sm:text-sm [&>svg]:size-4 [&>svg]:shrink-0"
              >
                Add to Wishlist
              </WishlistToggle>
            </div>
            <button aria-label="Share product" className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#dfe4ea] text-[#596579] hover:bg-[#f7f8fa]" type="button"><Share2 className="size-4" aria-hidden="true" /></button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#edf0f3] pt-4 sm:gap-4 sm:pt-5">
            <DetailBenefit icon={Truck} title="Free Delivery" caption="Orders over $50" />
            <DetailBenefit icon={RotateCcw} title="30 Days Return" caption="Money back" />
            <DetailBenefit icon={ShieldCheck} title="Secure Payment" caption="100% Protected" />
          </div>
        </section>
      </div>

      <ProductInformation product={product} />

      {relatedProducts.length > 0 ? (
        <section className="mt-10 sm:mt-12">
          <HomeSectionHeading first="You May Also" accent="Like" className="mb-0" />
          <div className="mt-5"><ProductGrid products={relatedProducts} /></div>
        </section>
      ) : null}
    </main>
  );
}
