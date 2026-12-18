
export interface CartItemResponse {
  id: number;
  productId: number;
  productName: string;
  sku: string;
  price: number;
  quantity: number;
  subtotal: number;
  imageUrl: string | null;
}
