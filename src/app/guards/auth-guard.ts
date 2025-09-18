import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: any): boolean | UrlTree {
    const user = this.auth.getUser();
    const expectedRole = route.data['role'] as 'Pro' | 'Student';

    if (!user) {
      // Not logged in → redirect to login
      return this.router.parseUrl('/login');
    }

    if (expectedRole && user.role !== expectedRole) {
      // Role mismatch → redirect to dashboard of the correct role
      return this.router.parseUrl('/dashboard');
    }

    return true;
  }
}
