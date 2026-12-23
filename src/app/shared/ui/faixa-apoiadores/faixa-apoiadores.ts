import { Component, input } from '@angular/core';
import { Apoiador } from '../../../conteudo/modelos/apoiador';

/**
 * Faixa de logos dos apoiadores. Cada logo pode ter link. Sem apoiadores, a faixa não aparece.
 * É a mesma da página do evento e da home (Épico 3).
 *
 *   <app-faixa-apoiadores [apoiadores]="lista" titulo="Apoio" />
 */
@Component({
  selector: 'app-faixa-apoiadores',
  templateUrl: './faixa-apoiadores.html',
})
export class FaixaApoiadores {
  readonly apoiadores = input.required<readonly Apoiador[]>();
  /** Rótulo da faixa, visível e lido pelos leitores de tela. */
  readonly titulo = input.required<string>();
}
