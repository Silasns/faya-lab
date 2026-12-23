import { Depoimento } from './modelos/depoimento';

/**
 * Os depoimentos que a home mostra. Depoimento marcado como `exemplo` só aparece no
 * desenvolvimento (`ng serve`); no site publicado (build de produção) nunca aparece.
 * Sem nenhum depoimento visível, a seção some.
 */
export function depoimentosVisiveis(
  depoimentos: readonly Depoimento[],
  emDesenvolvimento: boolean,
): Depoimento[] {
  return depoimentos.filter((d) => emDesenvolvimento || !d.exemplo);
}

/** Linha de identificação do card: a prova (atleta) ou "cargo, empresa" (contratante). */
export function identificacao(d: Depoimento): string {
  return d.tipo === 'atleta' ? d.prova : [d.cargo, d.empresa].filter(Boolean).join(', ');
}
