import { Component, ElementRef, afterNextRender, input, signal, viewChild } from '@angular/core';

/**
 * Carrossel de rolagem horizontal. Não gira sozinho.
 *
 *   <app-carrossel rotulo="Últimos eventos" [textos]="...">
 *     <app-card-evento ... />   (cada filho direto vira um slide)
 *   </app-carrossel>
 *
 * - Celular: arrasta com o dedo (rolagem nativa, com encaixe em cada slide).
 * - Computador: setas e barra de progresso.
 * - Teclado: os links dentro dos slides recebem foco e o carrossel rola até eles;
 *   as setas também são botões.
 */
@Component({
  selector: 'app-carrossel',
  templateUrl: './carrossel.html',
})
export class Carrossel {
  /** Nome do carrossel para leitores de tela. */
  readonly rotulo = input.required<string>();
  readonly textos = input.required<{ anterior: string; proximo: string }>();

  private readonly faixa = viewChild.required<ElementRef<HTMLElement>>('faixa');

  /** Parte do trilho que está à vista (0 a 1) e onde ela começa (0 a 1). */
  protected readonly tamanhoBarra = signal(1);
  protected readonly posicaoBarra = signal(0);
  protected readonly noInicio = signal(true);
  protected readonly noFim = signal(true);

  constructor() {
    afterNextRender(() => this.atualizar());
  }

  protected atualizar(): void {
    const faixa = this.faixa().nativeElement;
    const rolavel = faixa.scrollWidth - faixa.clientWidth;
    this.tamanhoBarra.set(faixa.scrollWidth > 0 ? faixa.clientWidth / faixa.scrollWidth : 1);
    this.posicaoBarra.set(rolavel > 0 ? faixa.scrollLeft / rolavel : 0);
    this.noInicio.set(faixa.scrollLeft <= 1);
    this.noFim.set(rolavel <= 1 || faixa.scrollLeft >= rolavel - 1);
  }

  protected rolar(sentido: 1 | -1): void {
    const faixa = this.faixa().nativeElement;
    const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches;
    faixa.scrollBy({
      left: sentido * faixa.clientWidth * 0.8,
      behavior: reduzir ? 'auto' : 'smooth',
    });
  }
}
