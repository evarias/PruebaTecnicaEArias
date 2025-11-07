import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TiendaService } from '../../Services/tienda.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tienda-getall',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './getall.component.html',
  styleUrls: ['./getall.component.css']
})
export class TiendaGetallComponent {
  titulo = 'Tiendas';
  error = '';
  tiendas: any[] = [];

  constructor(private tiendaService: TiendaService, private router: Router) { this.getAll(); }

  getAll(): void {
    this.tiendaService.getAll().subscribe({
      next: (res: any) => { this.tiendas = (res?.correct && Array.isArray(res.objects)) ? res.objects : []; },
      error: () => this.error = 'Error al cargar'
    });
  }

  add(): void { this.router.navigate(['/tienda/nuevo']); }
  addQuick(): void {
    this.tiendaService.add('perlas').subscribe({ next: () => this.getAll() });
  }
  edit(id: number): void { this.router.navigate(['/tienda/editar', id]); }
  delete(id: number): void {
    this.tiendaService.delete(id).subscribe({ next: () => this.getAll() });
  }
}
