import { Projeto } from './modelos/projeto';

/** Quantos projetos em destaque a home mostra. */
export const QUANTIDADE_DESTAQUES = 3;

/**
 * Os projetos que a home mostra: os marcados como destaque (escolhidos à mão no conteúdo),
 * na ordem do cadastro e até o limite da home. Sem destaque, a seção some.
 */
export function projetosEmDestaque(
  projetos: readonly Projeto[],
  quantidade = QUANTIDADE_DESTAQUES,
): Projeto[] {
  return projetos
    .filter((projeto) => projeto.destaque)
    .sort((a, b) => a.ordem - b.ordem)
    .slice(0, quantidade);
}

/**
 * Mensagem do WhatsApp do botão "Quero algo assim". O modelo vem do conteúdo e `{projeto}`
 * vira o título do projeto. Ex.: "Olá, FAYA! Vi o projeto X e quero algo assim."
 */
export function mensagemQueroAlgoAssim(modelo: string, projeto: Pick<Projeto, 'titulo'>): string {
  return modelo.replaceAll('{projeto}', projeto.titulo);
}
