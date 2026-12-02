import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio'; 
import { LoginComponent } from './pages/login/login';
import { Productos } from './pages/productos/productos';
import { Contacto } from './pages/contacto/contacto';
import { Carrito } from './pages/carrito/carrito'; // <-- IMPORTANTE

export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'login', component: LoginComponent },
  { path: 'productos', component: Productos },
  { path: 'contacto', component: Contacto },
  { path: 'carrito', component: Carrito }, // <-- IMPORTANTE
  { path: '**', redirectTo: '' }
];