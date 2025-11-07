import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CarritoStateService {
  private carritoCount = new BehaviorSubject<number>(0);
  carritoCount$ = this.carritoCount.asObservable();

  setCount(count: number) { this.carritoCount.next(count); }
  getCount(): number { return this.carritoCount.getValue(); }
  increment() { this.carritoCount.next(this.carritoCount.getValue() + 1); }
  reset() { this.carritoCount.next(0); }
}
