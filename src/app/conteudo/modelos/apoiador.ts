/** Marca que apoia a FAYA. Cada apoiador pode ser diferente em cada evento. */
export interface Apoiador {
  nome: string;
  /** Imagem do logo (use o nome da marca como texto alternativo). */
  logo: string;
  /** Site da marca. Vazio quando o logo não tem link. */
  link: string;
  /** Posição na faixa (menor primeiro). */
  ordem: number;
  /** Eventos (slug) em que o apoiador aparece. */
  eventos: string[];
  /** Entra entre os "apoiadores gerais": os da home e os mostrados no evento sem apoiador próprio. */
  apareceNaHome: boolean;
}
