import { OrderItemResponse } from './order-item-response';

export interface OrderResponse {
  id: number;
  userId: number;
  totalAmount: number;
  status: string;

  recipientName: string;
  recipientPhone: string;

  shippingCity: string;
  shippingStreet: string;
  shippingBuilding: string | null;
  shippingApartment: string | null;

  items: OrderItemResponse[];
}
