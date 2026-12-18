
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CartResponse } from '../models/cart-response';
import { CartItemRequest } from '../models/cart-item-request';
import { CartItemUpdateRequest } from '../models/cart-item-update-request';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  getCart(userId: number): Observable<CartResponse> {
    return this.http.get<CartResponse>(
      `${this.apiUrl}/${userId}/cart`
    );
  }

  addItem(userId: number, request: CartItemRequest): Observable<CartResponse> {
    return this.http.post<CartResponse>(
      `${this.apiUrl}/${userId}/cart/items`,
      request
    );
  }

  updateItem(
    userId: number,
    itemId: number,
    request: CartItemUpdateRequest
  ): Observable<CartResponse> {
    return this.http.put<CartResponse>(
      `${this.apiUrl}/${userId}/cart/items/${itemId}`,
      request
    );
  }

  removeItem(userId: number, itemId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${userId}/cart/items/${itemId}`
    );
  }

  clearCart(userId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${userId}/cart/items`
    );
  }
}
