import { Component, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Configuracoes } from '../../../conteudo/modelos/configuracoes';
import { Menu } from '../../../conteudo/modelos/menu';
import { MenuPrincipal } from '../menu/menu';

/** Estrutura comum a todas as páginas: menu no topo e, no meio, a página da rota. */
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, MenuPrincipal],
  template: `
    <app-menu [configuracoes]="configuracoes()" [menu]="menu()" />
    <router-outlet />
  `,
})
export class Layout {
  // Vêm da rota (ver `resolve` em app.routes.ts).
  readonly configuracoes = input.required<Configuracoes>();
  readonly menu = input.required<Menu>();
}
