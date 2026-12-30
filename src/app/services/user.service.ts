import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { map, Observable, tap } from 'rxjs';


export const API_BASE_URL = 'http://localhost:7800/api/v1';

export interface ApiResponse<T = undefined> {
  status: number;
  success: boolean;
  message: string;
  code?: string;
  data?: T;
  date?: string;
}

export interface HealthData {
  date: string
  message: string
  status: string
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly http = inject(HttpClient)

  private readonly _healthRes = signal<HealthData | null>(null)
  readonly healthRes = this._healthRes.asReadonly();

  fetchHealth(): Observable<HealthData> {
    return this.http.get<ApiResponse<HealthData>>(`${API_BASE_URL}/user/health`).pipe(
      map((res) => {
        console.log("health Res:", res)
        if (!res.data) {
          throw new Error(res.message);
        }
        this._healthRes.set(res.data);
        return res.data;
      })
    )
  }
}
