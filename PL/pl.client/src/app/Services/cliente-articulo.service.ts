import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ClienteArticuloService {
  private base = 'http://localhost:5081/api/ClienteArticulo'; 

  constructor(private http: HttpClient) { }

  Add(payload: { IdUsuario: number; IdArticulo: number }) {
    return this.http.post<{ correct: boolean; total: number }>(`${this.base}/Add`, payload);
  }
  GetCount(idUsuario: number) {
    return this.http.get<{ correct: boolean; total: number }>(`${this.base}/GetCount/${idUsuario}`);
  }
  GetCarrito(idUsuario: number) {
    return this.http.get<{ correct: boolean; total: number; items: any[] }>(`${this.base}/GetCarrito/${idUsuario}`);
  }
}
