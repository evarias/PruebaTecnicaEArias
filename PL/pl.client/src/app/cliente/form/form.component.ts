import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClienteService } from '../../Services/cliente.service';
import { Cliente } from '../../Model/cliente/cliente.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cliente-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit {
  id: number = 0;
  nombre: string = '';
  apellidoPaterno: string = '';
  apellidoMaterno: string = '';
  error: string = '';
  titulo: string = 'Cliente';

  constructor(private route: ActivatedRoute, private router: Router, private clienteService: ClienteService) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = Number(idParam);
      if (this.id > 0) this.getById();
    }
  }

  getById(): void {
    this.clienteService.getById(this.id).subscribe({
      next: (res: any) => {
       
        const ok = (res?.Correct ?? res?.correct) === true;
        const obj = (res?.Object ?? res?.object) as any;
        if (ok && obj) {
          this.id = obj.IdCliente ?? obj.idCliente ?? this.id;
          this.nombre = obj.Nombre ?? obj.nombre ?? '';
          this.apellidoPaterno = obj.ApellidoPaterno ?? obj.apellidoPaterno ?? '';
          this.apellidoMaterno = obj.ApellidoMaterno ?? obj.apellidoMaterno ?? '';
        } else {
          this.error = 'No se encontró el cliente';
        }
      },
      error: e => { console.error(e); this.error = 'Error al obtener'; }
    });
  }

  guardar(): void {
    if (this.id > 0) {
      const clienteActualizar: Cliente = {
        IdCliente: this.id,
        Nombre: this.nombre,
        ApellidoPaterno: this.apellidoPaterno,
        ApellidoMaterno: this.apellidoMaterno
      };
      this.clienteService.update(clienteActualizar).subscribe({
        next: (res: any) => { if (res?.Correct ?? res?.correct) this.router.navigate(['/cliente']); },
        error: e => { console.error(e); this.error = 'Error al actualizar'; }
      });
    } else {
      this.clienteService.add(this.nombre, this.apellidoPaterno, this.apellidoMaterno).subscribe({
        next: (res: any) => { if (res?.Correct ?? res?.correct) this.router.navigate(['/cliente']); },
        error: e => { console.error(e); this.error = 'Error al agregar'; }
      });
    }
  }
}
