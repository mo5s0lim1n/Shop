
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ProductRequest } from '../models/product-request';
import { ProductResponse } from '../models/product-response';
import { PageResponse } from '../models/page-response';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly apiUrl = 'http://localhost:8080/api/products';

  constructor(private http: HttpClient) { }

  // Create Product
  createProduct(request: ProductRequest): Observable<ProductResponse> {
    return this.http.post<ProductResponse>(this.apiUrl, request);
  }

  // Get Product By ID
  getProductById(id: number): Observable<ProductResponse> {
    return this.http.get<ProductResponse>(`${this.apiUrl}/${id}`);
  }

  // Get All Products With Pagination
  getAllProducts(
    page: number = 0,
    size: number = 4
  ): Observable<PageResponse<ProductResponse>> {

    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<ProductResponse>>(
      this.apiUrl,
      { params }
    );
  }

  // Update Product
  updateProduct(
    id: number,
    request: ProductRequest
  ): Observable<ProductResponse> {

    return this.http.put<ProductResponse>(
      `${this.apiUrl}/${id}`,
      request
    );
  }

  // Deactivate Product
  deactivateProduct(id: number): Observable<void> {

    return this.http.patch<void>(
      `${this.apiUrl}/${id}/deactivate`,
      null
    );
  }

  getAllProductsForManagement(
  page: number = 0,
  size: number = 4
): Observable<PageResponse<ProductResponse>> {

  const params = new HttpParams()
    .set('page', page)
    .set('size', size);

  return this.http.get<PageResponse<ProductResponse>>(
    `${this.apiUrl}/management`,
    { params }
  );
}
// Activate Product
activateProduct(id: number): Observable<void> {
  return this.http.patch<void>(
    `${this.apiUrl}/${id}/activate`,
    null
  );
}
}
