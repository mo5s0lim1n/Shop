
export interface ProductResponse {
  id: number;
  name: string;
  description: string;
  sku: string;
  price: number;
  stockQuantity: number;
  categoryName: string;
  categoryId: number;
  imageUrl: string;
  active: boolean;
}
