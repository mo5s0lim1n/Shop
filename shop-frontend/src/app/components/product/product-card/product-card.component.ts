
import { Component, Input } from '@angular/core';
import { ProductResponse } from '../../../models/product-response';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {

  @Input() product!: ProductResponse;

  userId = 1;

  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(private cartService: CartService) {}

  addToCart(event: Event): void {
    event.stopPropagation();

    if (this.product.stockQuantity <= 0) {
      this.errorMessage = 'Product is out of stock';
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.cartService.addItem(this.userId, {
      productId: this.product.id,
      quantity: 1
    }).subscribe({
      next: () => {
        this.successMessage = 'Added to cart successfully';
        this.loading = false;
      },
      error: (error) => {
        console.error('Error adding product to cart:', error);
        this.errorMessage =
          error.error?.message || 'Failed to add product to cart';
        this.loading = false;
      }
    });
  }
}
