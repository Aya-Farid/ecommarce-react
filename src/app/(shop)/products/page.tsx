import { ProductGrid } from "@/components/catalog/product-grid";
import { PageHeading } from "@/components/common/page-heading";
import { getProducts } from "@/features/catalog/services/products";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const filters = {
    page: singleNumber(params.page),
    limit: singleNumber(params.limit),
    sort: singleString(params.sort),
    keyword: singleString(params.keyword),
    brand: singleString(params.brand),
    "price[gte]": singleNumber(params["price[gte]"]),
    "price[lte]": singleNumber(params["price[lte]"]),
    "category[in]": singleString(params["category[in]"]),
  };
  const response = await getProducts(filters);

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-6 py-12">
      <PageHeading title="Shop products" description="Browse the FreshCart product catalog." />
      <ProductGrid products={response.data} />
    </main>
  );
}

function singleString(value: string | string[] | undefined) {
  return typeof value === "string" ? value : undefined;
}

function singleNumber(value: string | string[] | undefined) {
  if (typeof value !== "string" || value.length === 0) return undefined;
  const number = Number(value);
  return Number.isFinite(number) ? number : undefined;
}
