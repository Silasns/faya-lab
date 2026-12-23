export interface Evento {
  nome: string;
  slug: string;
  /** Data no formato AAAA-MM-DD. */
  data: string;
  cidade: string;
  estado: string;
  modalidade: string;
  textoCurto: string;
  capa: string;
  /** Página do evento na Fotop, onde ficam as fotos à venda. Vazio quando ainda não há link. */
  linkFotop: string;
}
