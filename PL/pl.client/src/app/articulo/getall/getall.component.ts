import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { jwtDecode } from 'jwt-decode';
import { CarritoStateService } from '../../Services/carrito-state.service';
import { ClienteArticuloService } from '../../Services/cliente-articulo.service';

@Component({
  selector: 'app-articulo-getall',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './getall.component.html',
  styleUrls: ['./getall.component.css']
})
export class GetallComponent implements OnInit {
  titulo = 'Artículos';
  articulos: any[] = [];     
  carrito: any[] = [];      
  articulosCount = 0;        
  error = '';

  constructor(
    private clienteArticuloService: ClienteArticuloService,
    private carritoState: CarritoStateService
  ) { }

  ngOnInit(): void {
    this.cargarArticulos();     
    this.syncCarritoFromApi();  
  }


  AddCarrito(idArticulo: number): void {
    const token = this.getCookie('token');
    if (!token) { alert('No se encontró token'); return; }
    const decoded: any = jwtDecode(token);
    const idUsuario = +decoded['nameid'];

    this.clienteArticuloService.Add({ IdUsuario: idUsuario, IdArticulo: idArticulo })
      .subscribe({
        next: (r: any) => {
          if (r?.correct) {
            this.articulosCount = r.total;
            this.carritoState.setCount(r.total);
            this.syncCarritoFromApi();
          }
        },
        error: (e) => console.error(e)
      });
  }

  syncCarritoFromApi(): void {
    const token = this.getCookie('token');
    if (!token) return;
    const decoded: any = jwtDecode(token);
    const idUsuario = +decoded['nameid'];

    this.clienteArticuloService.GetCarrito(idUsuario)
      .subscribe({
        next: (r: any) => {
          if (r?.correct) {
            this.articulosCount = r.total;
            this.carrito = r.items ?? [];
            this.carritoState.setCount(r.total);
          }
        },
        error: (e) => console.error(e)
      });
  }

  private getCookie(nombre: string): string | null {
    const nameEQ = nombre + '=';
    const ca = document.cookie.split(';');
    for (let c of ca) {
      while (c.charAt(0) === ' ') c = c.substring(1);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length);
    }
    return null;
  }

 
  private cargarArticulos(): void {
    
  }
}
