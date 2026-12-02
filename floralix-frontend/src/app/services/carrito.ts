import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Producto } from './producto';
import { HttpClient } from '@angular/common/http'; 

export interface CartItem {
  producto: Producto;
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {
  
  // ¡AQUÍ ESTABA EL ERROR! Faltaba definir la URL del backend
  private apiUrl = 'http://localhost:8080/api/pedidos'; 

  // Usamos BehaviorSubject para que el header se entere en tiempo real
  private carritoSubject = new BehaviorSubject<CartItem[]>(this.obtenerDeLocalStorage());
  public carrito$ = this.carritoSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Agregar producto
  agregar(producto: Producto, cantidad: number) {
    const carrito = this.carritoSubject.value;
    const itemExistente = carrito.find(i => i.producto.id === producto.id);

    if (itemExistente) {
      itemExistente.cantidad += cantidad;
    } else {
      carrito.push({ producto, cantidad });
    }
    
    this.actualizarCarrito(carrito);
  }

  // Eliminar producto
  eliminar(productoId: number) {
    const carritoFiltrado = this.carritoSubject.value.filter(i => i.producto.id !== productoId);
    this.actualizarCarrito(carritoFiltrado);
  }

  // Vaciar carrito (útil para después de pagar)
  vaciar() {
    this.actualizarCarrito([]);
  }

  // Calcular total en soles
  obtenerTotal(): number {
    return this.carritoSubject.value.reduce((acc, item) => acc + (item.producto.precio * item.cantidad), 0);
  }

  // Saber cuántos productos hay (para el contador del header)
  obtenerCantidadTotal(): number {
    return this.carritoSubject.value.reduce((acc, item) => acc + item.cantidad, 0);
  }

  // Enviar el pedido al Backend (Spring Boot)
  pagarPedido() {
    const itemsFormateados = this.carritoSubject.value.map(item => ({
      productoId: item.producto.id,
      cantidad: item.cantidad
    }));

    // Hace el POST a http://localhost:8080/api/pedidos
    return this.http.post(this.apiUrl, { items: itemsFormateados });
  }

  private actualizarCarrito(carrito: CartItem[]) {
    this.carritoSubject.next(carrito);
    localStorage.setItem('floralix_carrito', JSON.stringify(carrito)); // Guardamos en el navegador
  }

  private obtenerDeLocalStorage(): CartItem[] {
    const data = localStorage.getItem('floralix_carrito');
    return data ? JSON.parse(data) : [];
  }
}