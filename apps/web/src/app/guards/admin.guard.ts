import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export function adminGuard(): CanActivateFn {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isAuthenticated()) {
      router.navigate(['/auth/login']);
      return false;
    }

    const user = authService.getCurrentUser();
    if (user?.role === 'ADMIN') {
      if (user.mfaEnabled) {
        return true;
      } else {
        router.navigate(['/auth/mfa-setup']);
        return false;
      }
    }

    router.navigate(['/']);
    return false;
  };
}
