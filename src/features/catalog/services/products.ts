import { apiRequest, buildQueryString } from "@/lib/api-client";
import type { ProductFilters } from "@/features/catalog/filters";
import type { ApiList, Product } from "@/features/catalog/types";

export function getProducts(filters: ProductFilters = {}) {
  return apiRequest<ApiList<Product>>(
    `/api/v1/products${buildQueryString(filters)}`,
  );
}

export async function getProductById(id: string): Promise<Product> {
  const responseData = await apiRequest<{ data: Product }>(
    `/api/v1/products/${encodeURIComponent(id)}`,
  );

  return responseData.data;
}
