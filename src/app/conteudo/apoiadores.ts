import { Apoiador } from './modelos/apoiador';

function porOrdem(lista: readonly Apoiador[]): Apoiador[] {
  return [...lista].sort((a, b) => a.ordem - b.ordem);
}

/** Os apoiadores daquele evento, na ordem cadastrada. */
export function apoiadoresDoEvento(apoiadores: readonly Apoiador[], slug: string): Apoiador[] {
  return porOrdem(apoiadores.filter((a) => a.eventos.includes(slug)));
}

/** Os apoiadores gerais da FAYA (os que aparecem na home). */
export function apoiadoresGerais(apoiadores: readonly Apoiador[]): Apoiador[] {
  return porOrdem(apoiadores.filter((a) => a.apareceNaHome));
}

/**
 * O que a faixa de apoiadores mostra na página de um evento:
 * - os apoiadores do próprio evento, se ele tiver;
 * - sem apoiadores próprios, nada (a faixa some), a menos que o toggle `apoiadoresGeraisNoEvento`
 *   esteja ligado: então mostra os apoiadores gerais.
 */
export function apoiadoresParaEvento(
  apoiadores: readonly Apoiador[],
  slug: string,
  mostrarGeraisNoEvento: boolean,
): Apoiador[] {
  const proprios = apoiadoresDoEvento(apoiadores, slug);
  if (proprios.length) return proprios;
  return mostrarGeraisNoEvento ? apoiadoresGerais(apoiadores) : [];
}

/** A partir de quantos logos a faixa da home corre sozinha. Com menos, os logos ficam parados. */
export const LOGOS_PARA_ROLAR = 5;

export function deveRolar(quantidade: number): boolean {
  return quantidade >= LOGOS_PARA_ROLAR;
}
