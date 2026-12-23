import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Configuracoes } from '../../../conteudo/modelos/configuracoes';

// Página mostrada para qualquer endereço que não existe (rotas "404" e "**").
@Component({
  selector: 'app-nao-encontrada',
  imports: [RouterLink],
  template: `
    @let textos = configuracoes().textos.naoEncontrada;
    <main class="pagina">
      <h1>{{ textos.titulo }}</h1>
      <p>{{ textos.texto }}</p>
      <div class="ctas">
        <a class="btn" routerLink="/">{{ textos.irParaHome }}</a>
        <a routerLink="/eventos">{{ textos.verEventos }}</a>
      </div>
    </main>
  `,
})
export class NaoEncontrada {
  // Vem da rota (ver `resolve` em app.routes.ts).
  readonly configuracoes = input.required<Configuracoes>();
}
