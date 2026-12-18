
import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';

import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {

    const token = sessionStorage.getItem('authToken');

    if (token) {
      const authRequest = request.clone({
        setHeaders: {
          Authorization: `Basic ${token}`
        }
      });

      return next.handle(authRequest);
    }

    return next.handle(request);
  }
}
