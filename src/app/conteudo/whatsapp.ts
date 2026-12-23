import { Contato } from './modelos/configuracoes';

/**
 * Link do WhatsApp com a mensagem pronta (usado nos botões e na faixa final).
 * Sem mensagem própria, usa a mensagem geral do contato; cada serviço passa a sua.
 */
export function urlWhatsapp(contato: Contato, mensagem = contato.mensagem): string {
  return `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
