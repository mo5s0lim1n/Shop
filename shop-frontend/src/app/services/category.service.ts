
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CategoryRequest } from '../models/category-request';
import { CategoryResponse } from '../models/category-response';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private readonly apiUrl = 'http://localhost:8080/api/categories';

  constructor(private http: HttpClient) { }

  // Create Category
  createCategory(request: CategoryRequest): Observable<CategoryResponse> {
    return this.http.post<CategoryResponse>(
      this.apiUrl,
      request
    );
  }

  // Get Category By ID
  getCategoryById(id: number): Observable<CategoryResponse> {
    return this.http.get<CategoryResponse>(
      `${this.apiUrl}/${id}`
    );
  }

  // Get All Categories
  getAllCategories(): Observable<CategoryResponse[]> {
    return this.http.get<CategoryResponse[]>(
      this.apiUrl
    );
  }

  // Update Category
  updateCategory(
    id: number,
    request: CategoryRequest
  ): Observable<CategoryResponse> {

    return this.http.put<CategoryResponse>(
      `${this.apiUrl}/${id}`,
      request
    );
  }

  // Deactivate Category
  deactivateCategory(id: number): Observable<void> {

    return this.http.patch<void>(
      `${this.apiUrl}/${id}/deactivate`,
      null
    );
  }

}
