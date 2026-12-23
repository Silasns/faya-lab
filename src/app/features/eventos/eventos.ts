import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Botao } from '../../shared/ui/botao/botao';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { Evento } from '../../conteudo/modelos/evento';

// Casca da página "Eventos realizados". A lista de eventos entra no Épico 2.
@Component({
  selector: 'app-eventos',
  imports: [RouterLink, Botao],
  template: `
    @let textos = configuracoes().textos.eventos;
    <main class="pagina">
      <h1>{{ textos.titulo }}</h1>
      @if (eventos().length) {
        <ul>
          @for (evento of eventos(); track evento.slug) {
            <li>{{ evento.nome }}</li>
          }
        </ul>
      } @else {
        <p>{{ textos.texto }}</p>
      }
      <a appBotao routerLink="/">{{ textos.voltar }}</a>
    </main>
  `,
})
export class Eventos {
  // Vêm da rota (ver `resolve` em app.routes.ts).
  readonly configuracoes = input.required<Configuracoes>();
  readonly eventos = input.required<Evento[]>();
}
