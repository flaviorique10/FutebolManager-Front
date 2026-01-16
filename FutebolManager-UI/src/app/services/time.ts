import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface ITime {
  id?: number;
  nome: string;
  sigla: string;
  anoFundacao: number;
  estadio: string;
}

@Injectable({
  providedIn: 'root',
})
export class Time {
  //url do backend
  private apiUrl = "https://localhost:7288/api/Times"

  // Injetamos o HttpClient para poder fazer chamadas na internet
  constructor(private http: HttpClient) {}

  // Função que busca a lista de times
  getTimes(): Observable<ITime[]> {
    return this.http.get<ITime[]>(this.apiUrl);
  }
}
