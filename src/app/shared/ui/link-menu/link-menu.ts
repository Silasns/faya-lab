import { Component, input, output } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ItemMenu } from '../../../conteudo/modelos/menu';

/**
 * Link de um item do menu. Sabe abrir cada tipo de destino:
 * página (`rota`), seção da home (`secao`, rola até lá mesmo partindo de outra página)
 * e WhatsApp com a mensagem pronta. Usado no menu e no rodapé.
 */
@Component({
  selector: 'app-link-menu',
  imports: [RouterLink, NgTemplateOutlet],
  host: { style: 'display: contents' },
  template: `
    <ng-template #conteudo>
      {{ rotulo() || item().rotulo }}
      @if (seta()) {
        <img class="botao__seta" [src]="seta()" alt="" aria-hidden="true" />
      }
    </ng-template>

    @switch (item().tipo) {
      @case ('rota') {
        <a [class]="classe()" [routerLink]="item().destino" (click)="escolhido.emit()">
          <ng-container [ngTemplateOutlet]="conteudo" />
        </a>
      }
      @case ('secao') {
        <a [class]="classe()" routerLink="/" [fragment]="item().destino" (click)="escolhido.emit()">
          <ng-container [ngTemplateOutlet]="conteudo" />
        </a>
      }
      @case ('whatsapp') {
        <a
          [class]="classe()"
          [href]="whatsapp()"
          target="_blank"
          rel="noopener"
          (click)="escolhido.emit()"
        >
          <ng-container [ngTemplateOutlet]="conteudo" />
        </a>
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
  /** Seta ↗ depois do texto (caminho do SVG); vazio não mostra seta. */
  readonly seta = input('');
  /** Classes do `<a>`, como `botao botao--vermelho`. */
  readonly classe = input('');
  /** Disparado ao escolher o link (o menu do celular usa para fechar). */
  readonly escolhido = output();
}
