/** Textos e dados da página inicial. */
export interface ConteudoHome {
  /** Selo temporário "Em Construção"; sai junto com a página de acompanhamento (história 6.8). */
  selo: string;
  hero: Hero;
  numeros: Numero[];
  projetos: Secao<Projeto>;
  servicos: Secao<Servico>;
  depoimentos: Secao<Depoimento>;
  contato: FaixaContato;
  barraCelular: BarraCelular;
}

export interface Hero {
  kicker: string;
  titulo: string;
  subtitulo: string;
  botaoOrcamento: string;
  linkFoto: string;
}

export interface Numero {
  valor: string;
  rotulo: string;
}

export interface Secao<T> {
  titulo: string;
  itens: T[];
}

export interface Projeto {
  titulo: string;
  tipo: string;
  capa: string;
  /** Vazio quando o projeto não tem vídeo. */
  video: string;
}

export interface Servico {
  nome: string;
  descricao: string;
}

export interface Depoimento {
  texto: string;
  nome: string;
  cargo: string;
}

export interface FaixaContato {
  titulo: string;
  texto: string;
  botao: string;
}

export interface BarraCelular {
  foto: string;
  orcamento: string;
}
