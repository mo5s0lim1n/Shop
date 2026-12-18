
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { AddressRequest } from '../models/address-request';
import { AddressResponse } from '../models/address-response';
import { PageResponse } from '../models/page-response';

@Injectable({
  providedIn: 'root'
})
export class AddressService {

  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  createAddress(
    userId: number,
    request: AddressRequest
  ): Observable<AddressResponse> {
    return this.http.post<AddressResponse>(
      `${this.apiUrl}/${userId}/addresses`,
      request
    );
  }

  getAddressById(
    userId: number,
    addressId: number
  ): Observable<AddressResponse> {
    return this.http.get<AddressResponse>(
      `${this.apiUrl}/${userId}/addresses/${addressId}`
    );
  }

  getUserAddresses(
    userId: number,
    page: number = 0,
    size: number = 4
  ): Observable<PageResponse<AddressResponse>> {
    return this.http.get<PageResponse<AddressResponse>>(
      `${this.apiUrl}/${userId}/addresses?page=${page}&size=${size}`
    );
  }

  updateAddress(
    userId: number,
    addressId: number,
    request: AddressRequest
  ): Observable<AddressResponse> {
    return this.http.put<AddressResponse>(
      `${this.apiUrl}/${userId}/addresses/${addressId}`,
      request
    );
  }

  deleteAddress(
    userId: number,
    addressId: number
  ): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${userId}/addresses/${addressId}`
    );
  }
}
