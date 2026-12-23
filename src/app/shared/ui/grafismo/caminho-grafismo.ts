export type TipoGrafismo = 'contorno' | 'massa';

export type CorGrafismo =
  | 'roxo-movimento'
  | 'bege-base'
  | 'preto-grafite'
  | 'azul-faya'
  | 'amarelo-pulso'
  | 'vermelho-endorfina';

/** As seis cores oficiais; cada grafismo existe em uma versão por cor. */
export const CORES_GRAFISMO: readonly CorGrafismo[] = [
  'roxo-movimento',
  'bege-base',
  'preto-grafite',
  'azul-faya',
  'amarelo-pulso',
  'vermelho-endorfina',
];

/** Quantos desenhos existem de cada tipo em `public/img/grafismos`. */
export const QUANTIDADE_GRAFISMOS: Record<TipoGrafismo, number> = { contorno: 6, massa: 5 };

/** Ex.: `img/grafismos/contorno-01-roxo-movimento.svg`. */
export function caminhoGrafismo(tipo: TipoGrafismo, numero: number, cor: CorGrafismo): string {
  return `img/grafismos/${tipo}-${String(numero).padStart(2, '0')}-${cor}.svg`;
}
