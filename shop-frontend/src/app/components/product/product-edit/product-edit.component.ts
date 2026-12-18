
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ProductService } from '../../../services/product.service';
import { ProductRequest } from '../../../models/product-request';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {

  productId!: number;

  product: ProductRequest = {
    name: '',
    description: '',
    sku: '',
    price: 0,
    stockQuantity: 0,
    categoryId: 0,
    imageUrl: ''
  };

  loading = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));

    if (!this.productId || isNaN(this.productId)) {
      this.errorMessage = 'Invalid product ID';
      return;
    }

    this.loadProduct();
  }

  loadProduct(): void {
    this.loading = true;

    this.productService.getProductById(this.productId).subscribe({
      next: (response) => {
        this.product = {
          name: response.name,
          description: response.description,
          sku: response.sku,
          price: response.price,
          stockQuantity: response.stockQuantity,
          categoryId: response.categoryId,
          imageUrl: response.imageUrl
        };
        this.loading = false;
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Failed to load product';
        this.loading = false;
      }
    });
  }

  updateProduct(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService.updateProduct(this.productId, this.product).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/product-management']);
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Failed to update product';
        this.loading = false;
      }
    });
  }
}
