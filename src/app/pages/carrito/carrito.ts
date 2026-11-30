import { Component, OnInit, inject, signal } from '@angular/core';
import { CarritoService } from '../../services/carrito';
import { Router, RouterLink } from '@angular/router';

interface CarritoItem {
  producto: {
    id: number;
    nombre: string;
    precio: number;
    imagenUrl: string;
  };
  cantidad: number;
  subtotal?: number;
}

interface CarritoData {
  id?: number;
  items: CarritoItem[];
  total?: number;
}

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class Carrito implements OnInit {
  public carritoService = inject(CarritoService);
  private router = inject(Router);

  mensaje = signal('');

  ngOnInit(): void {
    this.carritoService.obtenerCarrito().subscribe({
      error: () => this.router.navigate(['/login'])
    });
  }

  /** Calcula el total del carrito sumando precio × cantidad de cada item */
  calcularTotal(): number {
    const carrito = this.carritoService.carrito() as CarritoData | null;
    if (!carrito || !carrito.items || carrito.items.length === 0) {
      return 0;
    }
    return carrito.items.reduce((total: number, item: CarritoItem) => {
      return total + (item.producto.precio * item.cantidad);
    }, 0);
  }

  confirmar() {
    this.mensaje.set('Procesando...');
    this.carritoService.confirmarPedido().subscribe({
      next: (res: any) => {
        this.mensaje.set('✅ ¡Pedido confirmado! Total: S/. ' + res.total);
        this.carritoService.carrito.set(null);
        setTimeout(() => this.router.navigate(['/catalogo']), 3000);
      },
      error: (err: any) => this.mensaje.set('❌ Error: ' + err.error)
    });
  }
}