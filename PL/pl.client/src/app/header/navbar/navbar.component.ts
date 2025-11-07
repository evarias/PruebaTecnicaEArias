import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { AuthService } from '../../auth/auth.service';
import { CarritoStateService } from '../../Services/carrito-state.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  standalone: false
})
export class NavbarComponent implements OnInit, OnDestroy {
  isAuthenticated = false;
  carritoCount = 0;

  private subs = new Subscription();

  constructor(
    private authService: AuthService,
    private carritoState: CarritoStateService,
    private router: Router
  ) { }

  ngOnInit(): void {
  
    this.subs.add(
      this.authService.authStatus$.subscribe(s => this.isAuthenticated = s)
    );

    this.subs.add(
      this.carritoState.carritoCount$.subscribe(n => this.carritoCount = n)
    );
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
