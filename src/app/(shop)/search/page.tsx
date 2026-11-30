import { ProductGrid } from "@/components/catalog/product-grid";
import { PageHeading } from "@/components/common/page-heading";
import { getProducts } from "@/features/catalog/services/products";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q : "";
  const response = await getProducts({ keyword: query || undefined });

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-6 py-12">
      <PageHeading title="Search" description="Find products in the FreshCart catalog." />
      <form action="/search" className="mb-8 flex max-w-xl gap-3">
        <label className="sr-only" htmlFor="product-search">Search products</label>
        <input
          className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          defaultValue={query}
          id="product-search"
          name="q"
          placeholder="Search products"
          type="search"
        />
        <button className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90" type="submit">
          Search
        </button>
      </form>
      <ProductGrid products={response.data} emptyMessage="No products match your search." />
    </main>
  );
}
