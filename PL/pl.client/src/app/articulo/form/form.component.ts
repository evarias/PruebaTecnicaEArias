import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ArticuloService } from '../../Services/articulo.service';
import { Articulo } from '../../Model/articulo/articulo.model';

@Component({
  selector: 'app-articulo-form',
  standalone: false,
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit {
  idArticulo: number = 0;
  codigo: string = '';
  descripcion: string = '';
  precio: number = 0;
  stock: number = 0;
  error: string = '';
  titulo: string = 'Artículo';

  constructor(private route: ActivatedRoute, private router: Router, private articuloService: ArticuloService) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.idArticulo = Number(idParam);
      if (this.idArticulo > 0) this.getById();
    }
  }

  guardar(): void {
    this.idArticulo > 0 ? this.update() : this.add();
  }

  getById(): void {
    this.articuloService.getById(this.idArticulo).subscribe({
      next: res => {
        if (res && res.Correct && res.Object) {
          const a = res.Object as Articulo;
          this.idArticulo = a.IdArticulo;
          this.codigo = a.Codigo;
          this.descripcion = a.Descripcion;
          this.precio = a.Precio;
          this.stock = a.Stock;
        }
      },

      error: e => console.error(e)
    });
  }

  add(): void {
    const articuloAgregar: Articulo = {
      IdArticulo: 0,
      Codigo: this.codigo,
      Descripcion: this.descripcion,
      Precio: this.precio,
      Stock: this.stock
    };
    this.articuloService.add(articuloAgregar).subscribe({
      next: (r: any) => { if (r?.correct ?? r?.Correct) this.router.navigate(['/articulo']); },
      error: e => { console.error(e); this.error = 'Error al agregar'; }
    });
  }

  update(): void {
    const articuloActualizar: Articulo = {
      IdArticulo: this.idArticulo,
      Codigo: this.codigo,
      Descripcion: this.descripcion,
      Precio: this.precio,
      Stock: this.stock,
      Articulos: []
    };
    this.articuloService.update(articuloActualizar).subscribe({
      next: (r: any) => { if (r?.correct ?? r?.Correct) this.router.navigate(['/articulo']); },
      error: e => { console.error(e); this.error = 'Error al actualizar'; }
    });
  }
}
