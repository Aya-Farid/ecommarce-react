import { apiRequest, buildQueryString } from "@/lib/api-client";
import type { ApiList, CatalogBrand } from "@/features/catalog/types";

export function getBrands(params: { limit?: number; keyword?: string } = {}) {
  return apiRequest<ApiList<CatalogBrand>>(
    `/api/v1/brands${buildQueryString(params)}`,
  );
}

export function getBrandById(id: string) {
  return apiRequest<{ data: CatalogBrand }>(
    `/api/v1/brands/${encodeURIComponent(id)}`,
  );
}
