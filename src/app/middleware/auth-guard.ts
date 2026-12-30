import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.verifySessionForProtectedRoute().pipe(
    map((isValid) => (isValid ? true : router.createUrlTree(['/login'])))
  );
};

export const guestGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.checkSessionForGuestRoute().pipe(
    map((isLoggedIn) => (isLoggedIn ? router.createUrlTree(['/dashboard']) : true))
  );
};
