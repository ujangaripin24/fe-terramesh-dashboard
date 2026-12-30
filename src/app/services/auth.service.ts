import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  Observable,
  catchError,
  finalize,
  map,
  of,
  shareReplay,
  switchMap,
  tap,
  throwError,
} from 'rxjs';

export const API_BASE_URL = 'http://localhost:7800/api/v1';

export interface ApiResponse<T = undefined> {
  status: number;
  success: boolean;
  message: string;
  code?: string;
  data?: T;
  date?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthTokenData {
  access_token: string;
  expires_in: number;
}

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  role: string;
  provider: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface AuthNotice {
  type: 'error' | 'success' | 'info';
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _accessToken = signal<string | null>(null);
  private readonly _currentUser = signal<UserProfile | null>(null);
  private readonly _isCheckingAuth = signal<boolean>(false);
  private readonly _authNotice = signal<AuthNotice | null>(null);

  private refreshInFlight$: Observable<string> | null = null;
  private hasAttemptedSessionRestore = false;

  readonly accessToken = this._accessToken.asReadonly();
  readonly currentUser = this._currentUser.asReadonly();
  readonly isCheckingAuth = this._isCheckingAuth.asReadonly();
  readonly authNotice = this._authNotice.asReadonly();
  readonly isAuthenticated = computed(() => !!this._accessToken() && !!this._currentUser());

  getAccessToken(): string | null {
    return this._accessToken();
  }

  setNotice(notice: AuthNotice | null): void {
    this._authNotice.set(notice);
  }

  clearNotice(): void {
    this._authNotice.set(null);
  }

  extractErrorMessage(error: unknown, fallback = 'Terjadi kesalahan, silakan coba lagi'): string {
    if (error instanceof HttpErrorResponse) {
      const apiErr = error.error as Partial<ApiResponse> | null;
      if (apiErr?.message) {
        return apiErr.message;
      }
      if (error.status === 0) {
        return 'Tidak dapat terhubung ke server backend';
      }
    }
    return fallback;
  }

  extractErrorCode(error: unknown): string | undefined {
    if (error instanceof HttpErrorResponse) {
      const apiErr = error.error as Partial<ApiResponse> | null;
      return apiErr?.code;
    }
    return undefined;
  }

  login(payload: LoginPayload): Observable<ApiResponse<AuthTokenData>> {
    this.clearNotice();
    return this.http
      .post<ApiResponse<AuthTokenData>>(`${API_BASE_URL}/auth/login`, payload, {
        withCredentials: true,
      })
      .pipe(
        switchMap((loginRes) => {
          const token = loginRes.data?.access_token;
          if (!token) {
            return throwError(() => new Error(loginRes.message));
          }
          this._accessToken.set(token);
          this.hasAttemptedSessionRestore = true;
          return this.fetchProfile().pipe(map(() => loginRes));
        })
      );
  }

  fetchProfile(): Observable<UserProfile> {
    return this.http
      .get<ApiResponse<UserProfile>>(`${API_BASE_URL}/auth/profile`, {
        withCredentials: true,
      })
      .pipe(
        map((res) => {
          if (!res.data) {
            throw new Error(res.message);
          }
          this._currentUser.set(res.data);
          return res.data;
        })
      );
  }

  refreshToken(): Observable<string> {
    if (this.refreshInFlight$) {
      return this.refreshInFlight$;
    }

    this.refreshInFlight$ = this.http
      .post<ApiResponse<AuthTokenData>>(
        `${API_BASE_URL}/auth/refresh`,
        {},
        { withCredentials: true }
      )
      .pipe(
        map((res) => {
          const token = res.data?.access_token;
          if (!token) {
            throw new Error(res.message);
          }
          this._accessToken.set(token);
          return token;
        }),
        finalize(() => {
          this.refreshInFlight$ = null;
        }),
        shareReplay(1)
      );

    return this.refreshInFlight$;
  }

  /**
   * Dipanggil oleh authGuard sebelum masuk ke /dashboard.
   * Menampilkan splash screen, refresh access token jika belum ada di memory,
   * lalu memverifikasi sesi ke endpoint /profile.
   */
  verifySessionForProtectedRoute(): Observable<boolean> {
    this._isCheckingAuth.set(true);

    const ensureToken$ = this._accessToken()
      ? of(this._accessToken()!)
      : this.refreshToken();

    return ensureToken$.pipe(
      switchMap(() => this.fetchProfile()),
      map(() => {
        this.hasAttemptedSessionRestore = true;
        return true;
      }),
      catchError((err) => {
        this.clearSessionState();
        this.hasAttemptedSessionRestore = true;
        const message = this.extractErrorMessage(err);
        this.setNotice({ type: 'error', message });
        return of(false);
      }),
      finalize(() => {
        this._isCheckingAuth.set(false);
      })
    );
  }

  /**
   * Dipanggil oleh guestGuard di halaman /login.
   * Jika user sudah punya sesi aktif (atau cookie refresh masih valid), arahkan ke /dashboard.
   */
  checkSessionForGuestRoute(): Observable<boolean> {
    if (this.isAuthenticated()) {
      return of(true);
    }

    if (this.hasAttemptedSessionRestore) {
      return of(false);
    }

    this._isCheckingAuth.set(true);

    return this.refreshToken().pipe(
      switchMap(() => this.fetchProfile()),
      map(() => {
        this.hasAttemptedSessionRestore = true;
        return true;
      }),
      catchError(() => {
        this.clearSessionState();
        this.hasAttemptedSessionRestore = true;
        return of(false);
      }),
      finalize(() => {
        this._isCheckingAuth.set(false);
      })
    );
  }

  logout(): Observable<ApiResponse> {
    return this.http
      .post<ApiResponse>(`${API_BASE_URL}/auth/logout`, {}, { withCredentials: true })
      .pipe(
        tap((res) => {
          this.clearSessionState();
          this.setNotice({
            type: 'success',
            message: res.message,
          });
          this.router.navigate(['/login']);
        }),
        catchError((err) => {
          const message = this.extractErrorMessage(err, 'Sesi berakhir, silakan login kembali');
          this.clearSessionState();
          this.setNotice({ type: 'info', message });
          this.router.navigate(['/login']);
          return of({
            status: 200,
            success: false,
            message,
          });
        })
      );
  }

  handleSessionRevoked(message: string): void {
    this.clearSessionState();
    this.setNotice({ type: 'error', message });
    this.router.navigate(['/login']);
  }

  clearSessionState(): void {
    this._accessToken.set(null);
    this._currentUser.set(null);
  }
}
