import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { CategoryService } from '../../../services/category.service';
import { CategoryRequest } from '../../../models/category-request';
import { CategoryResponse } from '../../../models/category-response';

@Component({
  selector: 'app-category-edit',
  templateUrl: './category-edit.component.html',
  styleUrls: ['./category-edit.component.css']
})
export class CategoryEditComponent implements OnInit {

  categoryId!: number;

  name: string = '';
  description: string = '';

  loading: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categoryService: CategoryService
  ) { }

  ngOnInit(): void {
    this.categoryId = Number(this.route.snapshot.paramMap.get('id'));

    if (!this.categoryId || isNaN(this.categoryId)) {
      this.errorMessage = 'Invalid category ID';
      return;
    }

    this.loadCategory();
  }

  loadCategory(): void {
    this.loading = true;

    this.categoryService.getCategoryById(this.categoryId).subscribe({
      next: (response: CategoryResponse) => {
        this.name = response.name;
        this.description = response.description || '';
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading category:', error);
        this.errorMessage = 'Failed to load category';
        this.loading = false;
      }
    });
  }

  updateCategory(): void {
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

    this.categoryService.updateCategory(this.categoryId, request).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Category updated successfully';

        setTimeout(() => {
          this.router.navigate(['/categories']);
        }, 1000);
      },
      error: (error) => {
        console.error('Error updating category:', error);
        this.loading = false;
        this.errorMessage =
          error.error?.message || 'Failed to update category';
      }
    });
  }
}
