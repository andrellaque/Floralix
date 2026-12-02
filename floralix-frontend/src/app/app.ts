import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth';
import { CarritoService } from './services/carrito'; // <-- IMPORTANTE

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  cantidadCarrito = 0;

  get username(): string | null {
    return localStorage.getItem('username');
  }

  constructor(
    private authService: AuthService, 
    private router: Router,
    private carritoService: CarritoService // <-- IMPORTANTE
  ) {}

  ngOnInit() {
    // Nos suscribimos para que el numerito cambie al instante
    this.carritoService.carrito$.subscribe(items => {
      this.cantidadCarrito = items.reduce((acc, item) => acc + item.cantidad, 0);
    });
  }

  cerrarSesion() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}