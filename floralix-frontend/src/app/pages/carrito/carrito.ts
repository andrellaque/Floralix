import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { CarritoService, CartItem } from '../../services/carrito';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class Carrito implements OnInit {
  items: CartItem[] = [];
  total: number = 0;

  // Inyectamos Router para redirigir después de pagar
  constructor(private carritoService: CarritoService, private router: Router) {}

  ngOnInit() {
    this.carritoService.carrito$.subscribe(data => {
      this.items = data;
      this.total = this.carritoService.obtenerTotal();
    });
  }

  eliminar(id: number) {
    this.carritoService.eliminar(id);
  }

  pagar() {
    if (this.items.length === 0) return;

    this.carritoService.pagarPedido().subscribe({
      next: (res: any) => {
        alert(`¡Gracias por tu compra! 🎉 Tu pedido #${res.id} ha sido registrado por un total de S/ ${res.total}.`);
        this.carritoService.vaciar(); // Vaciamos el carrito
        this.router.navigate(['/productos']); // Volvemos al catálogo
      },
      error: (err) => {
        console.error(err);
        alert('Error al procesar el pedido. Revisa si hay stock suficiente o si tu sesión expiró.');
      }
    });
  }
}