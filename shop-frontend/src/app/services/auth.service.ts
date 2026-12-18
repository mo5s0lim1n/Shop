import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    const token = btoa(`${username}:${password}`);

    const headers = new HttpHeaders({
      Authorization: `Basic ${token}`,
    });

    return this.http
      .get(`${this.apiUrl}/products?page=0&size=1`, { headers })
      .pipe(
        tap(() => {
          sessionStorage.setItem('authToken', token);
          sessionStorage.setItem(
            'role',
            username === 'admin' ? 'ADMIN' : 'CUSTOMER',
          );
          sessionStorage.setItem('username', username);
        }),
      );
  }

  logout(): void {
    sessionStorage.clear();
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('authToken');
  }

  getRole(): string | null {
    return sessionStorage.getItem('role');
  }

  getUsername(): string | null {
    return sessionStorage.getItem('username');
  }
}
