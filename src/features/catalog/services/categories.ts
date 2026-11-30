import { apiRequest, buildQueryString } from "@/lib/api-client";
import type { ApiList, CatalogCategory } from "@/features/catalog/types";

export function getCategories(params: { limit?: number; page?: number; keyword?: string } = {}) {
  return apiRequest<ApiList<CatalogCategory>>(
    `/api/v1/categories${buildQueryString(params)}`,
  );
}

export function getCategoryById(id: string) {
  return apiRequest<{ data: CatalogCategory }>(
    `/api/v1/categories/${encodeURIComponent(id)}`,
  );
}
