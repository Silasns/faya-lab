import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/** Só anima quando a pessoa não pediu "reduzir movimento" no sistema. */
export const SEM_PEDIDO_DE_MENOS_MOVIMENTO = '(prefers-reduced-motion: no-preference)';

let pronto = false;

/** Registra os plugins e os padrões do GSAP uma vez só. Chame apenas no navegador. */
export function prepararGsap(): void {
  if (pronto) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ duration: 0.8, ease: 'power3.out' });
  pronto = true;
}
