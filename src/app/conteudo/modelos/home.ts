/** Textos e dados da página inicial. */
export interface ConteudoHome {
  /** Selo temporário "Em Construção"; sai junto com a página de acompanhamento (história 6.8). */
  selo: string;
  hero: Hero;
  ultimosEventos: UltimosEventos;
  projetos: ProjetosDaHome;
  servicos: Secao<Servico>;
  depoimentos: Depoimentos;
  faixaFinal: FaixaFinal;
}

export interface Hero {
  titulo: string;
  subtitulo: string;
  /** Botão que leva aos eventos (/eventos). */
  botao: string;
  /** Texto alternativo da foto de abertura. */
  imagemAlt: string;
}

export interface UltimosEventos {
  titulo: string;
  /** Nome do carrossel para leitores de tela. */
  rotulo: string;
  /** Texto do card final, que leva a todos os eventos. */
  verMais: string;
}

export interface Secao<T> {
  titulo: string;
  itens: T[];
}

/** Seção de projetos da home (os projetos em si vêm do conteúdo de projetos, os marcados como destaque). */
export interface ProjetosDaHome {
  titulo: string;
  /** Link para a página com todos os projetos. */
  verTodos: string;
}

export interface Servico {
  nome: string;
  /** Uma linha de texto. */
  descricao: string;
  /** Ícone ilustrado (SVG de public/img/icones). */
  icone: string;
  /** Mensagem pronta do WhatsApp para quem clica neste serviço. */
  mensagem: string;
}

export interface Depoimentos {
  titulo: string;
  /** Etiqueta de cada tipo de depoimento. */
  tipos: { atleta: string; contratante: string };
}

export interface FaixaFinal {
  titulo: string;
  texto: string;
  /** Botão principal: abre o WhatsApp com a mensagem pronta. */
  botaoPrincipal: string;
  /** Leva à página Sobre; só aparece quando a página Sobre está no menu. */
  botaoSecundario: string;
}
