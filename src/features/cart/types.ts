/** Opaque until authenticated cart response examples are confirmed. */
export type CartApiRequest = unknown;
export type CartApiResponse = unknown;
export interface CartProductCategory {
  _id: string;
  name: string;
  slug?: string;
}

export interface CartProductBrand {
  _id: string;
  name: string;
  slug?: string;
}

export interface CartProduct {
  _id: string;
  title: string;
  imageCover: string;
  quantity: number;
  category: CartProductCategory;
  brand?: CartProductBrand;
  ratingsAverage?: number;
}

export interface CartItem {
  count: number;
  _id: string;
  product: CartProduct;
  price: number;
}

export interface CartData {
  _id: string;
  products: CartItem[];
  totalCartPrice: number;
}

export interface CartResponse {
  status: string;
  numOfCartItems: number;
  cartId: string;
  data: CartData;
}

export interface UpdateCartQuantityRequest {
  count: string;
}
