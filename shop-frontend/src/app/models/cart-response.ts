
import { CartItemResponse } from './cart-item-response';

export interface CartResponse {
  id: number;
  userId: number;
  items: CartItemResponse[];
  total: number;
}
