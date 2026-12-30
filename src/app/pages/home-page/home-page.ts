import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { single } from 'rxjs';

interface AuthHealth {
  date: string,
  message: string,
  status: string
}

@Component({
  imports: [],
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})
export class HomePage {
  private http = inject(HttpClient)
  dataAuth = signal<AuthHealth | null>(null);

  ngOnInit() {
    this.http.get<AuthHealth>(`http://0.0.0.0:7800/api/v1/auth/health`).subscribe((res) => {
      this.dataAuth.set(res);
      console.log("data dari auth: ", res)
    })
  }
}
