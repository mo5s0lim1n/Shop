import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { CategoryService } from '../../../services/category.service';
import { CategoryRequest } from '../../../models/category-request';

@Component({
  selector: 'app-category-create',
  templateUrl: './category-create.component.html',
  styleUrls: ['./category-create.component.css']
})
export class CategoryCreateComponent {

  name: string = '';
  description: string = '';

  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private categoryService: CategoryService,
    private router: Router
  ) { }

  createCategory(): void {

    this.errorMessage = '';
    this.successMessage = '';

    if (!this.name.trim()) {
      this.errorMessage = 'Category name is required';
      return;
    }

    const request: CategoryRequest = {
      name: this.name.trim(),
      description: this.description.trim()
    };

    this.loading = true;

    this.categoryService.createCategory(request).subscribe({

      next: (response) => {
        this.loading = false;
        this.successMessage = 'Category created successfully';

        setTimeout(() => {
          this.router.navigate(['/categories']);
        }, 1000);
      },

      error: (error) => {
        console.error('Error creating category:', error);

        this.loading = false;
        this.errorMessage =
          error.error?.message || 'Failed to create category';
      }

    });
  }
}
