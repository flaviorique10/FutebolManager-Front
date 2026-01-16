import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { ITime, Time } from '../../services/time';

@Component({
  selector: 'app-times',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './times.html',
  styleUrl: './times.css'
})
export class Times {
  // Agora usamos ITime aqui
  listaDeTimes: ITime[] = [];

  // E injetamos o TimeService aqui
  constructor(private time: Time, private cdr: ChangeDetectorRef) {
    this.buscarTimes();
  }

  buscarTimes() {
    this.time.getTimes().subscribe({
      next: (dados) => {
        console.log("Sucesso:", dados);
        this.listaDeTimes = dados;
        this.cdr.detectChanges();
      },
      error: (erro) => {
        console.error("Erro:", erro);
      }
    });
  }
}
