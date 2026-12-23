import { Component, input } from '@angular/core';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { PaginaEmBreve } from '../../shared/ui/pagina-em-breve/pagina-em-breve';

// Casca da página "Sobre". O conteúdo entra no Épico 5.
@Component({
  selector: 'app-sobre',
  imports: [PaginaEmBreve],
  template: `<app-pagina-em-breve [textos]="configuracoes().textos.sobre" />`,
})
export class Sobre {
  // Vem da rota (ver `resolve` em app.routes.ts).
  readonly configuracoes = input.required<Configuracoes>();
}
