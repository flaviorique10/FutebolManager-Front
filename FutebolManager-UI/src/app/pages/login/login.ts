import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";

@Component({
  selector: "app-login",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./login.html",
  styleUrl: "./login.css",
})
export class Login {
  //Criando variaveis para guardar os valores dos inputs
  usuario = "";
  senha = "";

  constructor(private router: Router) {}

  //Criando função que o botão vai chamar
  fazerLogin() {
    console.log("tentando logar...");
    console.log("Usuario digitado:" +  this.usuario);
    console.log("Senha digitada:" +  this.senha);

    //validação simples
    if (this.usuario === "admin" && this.senha === "1234")  {
      this.router.navigate(['/times']);
    } else {
      alert("Usuário ou senha incorretos.");
    }
  }
}