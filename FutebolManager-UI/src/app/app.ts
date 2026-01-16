import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // Só precisa disso pra funcionar o <router-outlet>
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // A classe fica vazia! Sem usuario, sem senha, sem função.
}