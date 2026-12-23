import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

// Casca da página "Eventos realizados". A lista de eventos entra no Épico 2.
@Component({
  selector: 'app-eventos',
  imports: [RouterLink],
  template: `
    <main class="pagina">
      <h1>Eventos realizados</h1>
      <p>Em breve você encontra aqui as fotos dos eventos da FAYA LAB.</p>
      <a class="btn" routerLink="/">Voltar para a home</a>
    </main>
  `,
})
export class Eventos {}
