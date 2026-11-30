import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './services/auth';
import { CarritoService } from './services/carrito';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  authService = inject(AuthService);
  carritoService = inject(CarritoService);
  private router = inject(Router);

  mostrarCarrito = signal(false);
  mensajeCarrito = signal('');

  // Cargar carrito al iniciar (si está logueado)
  constructor() {
    if (this.authService.estaAutenticado()) {
      this.carritoService.obtenerCarrito().subscribe({
        error: () => {} // Ignoramos si no hay carrito aún
      });
    }
  }

  abrirCarrito() {
    this.mensajeCarrito.set('');
    if (this.authService.estaAutenticado()) {
      this.carritoService.obtenerCarrito().subscribe();
    }
    this.mostrarCarrito.set(true);
  }

  cerrarCarrito() {
    this.mostrarCarrito.set(false);
  }

  cambiarCantidad(prodId: number, cantidadActual: number, operacion: number) {
    const nueva = cantidadActual + operacion;
    if (nueva < 1) return; // No permitir 0 aquí, se elimina con el botón de basura
    this.carritoService.actualizarCantidad(prodId, nueva).subscribe();
  }

  eliminarItem(prodId: number) {
    this.carritoService.eliminarProducto(prodId).subscribe();
  }

  confirmar() {
    this.mensajeCarrito.set('Procesando...');
    this.carritoService.confirmarPedido().subscribe({
      next: (res) => {
        this.mensajeCarrito.set('✅ ¡Pedido confirmado! Total: S/. ' + res.total);
        this.carritoService.carrito.set(null); // Vaciar vista
        this.carritoService.cantidadItems.set(0);
        setTimeout(() => {
          this.cerrarCarrito();
          this.router.navigate(['/catalogo']);
        }, 2000);
      },
      error: (err) => this.mensajeCarrito.set('❌ ' + err.error)
    });
  }

  logout() {
    this.authService.logout();
    this.carritoService.carrito.set(null);
    this.carritoService.cantidadItems.set(0);
    this.router.navigate(['/login']);
  }
}