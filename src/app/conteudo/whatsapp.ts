import { Contato } from './modelos/configuracoes';

/** Link do WhatsApp com a mensagem pronta (usado no menu, nos botões e no rodapé). */
export function urlWhatsapp(contato: Contato): string {
  return `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(contato.mensagem)}`;
}
