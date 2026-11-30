import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/catalog/product-grid";
import { PageHeading } from "@/components/common/page-heading";
import { getCategories } from "@/features/catalog/services/categories";
import { getProducts } from "@/features/catalog/services/products";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.data.find((item) => item.slug === slug);

  if (!category) notFound();

  const products = await getProducts({ "category[in]": category._id });

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-6 py-12">
      <PageHeading title={category.name} description={`Products in ${category.name}.`} />
      <ProductGrid products={products.data} emptyMessage="No products found in this category." />
    </main>
  );
}
