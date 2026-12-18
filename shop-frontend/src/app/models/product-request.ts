
export interface ProductRequest {
  name: string;
  description?: string;
  sku: string;
  price: number;
  stockQuantity: number;
  categoryId: number;
  imageUrl?: string;
}
