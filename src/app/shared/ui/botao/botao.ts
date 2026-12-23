import { Directive, input } from '@angular/core';

export type VarianteBotao = 'preto' | 'vermelho' | 'claro';

/**
 * Botão inclinado da marca. Vale para `<a>` e `<button>`:
 *
 *   <a appBotao href="...">Preto (padrão)</a>
 *   <a appBotao="vermelho" routerLink="/eventos">Vermelho</a>
 *   <a appBotao="claro" href="...">Claro (para fundos escuros ou coloridos)</a>
 *
 * Hover, foco visível e a inclinação ficam em `.botao` no `src/styles.css`.
 */
@Directive({
  selector: '[appBotao]',
  host: {
    class: 'botao',
    '[class.botao--vermelho]': 'variante() === "vermelho"',
    '[class.botao--claro]': 'variante() === "claro"',
  },
})
export class Botao {
  /** Sem valor, o botão é preto. */
  readonly variante = input<VarianteBotao | ''>('', { alias: 'appBotao' });
}
