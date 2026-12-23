import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { SEM_PEDIDO_DE_MENOS_MOVIMENTO, prepararGsap } from './gsap';

/**
 * Título que entra palavra por palavra quando aparece na tela.
 *
 *   <h2 appTituloPalavras>Nossos serviços.</h2>
 *
 * Com "reduzir movimento" ligado, o título aparece pronto, sem animação.
 */
@Directive({ selector: '[appTituloPalavras]' })
export class TituloPalavras {
  constructor() {
    const elemento = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    let movimento: gsap.MatchMedia | undefined;

    // Só roda no navegador, depois que a página pré-renderizada é hidratada.
    afterNextRender(() => {
      prepararGsap();
      movimento = gsap.matchMedia();
      movimento.add(SEM_PEDIDO_DE_MENOS_MOVIMENTO, () => {
        const divisao = SplitText.create(elemento, { type: 'words', mask: 'words' });
        // A máscara corta o que passa da caixa da linha; sem folga em cima, o acento das
        // maiúsculas (como o Ú de ÚLTIMOS) some.
        for (const mascara of divisao.masks as HTMLElement[]) {
          mascara.style.paddingTop = '0.25em';
          mascara.style.marginTop = '-0.25em';
        }
        gsap.from(divisao.words, { yPercent: 100, stagger: 0.08, scrollTrigger: elemento });
        return () => divisao.revert();
      });
    });

    inject(DestroyRef).onDestroy(() => movimento?.revert());
  }
}
