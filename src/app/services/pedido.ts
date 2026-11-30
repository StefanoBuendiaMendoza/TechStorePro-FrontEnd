import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PedidoService {
  private apiUrl = 'http://localhost:8080/api/pedidos';

  constructor(private http: HttpClient) { }

  obtenerTodos(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // NUEVOS MÉTODOS
  actualizarEstado(id: number, estado: string): Observable<any> {
    // Enviamos el estado como parámetro de URL (como lo configuramos en el backend)
    return this.http.patch<any>(`${this.apiUrl}/${id}/estado?estado=${estado}`, {});
  }

  eliminarPedido(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}