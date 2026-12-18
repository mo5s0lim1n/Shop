
import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { ProductResponse } from '../../models/product-response';
import { CategoryResponse } from '../../models/category-response';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  products: ProductResponse[] = [];
  categories: CategoryResponse[] = [];

  loading = false;
  errorMessage = '';

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.loading = true;

    this.productService.getAllProducts(0, 4).subscribe({
      next: response => {
        this.products = response.content;
        this.loading = false;
      },
      error: error => {
        console.error(error);
        this.errorMessage = 'Failed to load products';
        this.loading = false;
      }
    });
  }

 loadCategories(): void {
  this.categoryService.getAllCategories().subscribe({
    next: response => {
      this.categories = response.slice(0, 6);
    },
    error: error => console.error(error)
  });
}
}
