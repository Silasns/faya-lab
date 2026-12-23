import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ItemMenu } from '../../../conteudo/modelos/menu';

/**
 * Link de um item do menu. Sabe abrir cada tipo de destino:
 * página (`rota`), seção da home (`secao`, rola até lá mesmo partindo de outra página)
 * e WhatsApp com a mensagem pronta. Usado no menu e, depois, no rodapé.
 */
@Component({
  selector: 'app-link-menu',
  imports: [RouterLink],
  host: { style: 'display: contents' },
  template: `
    @switch (item().tipo) {
      @case ('rota') {
        <a [class]="classe()" [routerLink]="item().destino" (click)="escolhido.emit()">{{
          texto()
        }}</a>
      }
      @case ('secao') {
        <a
          [class]="classe()"
          routerLink="/"
          [fragment]="item().destino"
          (click)="escolhido.emit()"
          >{{ texto() }}</a
        >
      }
      @case ('whatsapp') {
        <a
          [class]="classe()"
          [href]="whatsapp()"
          target="_blank"
          rel="noopener"
          (click)="escolhido.emit()"
          >{{ texto() }}</a
        >
      }
    }
  `,
})
export class LinkMenu {
  readonly item = input.required<ItemMenu>();
  /** Link do WhatsApp com a mensagem pronta (para itens do tipo `whatsapp`). */
  readonly whatsapp = input('');
  /** Texto no lugar do rótulo do item (por exemplo, a versão curta do botão no celular). */
  readonly rotulo = input('');
  /** Classes do `<a>`, como `botao botao--vermelho`. */
  readonly classe = input('');
  /** Disparado ao escolher o link (o menu do celular usa para fechar). */
  readonly escolhido = output();

  protected texto(): string {
    return this.rotulo() || this.item().rotulo;
  }
}
