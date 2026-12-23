import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Página mostrada para qualquer endereço que não existe (rota "**").
@Component({
  selector: 'app-nao-encontrada',
  imports: [RouterLink],
  template: `
    <main class="pagina">
      <h1>Página não encontrada</h1>
      <p>O endereço que você abriu não existe ou mudou de lugar.</p>
      <div class="ctas">
        <a class="btn" routerLink="/">Ir para a home</a>
        <a routerLink="/eventos">Ver os eventos</a>
      </div>
    </main>
  `,
})
export class NaoEncontrada {}
