import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductoService, Producto } from '../../services/producto';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { CarritoService } from '../../services/carrito';
@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {
  productos: Producto[] = [];
  username = '';
  
  // Control del formulario (Editar vs Crear)
  idEditando: number | null = null; 
  
  // Control del Modal (Ventana emergente)
  mostrarModal = false; 

  // Control de cantidades para el carrito
  cantidades: { [key: number]: number } = {};

  // Objeto para guardar los datos del formulario
  nuevoProducto: Producto = {
    nombre: '', descripcion: '', precio: 0, stock: 0, categoria: '', imagenUrl: ''
  };

  constructor(
    private productoService: ProductoService, 
    private authService: AuthService,
    private carritoService: CarritoService,
    private router: Router,
    private cdRef: ChangeDetectorRef 
    
  ) {}

  ngOnInit() {
    this.username = localStorage.getItem('username') || '';
    this.listarProductos();
  }

  listarProductos() {
    this.productoService.listar().subscribe({
      next: (data) => {
        this.productos = data;
        
        // Inicializar la cantidad en 1 para cada producto
        this.productos.forEach(p => {
          if (p.id && !this.cantidades[p.id]) {
            this.cantidades[p.id] = 1;
          }
        });
        
        this.cdRef.detectChanges(); 
      },
      error: (err) => console.error('Error al cargar', err)
    });
  }

  // --- LÓGICA PARA EL CARRITO ---
  aumentar(id: number) { 
    this.cantidades[id]++; 
  }
  
  disminuir(id: number) { 
    if (this.cantidades[id] > 1) {
      this.cantidades[id]--; 
    }
  }
  
    // Reemplaza tu método actual por este:
  agregarAlCarrito(producto: Producto) {
    const cant = this.cantidades[producto.id!];
    this.carritoService.agregar(producto, cant);
    alert(`🛒 ¡Agregaste ${cant} "${producto.nombre}" al carrito!`);
  }

  // --- LÓGICA DEL MODAL ---
  abrirModal() {
    this.resetFormulario();
    this.mostrarModal = true;
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.resetFormulario();
  }

  // --- MÉTODO UNIFICADO PARA CREAR Y ACTUALIZAR ---
  guardarProducto() {
    if (this.idEditando !== null) {
      // ACTUALIZAR
      this.productoService.actualizar(this.idEditando, this.nuevoProducto).subscribe({
        next: () => {
          alert('Producto actualizado con éxito');
          this.cerrarModal();
          this.listarProductos();
        },
        error: (err) => alert('Error al actualizar el producto')
      });
    } else {
      // CREAR
      this.productoService.crear(this.nuevoProducto).subscribe({
        next: () => {
          alert('¡Producto registrado con éxito!');
          this.cerrarModal();
          this.listarProductos();
        },
        error: (err) => alert('Error al registrar el producto')
      });
    }
  }

  // Abre el modal y carga los datos del producto a editar
  editarProducto(producto: Producto) {
    this.nuevoProducto = { ...producto }; 
    this.idEditando = producto.id!;
    this.mostrarModal = true;
  }

  // Elimina un producto
  eliminarProducto(id: number) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
      this.productoService.eliminar(id).subscribe({
        next: () => {
          this.listarProductos();
        },
        error: (err) => alert('Error al eliminar el producto')
      });
    }
  }

  // Limpia el formulario y quita el modo edición
  resetFormulario() {
    this.nuevoProducto = { nombre: '', descripcion: '', precio: 0, stock: 0, categoria: '', imagenUrl: '' };
    this.idEditando = null;
  }

  cerrarSesion() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}