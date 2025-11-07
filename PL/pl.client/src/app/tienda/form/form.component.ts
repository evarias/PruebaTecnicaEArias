import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TiendaService } from '../../Services/tienda.service';
import { Tienda } from '../../Model/tienda/tienda.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-articulo-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit {
  titulo: string = 'Tienda';
  error: string = '';
  id: number = 0;
  sucursal: string = '';
  nueva: boolean = true;

  constructor(private route: ActivatedRoute, private router: Router, private tiendaService: TiendaService) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = Number(idParam);
      this.nueva = !(this.id > 0);
      if (this.id > 0) this.obtener();
    }
  }

  obtener(): void {
    this.tiendaService.getById(this.id).subscribe({
      next: (res: any) => {
        if ((res?.Correct ?? res?.correct) && (res?.Object ?? res?.object)) {
          const t = res.Object ?? res.object;
          this.sucursal = t.Sucursal ?? t.sucursal ?? '';
        }
      }
    });
  }

  guardar(): void {
    if (this.id > 0) {
      const tiendaActualizar: Tienda = { IdTienda: this.id, Sucursal: this.sucursal, Direccion: null as any };
      this.tiendaService.update(tiendaActualizar).subscribe({
        next: (r: any) => { if (r?.Correct ?? r?.correct) this.router.navigate(['/tienda']); }
      });
    } else {
      this.tiendaService.add(this.sucursal).subscribe({
        next: (r: any) => { if (r?.Correct ?? r?.correct) this.router.navigate(['/tienda']); }
      });
    }
  }
}
