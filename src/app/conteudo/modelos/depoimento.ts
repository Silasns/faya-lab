export type TipoDepoimento = 'atleta' | 'contratante';

/** O que atletas e contratantes dizem da FAYA. */
export interface Depoimento {
  tipo: TipoDepoimento;
  texto: string;
  nome: string;
  /** Atleta: a prova (ex.: "Corrida da Orla"). Vazio para contratante. */
  prova: string;
  /** Contratante: cargo e empresa. Vazios para atleta. */
  cargo: string;
  empresa: string;
  /** Foto da pessoa (opcional). Vazio quando não há foto. */
  foto: string;
  /** Depoimento inventado, só para desenvolvimento: nunca aparece no site publicado. */
  exemplo: boolean;
}
