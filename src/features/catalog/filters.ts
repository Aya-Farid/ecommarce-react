/** Query parameters documented by the FreshCart products endpoint. */
export interface ProductFilters {
  limit?: number;
  page?: number;
  sort?: string;
  fields?: string;
  keyword?: string;
  brand?: string;
  "price[gte]"?: number;
  "price[lte]"?: number;
  "category[in]"?: string;
}
