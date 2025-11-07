import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClienteService } from '../../Services/cliente.service';
import { Cliente } from '../../Model/cliente/cliente.model';
import { Direccion } from '../../Model/direccion/direccion.model';

@Component({
  selector: 'app-cliente-getall',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './getall.component.html',
  styleUrls: ['./getall.component.css']
})
export class GetallComponent implements OnInit {
  titulo = 'Clientes';
  clientes: Cliente[] = [];
  error = '';

  addNombre = '';
  addApellidoPaterno = '';
  addApellidoMaterno = '';

  constructor(private clienteService: ClienteService, private router: Router) { }

  ngOnInit(): void { this.cargar(); }

  private combinar(objects: any[]): Cliente[] {
    const salida: Cliente[] = [];
    for (let i = 0; i < objects.length; i++) {
      const item = objects[i];
      if (item?.idCliente != null) {
        let dir: Direccion | null = null;
        const posible = objects[i + 1];
        if (posible && posible.idDireccion != null) {
          dir = {
            IdDireccion: posible.idDireccion,
            Calle: posible.calle ?? null,
            NumeroInterior: posible.numeroInterior ?? null,
            NumeroExterior: posible.numeroExterior ?? null,
            Colonia: posible.colonia
              ? {
                IdColonia: posible.colonia.idColonia ?? 0,
                Nombre: posible.colonia.nombre ?? null,
                CodigoPostal: posible.colonia.codigoPostal ?? null,
                Municipio: posible.colonia.municipio ?? null,
                Colonias: posible.colonia.colonias ?? null
              }
              : null
          } as any;
          i++;
        }
        salida.push({
          IdCliente: item.idCliente,
          Nombre: item.nombre,
          ApellidoPaterno: item.apellidoPaterno,
          ApellidoMaterno: item.apellidoMaterno,
          Direccion: dir ?? undefined
        } as any);
      }
    }
    return salida;
  }

  private cargar(): void {
    this.error = '';
    this.clienteService.getAll().subscribe({
      next: (res: any) => {
        const ok = res?.correct === true || res?.Correct === true;
        const objs = res?.objects ?? res?.Objects ?? [];
        this.clientes = ok ? this.combinar(objs) : [];
        if (!ok) this.error = 'No se encontraron clientes';
      },
      error: () => this.error = 'No se encontraron clientes'
    });
  }

  add(): void { this.router.navigate(['/cliente/nuevo']); }

  addQuick(): void {
    this.clienteService
      .add(this.addNombre, this.addApellidoPaterno, this.addApellidoMaterno)
      .subscribe({
        next: (r: any) => { if (r?.correct || r?.Correct) this.cargar(); },
        error: () => { }
      });
  }

  update(id: number): void { this.router.navigate(['/cliente/editar', id]); }

  delete(id: number): void {
    this.clienteService.delete(id).subscribe({
      next: () => this.cargar(),
      error: () => { }
    });
  }
}
