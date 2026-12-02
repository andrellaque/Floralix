import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // <-- Importante

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink], // <-- Lo agregamos aquí
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio { }