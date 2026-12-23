import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TextosPaginaSimples } from '../../../conteudo/modelos/configuracoes';
import { Botao } from '../botao/botao';

/** Casca de página que ainda não tem conteúdo: título, um aviso e o caminho de volta. */
@Component({
  selector: 'app-pagina-em-breve',
  imports: [RouterLink, Botao],
  template: `
    <main class="pagina">
      <h1>{{ textos().titulo }}</h1>
      <p>{{ textos().texto }}</p>
      <a appBotao routerLink="/">{{ textos().voltar }}</a>
    </main>
  `,
})
export class PaginaEmBreve {
  readonly textos = input.required<TextosPaginaSimples>();
}
