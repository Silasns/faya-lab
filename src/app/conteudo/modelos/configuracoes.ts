/** Configurações gerais do site: marca, contato, redes, links legais e feature toggles. */
export interface Configuracoes {
  marca: Marca;
  contato: Contato;
  redes: Rede[];
  linksLegais: LinkLegal[];
  featureToggles: FeatureToggles;
  textos: TextosGerais;
}

export interface Marca {
  nome: string;
  /** Logo para fundo claro. */
  logoEscuro: string;
  /** Logo para fundo escuro. */
  logoClaro: string;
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

/** Cada toggle tem um valor padrão. Como o site é estático, mudar um toggle gera uma build nova. */
export interface FeatureToggles {
  /** Mostra os apoiadores gerais no evento que não tem os próprios. */
  apoiadoresGeraisNoEvento: boolean;
}

export interface TextosGerais {
  direitosReservados: string;
  eventos: { titulo: string; texto: string; voltar: string };
  naoEncontrada: { titulo: string; texto: string; irParaHome: string; verEventos: string };
}
