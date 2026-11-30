import { CategoryGrid } from "@/components/catalog/category-grid";
import { PageHeading } from "@/components/common/page-heading";
import { getCategories } from "@/features/catalog/services/categories";

export default async function CategoriesPage() {
  const response = await getCategories();

  return (
    <main className="mx-auto min-h-[60vh] max-w-6xl px-6 py-12">
      <PageHeading title="Shop by category" description="Explore product categories." />
      <CategoryGrid categories={response.data} />
    </main>
  );
}
