
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../../services/cart.service';
import { CartResponse } from '../../../models/cart-response';
import { CartItemResponse } from '../../../models/cart-item-response';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  userId = 1;

  cart: CartResponse | null = null;

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.loading = true;
    this.errorMessage = '';

    this.cartService.getCart(this.userId).subscribe({
      next: (response) => {
        this.cart = response;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading cart:', error);
        this.errorMessage = 'Failed to load cart';
        this.loading = false;
      }
    });
  }

  removeItem(item: CartItemResponse): void {
    if (!confirm(`Remove ${item.productName} from cart?`)) {
      return;
    }

    this.cartService.removeItem(this.userId, item.id).subscribe({
      next: () => {
        this.successMessage = 'Item removed successfully';
        this.loadCart();
      },
      error: (error) => {
        console.error('Error removing item:', error);
        this.errorMessage = 'Failed to remove item';
      }
    });
  }

  clearCart(): void {
    if (!this.cart || this.cart.items.length === 0) {
      return;
    }

    if (!confirm('Are you sure you want to clear your cart?')) {
      return;
    }

    this.cartService.clearCart(this.userId).subscribe({
      next: () => {
        this.successMessage = 'Cart cleared successfully';
        this.loadCart();
      },
      error: (error) => {
        console.error('Error clearing cart:', error);
        this.errorMessage = 'Failed to clear cart';
      }
    });
  }

updateQuantity(item: CartItemResponse, quantity: number): void {

  if (quantity < 1) {
    return;
  }

  this.errorMessage = '';
  this.successMessage = '';

  this.cartService.updateItem(this.userId, item.id, {
    quantity: quantity
  }).subscribe({
    next: (response) => {
      this.cart = response;
      this.successMessage = 'Cart updated successfully';
    },
    error: (error) => {
      console.error('Error updating cart:', error);
      this.errorMessage =
        error.error?.message || 'Failed to update quantity';
    }
  });
}

}

