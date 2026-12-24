/** Uma foto com a miniatura (que aparece na página) e a versão grande (que só carrega ao ampliar). */
export interface Imagem {
  src: string;
  grande: string;
  alt: string;
  /** Tamanho da miniatura, para a página reservar o espaço e a foto não pular ao carregar. */
  largura: number;
  altura: number;
}

export type TipoProjeto = 'evento' | 'marca';

export interface Credito {
  funcao: string;
  nome: string;
}

/** Um trabalho da FAYA (evento ou marca), mostrado na home e na página Projetos. */
export interface Projeto {
  /** Endereço da página: /projetos/<slug>. */
  slug: string;
  titulo: string;
  tipo: TipoProjeto;
  /** Rótulo que aparece no card e na página (ex.: "Cobertura de evento", "Minidoc"). */
  categoria: string;
  /** Vazio quando não há ano: o campo some. */
  ano: string;
  cliente: string;
  /** Aparece na home (os destacados, escolhidos à mão). */
  destaque: boolean;
  /** Posição na lista (menor primeiro). */
  ordem: number;
  /** Projeto inventado, só para desenvolvimento: precisa ser trocado pelo real. */
  exemplo: boolean;
  capa: Imagem;
  /** Prévia em vídeo (sem som), opcional. Vazio quando não há. */
  video: string;
  /** Parágrafos do texto. Vazio: o texto some. */
  texto: string[];
  /** Vazio: os créditos somem. */
  creditos: Credito[];
  /** Galeria "Fotos". Vazia: a galeria some. */
  fotos: Imagem[];
  /** Galeria "Bastidores". Vazia: a galeria some. */
  bastidores: Imagem[];
  /** Página das fotos do trabalho (ex.: na Fotop), quando houver. */
  linkFotos: string;
}
