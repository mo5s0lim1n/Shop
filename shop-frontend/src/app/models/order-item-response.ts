export interface OrderItemResponse {
  id: number;
  productId: number;
  productName: string;
  sku: string;
  unitPrice: number;
  quantity: number;
  subtotal: number;
  imageUrl: string | null;
}
