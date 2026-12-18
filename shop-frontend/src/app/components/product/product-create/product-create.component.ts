
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { ProductRequest } from '../../../models/product-request';

@Component({
  selector: 'app-product-create',
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.css']
})
export class ProductCreateComponent {

  product: ProductRequest = {
    name: '',
    description: '',
    sku: '',
    price: 0,
    stockQuantity: 0,
    categoryId: 0,
    imageUrl: ''
  };

  errorMessage = '';
  loading = false;

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  createProduct(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.createProduct(this.product).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/product-management']);
      },
      error: (error) => {
        console.error(error);
        this.loading = false;
        this.errorMessage = 'Failed to create product';
      }
    });
  }
}
