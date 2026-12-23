import { Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Configuracoes } from '../../../conteudo/modelos/configuracoes';
import { Menu } from '../../../conteudo/modelos/menu';
import { MenuPrincipal } from '../menu/menu';
import { Rodape } from '../rodape/rodape';

/** Estrutura comum a todas as páginas: menu no topo, a página da rota no meio e o rodapé. */
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, MenuPrincipal, Rodape],
  template: `
    <app-menu [configuracoes]="configuracoes()" [menu]="menu()" />
    <router-outlet />
    <app-rodape [configuracoes]="configuracoes()" [menu]="menu()" />
  `,
})
export class Layout {
  // Vêm da rota (ver `resolve` em app.routes.ts).
  readonly configuracoes = input.required<Configuracoes>();
  readonly menu = input.required<Menu>();
}
