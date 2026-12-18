import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { OrderResponse } from '../models/order-response';
import { CheckoutRequest } from '../models/checkout-request';
import { PageResponse } from '../models/page-response';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  checkout(
    userId: number,
    request: CheckoutRequest
  ): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(
      `${this.apiUrl}/${userId}/orders/checkout`,
      request
    );
  }

  getOrderById(
    userId: number,
    orderId: number
  ): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(
      `${this.apiUrl}/${userId}/orders/${orderId}`
    );
  }

  getUserOrders(
    userId: number,
    page: number = 0,
    size: number = 4
  ): Observable<PageResponse<OrderResponse>> {
    return this.http.get<PageResponse<OrderResponse>>(
      `${this.apiUrl}/${userId}/orders?page=${page}&size=${size}`
    );
  }
}
