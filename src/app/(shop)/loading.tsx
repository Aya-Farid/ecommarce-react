import { ProductGridSkeleton } from "@/components/catalog/product-grid-skeleton";

export default function ShopLoading() {
  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl space-y-6 px-6 py-12">
      <div className="space-y-2">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="h-4 w-72 animate-pulse rounded bg-muted" />
      </div>
      <ProductGridSkeleton />
    </main>
  );
}
