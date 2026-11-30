import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  private apiUrl = 'http://localhost:8080/api/carrito';
  private pedidosUrl = 'http://localhost:8080/api/pedidos';

  carrito = signal<any>(null);
  cantidadItems = signal<number>(0); // Para mostrar un contador en el botón

  constructor(private http: HttpClient) { }

  private actualizarCantidadItems() {
    const items = this.carrito()?.items || [];
    // Sumamos las cantidades de todos los items
    this.cantidadItems.set(items.reduce((acc: number, item: any) => acc + item.cantidad, 0));
  }

  obtenerCarrito(): Observable<any> {
    return this.http.get<any>(this.apiUrl).pipe(
      tap(res => {
        this.carrito.set(res);
        this.actualizarCantidadItems();
      })
    );
  }

  agregarProducto(productoId: number, cantidad: number = 1): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/producto/${productoId}?cantidad=${cantidad}`, {}).pipe(
      tap(res => {
        this.carrito.set(res);
        this.actualizarCantidadItems();
      })
    );
  }

  actualizarCantidad(productoId: number, nuevaCantidad: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/producto/${productoId}?cantidad=${nuevaCantidad}`, {}).pipe(
      tap(res => {
        this.carrito.set(res);
        this.actualizarCantidadItems();
      })
    );
  }

  eliminarProducto(productoId: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/producto/${productoId}`).pipe(
      tap(res => {
        this.carrito.set(res);
        this.actualizarCantidadItems();
      })
    );
  }

  confirmarPedido(): Observable<any> {
    return this.http.post<any>(this.pedidosUrl, {});
  }
}