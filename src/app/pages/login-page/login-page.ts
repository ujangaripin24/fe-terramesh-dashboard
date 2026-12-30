import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { ButtonComponent } from '../../components/button-component/button-component';
import { AuthService } from '../../services/auth.service';
import { CardComponent } from '../../components/card-component/card-component';

@Component({
  imports: [ReactiveFormsModule, RouterLink, ButtonComponent, CardComponent],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly isLoading = signal(false);
  protected readonly showPassword = signal(false);
  protected readonly authNotice = this.authService.authNotice;

  protected readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  togglePasswordVisibility(): void {
    this.showPassword.update((v) => !v);
  }

  onSubmit(): void {
    if (this.loginForm.invalid || this.isLoading()) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.authService.clearNotice();

    const { email, password } = this.loginForm.getRawValue();

    this.authService
      .login({ email: email.trim(), password })
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: () => {
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          const message = this.authService.extractErrorMessage(err);
          this.authService.setNotice({ type: 'error', message });
        },
      });
  }
}
