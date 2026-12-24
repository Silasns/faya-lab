import { Projeto } from './modelos/projeto';

/**
 * Mensagem do WhatsApp do botão "Quero algo assim". O modelo vem do conteúdo e `{projeto}`
 * vira o título do projeto. Ex.: "Olá, FAYA! Vi o projeto X e quero algo assim."
 */
export function mensagemQueroAlgoAssim(modelo: string, projeto: Pick<Projeto, 'titulo'>): string {
  return modelo.replaceAll('{projeto}', projeto.titulo);
}
