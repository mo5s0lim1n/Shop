import { Component, OnInit } from '@angular/core';

import { CategoryService } from '../../../services/category.service';
import { CategoryResponse } from '../../../models/category-response';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent implements OnInit {

  categories: CategoryResponse[] = [];

  loading: boolean = false;
  errorMessage: string = '';

  constructor(private categoryService: CategoryService) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.errorMessage = '';

    this.categoryService.getAllCategories().subscribe({
      next: (response: CategoryResponse[]) => {
        this.categories = response;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
        this.errorMessage = 'Failed to load categories';
        this.loading = false;
      }
    });
  }
  deactivateCategory(id: number): void {
  const confirmed = confirm(
    'Are you sure you want to deactivate this category?'
  );

  if (!confirmed) {
    return;
  }

  this.categoryService.deactivateCategory(id).subscribe({
    next: () => {
      this.loadCategories();
    },
    error: (error) => {
      console.error('Error deactivating category:', error);
      this.errorMessage = 'Failed to deactivate category';
    }
  });
}
}
