
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { ProductService } from '../../../services/product.service';
import { ProductResponse } from '../../../models/product-response';
import { PageResponse } from '../../../models/page-response';

@Component({
  selector: 'app-product-management',
  templateUrl: './product-management.component.html',
  styleUrls: ['./product-management.component.css']
})
export class ProductManagementComponent implements OnInit {

  products: ProductResponse[] = [];

  currentPage = 0;
  pageSize = 4;

  totalPages = 0;
  totalElements = 0;

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';

    this.productService
      .getAllProductsForManagement(this.currentPage, this.pageSize)
      .subscribe({
        next: (response: PageResponse<ProductResponse>) => {
          this.products = response.content;
          this.totalPages = response.totalPages;
          this.totalElements = response.totalElements;
          this.loading = false;
        },
        error: error => {
          console.error(error);
          this.errorMessage = 'Failed to load products';
          this.loading = false;
        }
      });
  }

  editProduct(id: number): void {
    this.router.navigate(['/products', id, 'edit']);
  }

  deactivateProduct(product: ProductResponse): void {
    if (!confirm(`Deactivate ${product.name}?`)) {
      return;
    }

    this.productService.deactivateProduct(product.id).subscribe({
      next: () => {
        this.successMessage = 'Product deactivated successfully';
        this.loadProducts();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Failed to deactivate product';
      }
    });
  }

  activateProduct(product: ProductResponse): void {
    if (!confirm(`Activate ${product.name}?`)) {
      return;
    }

    this.productService.activateProduct(product.id).subscribe({
      next: () => {
        this.successMessage = 'Product activated successfully';
        this.loadProducts();
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Failed to activate product';
      }
    });
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
      this.loadProducts();
    }
  }

  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      this.loadProducts();
    }
  }
}
