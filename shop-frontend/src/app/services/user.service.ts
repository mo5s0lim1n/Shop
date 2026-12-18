import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { UserRequest } from '../models/user-request';
import { UserResponse } from '../models/user-response';
import { PageResponse } from '../models/page-response';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  createUser(request: UserRequest): Observable<UserResponse> {
    return this.http.post<UserResponse>(this.apiUrl, request);
  }

  getUserById(id: number): Observable<UserResponse> {
    return this.http.get<UserResponse>(`${this.apiUrl}/${id}`);
  }

  getAllUsers(
    page: number = 0,
    size: number = 4
  ): Observable<PageResponse<UserResponse>> {
    return this.http.get<PageResponse<UserResponse>>(
      `${this.apiUrl}?page=${page}&size=${size}`
    );
  }

  updateUser(
    id: number,
    request: UserRequest
  ): Observable<UserResponse> {
    return this.http.put<UserResponse>(
      `${this.apiUrl}/${id}`,
      request
    );
  }
}
