import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { SEM_PEDIDO_DE_MENOS_MOVIMENTO, prepararGsap } from './gsap';

/**
 * Bloco que sobe e surge quando aparece na tela.
 *
 *   <article appRevelar>...</article>
 *
 * Com "reduzir movimento" ligado, o bloco aparece pronto, sem animação.
 */
@Directive({ selector: '[appRevelar]' })
export class Revelar {
  constructor() {
    const elemento = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let movimento: gsap.MatchMedia | undefined;

    // Só roda no navegador, depois que a página pré-renderizada é hidratada.
    afterNextRender(() => {
      prepararGsap();
      movimento = gsap.matchMedia();
      movimento.add(SEM_PEDIDO_DE_MENOS_MOVIMENTO, () => {
        gsap.from(elemento, { y: 40, opacity: 0, scrollTrigger: elemento });
      });
    });

    inject(DestroyRef).onDestroy(() => movimento?.revert());
  }
}
