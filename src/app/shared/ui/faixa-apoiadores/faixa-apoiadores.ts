import { Component, computed, input } from '@angular/core';
import { Apoiador } from '../../../conteudo/modelos/apoiador';

/** Segundos que cada logo leva para cruzar a faixa: devagar, para dar tempo de ler. */
const SEGUNDOS_POR_LOGO = 7;

/**
 * Faixa de logos dos apoiadores. Cada logo pode ter link. Sem apoiadores, a faixa não aparece.
 * É a mesma da página do evento e da home.
 *
 *   <app-faixa-apoiadores [apoiadores]="lista" titulo="Apoio" />
 *   <app-faixa-apoiadores [apoiadores]="lista" titulo="Apoio" [rolar]="true" />
 *
 * Com `rolar`, os logos correm devagar, em ciclo, e pausam quando o mouse passa ou o foco entra.
 * Com "reduzir movimento" ligado a faixa fica parada (só a lista original, sem a cópia).
 */
@Component({
  selector: 'app-faixa-apoiadores',
  templateUrl: './faixa-apoiadores.html',
})
export class FaixaApoiadores {
  readonly apoiadores = input.required<readonly Apoiador[]>();
  /** Rótulo da faixa, visível e lido pelos leitores de tela. */
  readonly titulo = input.required<string>();
  /** Os logos correm sozinhos. Use só quando há logos suficientes para encher a faixa. */
  readonly rolar = input(false);

  /** A lista é repetida uma vez para o ciclo emendar sem pulo; a cópia é escondida de quem lê a tela. */
  protected readonly copias = computed(() => (this.rolar() ? [false, true] : [false]));
  protected readonly duracao = computed(() => `${this.apoiadores().length * SEGUNDOS_POR_LOGO}s`);
}
