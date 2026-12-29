import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export function adminGuard(): CanActivateFn {
  return async () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    await authService.whenReady();

    if (!authService.isAuthenticated()) {
      return router.createUrlTree(['/auth/login']);
    }

    const user = authService.getCurrentUser();
    if (user?.role !== 'ADMIN') {
      return router.createUrlTree(['/']);
    }

    if (user.mfaEnabled) {
      return true;
    }

    return router.createUrlTree(['/auth/mfa-setup']);
  };
}
