import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) { }

  canActivate(): boolean {
    const token = this.authService.getToken();

    if (token) {
      // Si hay token en la cookie → permite acceso
      return true;
    } else {
      // Si no hay token → redirige al login
      this.router.navigate(['/']);
      return false;
    }
  }
}
