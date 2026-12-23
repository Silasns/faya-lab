export interface Menu {
  itens: ItemMenu[];
  textos: TextosMenu;
  setas: SetasMenu;
}

/** Seta ↗ do botão em destaque. Cada cor é um arquivo do Figma (não se recolore por CSS). */
export interface SetasMenu {
  /** Seta clara, para botões escuros ou vermelhos. */
  clara: string;
  /** Seta escura, para o botão claro. */
  escura: string;
}

export interface TextosMenu {
  /** Nome da navegação para leitores de tela. */
  navegacao: string;
  abrirMenu: string;
  fecharMenu: string;
  /** Texto do botão que fica sempre à vista no celular (topo e barra de baixo). */
  botaoCelular: string;
}

/**
 * - `rota`: página do site (destino `/eventos`).
 * - `secao`: seção da home (destino é o id da seção, como `servicos`).
 * - `whatsapp`: abre o WhatsApp com a mensagem pronta (sem destino).
 */
export type TipoDestino = 'rota' | 'secao' | 'whatsapp';

export interface ItemMenu {
  rotulo: string;
  tipo: TipoDestino;
  destino: string;
  /** Item em forma de botão. */
  destaque: boolean;
  /** Item oculto não aparece (por exemplo, até a página existir). */
  visivel: boolean;
}
