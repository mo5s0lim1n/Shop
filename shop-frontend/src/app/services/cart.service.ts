
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';

import { CartResponse } from '../models/cart-response';
import { CartItemRequest } from '../models/cart-item-request';
import { CartItemUpdateRequest } from '../models/cart-item-update-request';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private apiUrl = 'http://localhost:8080/api/users';

  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  constructor(private http: HttpClient) {}

  private updateCartCount(cart: CartResponse): void {
    const count = cart.items.reduce(
      (total, item) => total + item.quantity,
      0
    );

    this.cartCountSubject.next(count);
  }

  getCart(userId: number): Observable<CartResponse> {
    return this.http.get<CartResponse>(
      `${this.apiUrl}/${userId}/cart`
    ).pipe(
      tap(cart => this.updateCartCount(cart))
    );
  }

  addItem(userId: number, request: CartItemRequest): Observable<CartResponse> {
    return this.http.post<CartResponse>(
      `${this.apiUrl}/${userId}/cart/items`,
      request
    ).pipe(
      tap(cart => this.updateCartCount(cart))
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
    ).pipe(
      tap(cart => this.updateCartCount(cart))
    );
  }

  removeItem(userId: number, itemId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${userId}/cart/items/${itemId}`
    ).pipe(
      tap(() => {
        // The updated cart is loaded by CartComponent.
      })
    );
  }

  clearCart(userId: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${userId}/cart/items`
    ).pipe(
      tap(() => this.cartCountSubject.next(0))
    );
  }
}

