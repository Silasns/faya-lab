import { Component, input } from '@angular/core';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { PaginaEmBreve } from '../../shared/ui/pagina-em-breve/pagina-em-breve';

// Casca da página "Projetos". O conteúdo entra no Épico 4.
@Component({
  selector: 'app-projetos',
  imports: [PaginaEmBreve],
  template: `<app-pagina-em-breve [textos]="configuracoes().textos.projetos" />`,
})
export class Projetos {
  // Vem da rota (ver `resolve` em app.routes.ts).
  readonly configuracoes = input.required<Configuracoes>();
}
