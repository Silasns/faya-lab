/** Configurações gerais do site: marca, contato, redes, links legais e feature toggles. */
export interface Configuracoes {
  site: Site;
  marca: Marca;
  contato: Contato;
  redes: Rede[];
  linksLegais: LinkLegal[];
  featureToggles: FeatureToggles;
  textos: TextosGerais;
}

export interface Site {
  /** Endereço do site, sem a barra final. Usado nas prévias de compartilhamento (og:image, og:url). */
  url: string;
}

export interface Marca {
  nome: string;
  /** Logo horizontal em preto, para fundo claro. */
  logoEscuro: string;
  /** Logo horizontal em cor clara, para fundo escuro. */
  logoClaro: string;
  /** Logo compacto (cabe em uma linha), em preto. Usado no menu. */
  logoCompactoEscuro: string;
  /** Logo compacto em cor clara. */
  logoCompactoClaro: string;
}

export interface Contato {
  /** Número com 55 + DDD, só dígitos. */
  whatsapp: string;
  mensagem: string;
  /** Página oficial da FAYA na Fotop. */
  fotop: string;
}

export interface Rede {
  nome: string;
  /** Rede sem endereço não aparece no site. */
  url: string;
}

export interface LinkLegal {
  rotulo: string;
  /** Link sem endereço não aparece no site. */
  url: string;
}

/** Textos da página de eventos (busca, filtros, contagem e mensagens). */
export interface TextosEventos {
  titulo: string;
  /** Aviso quando ainda não há nenhum evento cadastrado. */
  texto: string;
  voltar: string;
  busca: { rotulo: string; dica: string };
  filtros: {
    estado: string;
    cidade: string;
    modalidade: string;
    todosEstados: string;
    todasCidades: string;
    todasModalidades: string;
  };
  /** `{n}` vira o número de eventos encontrados. */
  resultados: { um: string; varios: string };
  semResultado: string;
  limparFiltros: string;
}

/** Textos da página de um evento. */
export interface TextosEvento {
  botaoFotos: string;
  /** Aparece no lugar do botão quando o evento ainda não tem link da Fotop. */
  fotosEmBreve: string;
  voltar: string;
}

/** Textos da janela que mostra a foto em tela cheia. */
export interface TextosAmpliador {
  /** Nome da janela para leitores de tela. */
  dialogo: string;
  /** Rótulo do botão de cada foto da galeria (a descrição da foto vem depois). */
  ampliar: string;
  fechar: string;
  anterior: string;
  proximo: string;
  /** `{atual}` e `{total}` viram os números (ex.: "3 de 7"). */
  contador: string;
}

/** Textos da página de um projeto. */
export interface TextosProjeto {
  voltar: string;
  creditos: string;
  /** Títulos das duas galerias. */
  fotos: string;
  bastidores: string;
  /** Botão no fim da página, que abre o WhatsApp. */
  queroAlgoAssim: string;
  /** Mensagem pronta do WhatsApp; `{projeto}` vira o título do projeto. */
  mensagemQueroAlgoAssim: string;
}

/** Textos de uma página que ainda é só uma casca. */
export interface TextosPaginaSimples {
  titulo: string;
  texto: string;
  voltar: string;
}

/** Cada toggle tem um valor padrão. Como o site é estático, mudar um toggle gera uma build nova. */
export interface FeatureToggles {
  /** Mostra os apoiadores gerais no evento que não tem os próprios. */
  apoiadoresGeraisNoEvento: boolean;
}

export interface TextosGerais {
  direitosReservados: string;
  carrossel: { anterior: string; proximo: string };
  /** Rótulo da faixa de logos dos apoiadores. */
  apoiadores: { titulo: string };
  eventos: TextosEventos;
  evento: TextosEvento;
  projeto: TextosProjeto;
  ampliador: TextosAmpliador;
  sobre: TextosPaginaSimples;
  projetos: TextosPaginaSimples;
  naoEncontrada: { titulo: string; texto: string; irParaHome: string; verEventos: string };
}
