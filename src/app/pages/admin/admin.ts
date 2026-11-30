  import { Component, OnInit, signal, inject } from '@angular/core';
  import { FormsModule } from '@angular/forms';
  import { ProductoService } from '../../services/producto';
  import { Producto } from '../../models/producto.model';
  import { PedidoService } from '../../services/pedido';
  import { DatePipe } from '@angular/common';
  @Component({
    selector: 'app-admin',
    standalone: true,
    imports: [FormsModule, DatePipe],
    templateUrl: './admin.html',
    styleUrl: './admin.css'
  })
  export class Admin implements OnInit {
    private productoService = inject(ProductoService);
    private pedidoService = inject(PedidoService);

    productos = signal<Producto[]>([]);
    cargando = signal(true);
    pedidos = signal<any[]>([]); 
    mensajePedido = signal('');
    mensajeProducto = signal('');

    // Formulario
    productoForm = {
      id: null as number | null,
      nombre: '',
      descripcion: '',
      precio: 0,
      stock: 0,
      imagenUrl: '',
      activo: true
    };

    ngOnInit(): void {
      this.cargarProductos();
      this.cargarPedidos();
    }

    cargarProductos(): void {
      this.cargando.set(true);
      this.productoService.obtenerProductosAdmin().subscribe({
        next: (data) => {
          this.productos.set(data);
          this.cargando.set(false);
        },
        error: (err) => {
          console.error('Error al cargar productos', err);
          this.cargando.set(false);
        }
      });
    }

    cargarPedidos(): void {
      this.pedidoService.obtenerTodos().subscribe({
        next: (data) => this.pedidos.set(data),
        error: (err) => console.error('Error al cargar pedidos', err)
      });
    }

    guardarProducto(): void {
      this.mensajeProducto.set('');
      
      // Validación
      if (!this.productoForm.nombre || this.productoForm.precio < 0 || this.productoForm.stock < 0) {
        this.mensajeProducto.set('❌ Completa los campos correctamente (sin negativos).');
        return;
      }

      if (this.productoForm.id) {
        // EDITAR
        this.productoService.actualizarProducto(this.productoForm.id, this.productoForm).subscribe({
          next: () => {
            this.mensajeProducto.set('✅ Producto actualizado.');
            this.cancelarEdicion();
            this.cargarProductos();
          },
          error: () => this.mensajeProducto.set('❌ Error al actualizar.')
        });
      } else {
        // CREAR
        this.productoService.crearProducto(this.productoForm).subscribe({
          next: () => {
            this.mensajeProducto.set('✅ Producto creado.');
            this.resetForm();
            this.cargarProductos();
          },
          error: () => this.mensajeProducto.set('❌ Error al crear.')
        });
      }
    }

    editarProducto(p: Producto): void {
      this.productoForm = { ...p };
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    eliminarProducto(id: number): void {
      if (confirm('¿Seguro que quieres eliminar este producto?')) {
        this.productoService.eliminarProducto(id).subscribe({
          next: () => {
            this.productos.update(p => p.filter(prod => prod.id !== id));
            this.mensajeProducto.set('✅ Producto eliminado.');
          },
          error: () => this.mensajeProducto.set('❌ Error al eliminar.')
        });
      }
    }
    cambiarEstadoPedido(pedido: any, nuevoEstado: string) {
      this.pedidoService.actualizarEstado(pedido.id, nuevoEstado).subscribe({
        next: (actualizado) => {
          // Actualizamos el pedido en la señal local para que la pantalla cambie al instante
          this.pedidos.update(pedidos => 
            pedidos.map(p => p.id === actualizado.id ? actualizado : p)
          );
          this.mensajePedido.set('✅ Estado del pedido #' + actualizado.id + ' actualizado a ' + actualizado.estado);
        },
        error: () => this.mensajePedido.set('❌ Error al cambiar estado')
      });
    }

    eliminarPedido(id: number) {
      if(confirm('¿Seguro que quieres eliminar el pedido #' + id + '?')) {
        this.pedidoService.eliminarPedido(id).subscribe({
          next: () => {
            this.pedidos.update(pedidos => pedidos.filter(p => p.id !== id));
            this.mensajePedido.set('✅ Pedido eliminado correctamente.');
          },
          error: () => this.mensajePedido.set('❌ Error al eliminar el pedido.')
        });
      }
    }
    cancelarEdicion(): void {
      this.resetForm();
    }

    private resetForm(): void {
      this.productoForm = { id: null, nombre: '', descripcion: '', precio: 0, stock: 0, imagenUrl: '', activo: true };
    }


    onFileSelected(event: any): void {
      const file = event.target.files[0];
      if (file) {
        const formData = new FormData();
        formData.append('file', file);

        this.mensajeProducto.set('Subiendo imagen...');

        this.productoService.subirImagen(formData).subscribe({
          next: (url) => {
            this.productoForm.imagenUrl = url;
            this.mensajeProducto.set('✅ Imagen cargada correctamente.');
          },
          error: (err) => {
            this.mensajeProducto.set('❌ Error al subir imagen.');
            console.error(err);
          }
        });
      }
    }
  }