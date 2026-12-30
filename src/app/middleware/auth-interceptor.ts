import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { API_BASE_URL, AuthService } from '../services/auth.service';

const AUTH_SKIP_REFRESH_PATHS = ['/auth/login', '/auth/refresh', '/auth/logout'];
const AUTH_SKIP_BEARER_PATHS = ['/auth/login', '/auth/refresh'];

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  const isApiRequest = req.url.startsWith(API_BASE_URL);
  if (!isApiRequest) {
    return next(req);
  }

  const shouldSkipBearer = AUTH_SKIP_BEARER_PATHS.some((path) => req.url.includes(path));
  const shouldSkipRefresh = AUTH_SKIP_REFRESH_PATHS.some((path) => req.url.includes(path));

  const token = authService.getAccessToken();
  const authReq = req.clone({
    withCredentials: true,
    setHeaders: !shouldSkipBearer && token ? { Authorization: `Bearer ${token}` } : {},
  });

  return next(authReq).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse) || error.status !== 401 || shouldSkipRefresh) {
        return throwError(() => error);
      }

      const errorCode = authService.extractErrorCode(error);
      if (errorCode === 'ACCESS_TOKEN_REVOKED') {
        authService.handleSessionRevoked(authService.extractErrorMessage(error));
        return throwError(() => error);
      }

      return authService.refreshToken().pipe(
        switchMap((newToken) => {
          const retryReq = req.clone({
            withCredentials: true,
            setHeaders: {
              Authorization: `Bearer ${newToken}`,
            },
          });
          return next(retryReq);
        }),
        catchError((refreshError) => {
          authService.handleSessionRevoked(authService.extractErrorMessage(refreshError));
          return throwError(() => refreshError);
        })
      );
    })
  );
};
