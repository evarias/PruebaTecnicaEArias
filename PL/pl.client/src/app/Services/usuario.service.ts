import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private getUserUrl = 'http://localhost:5065/api/Usuario/GetUser'; 
  constructor(private http: HttpClient) { }

  login(email: string, password: string): Observable<string> {
    const body = { Email: email, Password: password };
    console.log('[USR-SVC] POST =>', this.getUserUrl, body);

    return this.http.post(this.getUserUrl, body, {
      responseType: 'text' 
    }).pipe(
      tap({
        next: (token) => console.log('[USR-SVC] token recibido:', token),
        error: (e) => console.error('[USR-SVC] error:', e)
      })
    );
  }
}
