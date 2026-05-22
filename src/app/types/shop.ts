export interface ShopProduct {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image?: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  discount?: number;
  description?: string;
}

export interface CartItem {
  product: ShopProduct;
  quantity: number;
}
