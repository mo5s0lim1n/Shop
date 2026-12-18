
import { Component, OnInit } from '@angular/core';

import { ProductService } from '../../../services/product.service';
import { ProductResponse } from '../../../models/product-response';
import { PageResponse } from '../../../models/page-response';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {

  products: ProductResponse[] = [];

  currentPage: number = 0;
  pageSize: number = 4;

  totalPages: number = 0;
  totalElements: number = 0;

  loading: boolean = false;
  errorMessage: string = '';

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {

    this.loading = true;
    this.errorMessage = '';

    this.productService
      .getAllProducts(this.currentPage, this.pageSize)
      .subscribe({

        next: (response: PageResponse<ProductResponse>) => {

          this.products = response.content;
          this.totalPages = response.totalPages;
          this.totalElements = response.totalElements;

          this.loading = false;
        },

        error: (error) => {

          console.error('Error loading products:', error);

          this.errorMessage = 'Failed to load products';

          this.loading = false;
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
