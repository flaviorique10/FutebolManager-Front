import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Times } from './pages/times/times';

export const routes: Routes = [
    // Se o endereço vazio, manda para /login
    {path: "", redirectTo: "login", pathMatch: "full"},

    // Define o caminho /login para o Login
    {path: "login", component: Login},

    // Rota de time
    {path: "times", component: Times}
];
