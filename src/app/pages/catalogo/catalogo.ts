import { Component, OnInit, signal, inject } from '@angular/core';
import { ProductoService } from '../../services/producto';
import { CarritoService } from '../../services/carrito';
import { Producto } from '../../models/producto.model';
import { AuthService } from '../../services/auth';
@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class Catalogo implements OnInit {
  private productoService = inject(ProductoService);
  public carritoService = inject(CarritoService);
  public authService = inject(AuthService);
  
  productos = signal<Producto[]>([]);
  cargando = signal(true);
  mensaje = signal('');

  ngOnInit(): void {
    this.productoService.obtenerProductos().subscribe({
      next: (data) => {
        this.productos.set(data);
        this.cargando.set(false);
      },
      error: (err) => {
        console.error('Error al cargar productos', err);
        this.cargando.set(false);
      }
    });

    // Si el usuario está logueado, cargamos su carrito existente
    this.carritoService.obtenerCarrito().subscribe({
      error: (err) => console.log('Aún no inicia sesión o no tiene carrito')
    });
  }

  agregar(productoId: number) {
    this.mensaje.set('');
    this.carritoService.agregarProducto(productoId).subscribe({
      next: () => this.mensaje.set('✅ Producto agregado al carrito'),
      error: () => this.mensaje.set('❌ Error al agregar (¿Iniciaste sesión?)')
    });
  }
}