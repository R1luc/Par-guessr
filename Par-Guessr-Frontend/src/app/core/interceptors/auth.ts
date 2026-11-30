import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { API_URL } from '../api';
import { Auth } from '../services/auth';

/** Injeta o JWT nas chamadas à API e, se o token expirar (401), volta para o login. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  const router = inject(Router);

  const paraApi = req.url.startsWith(API_URL);
  const token = auth.token();
  const requisicao =
    paraApi && token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(requisicao).pipe(
    catchError((erro: unknown) => {
      const ehAuth = req.url.includes('/auth/login') || req.url.includes('/auth/registro');
      if (erro instanceof HttpErrorResponse && erro.status === 401 && paraApi && !ehAuth) {
        auth.logout();
        router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
      }
      return throwError(() => erro);
    }),
  );
};
