import Image from "next/image";
import Link from "next/link";
import type { CatalogCategory } from "@/features/catalog/types";

export function CategoryGrid({ categories }: { categories: CatalogCategory[] }) {
  if (categories.length === 0) {
    return (
      <p className="rounded-lg border border-dashed px-6 py-12 text-center text-muted-foreground">
        No categories found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 xl:gap-4">
      {categories.map((category) => (
        <Link
          className="group flex min-h-[142px] flex-col items-center justify-center gap-2 rounded-[7px] border border-[#e8ebef] bg-white px-3 py-3 text-center shadow-[0_2px_2px_rgba(16,24,40,0.035)] transition-colors hover:border-[#16b86a] xl:min-h-[154px]"
          href={`/categories/${category.slug}`}
          key={category._id}
        >
          <span className="relative size-[76px] overflow-hidden rounded-full bg-[#f6f7f8]">
            <Image
              src={category.image}
              alt={category.name}
              fill
              sizes="76px"
              className="object-cover"
            />
          </span>
          <span className="max-w-full truncate text-xs font-medium text-[#344054] group-hover:text-[#00a85a] sm:text-[13px]">
            {category.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
