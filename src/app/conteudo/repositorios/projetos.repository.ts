import { Projeto } from '../modelos/projeto';

export abstract class ProjetosRepository {
  /** Todos os projetos, na ordem cadastrada (`ordem`). */
  abstract listar(): Promise<Projeto[]>;
  /** Retorna undefined quando não há projeto com esse endereço. */
  abstract buscarPorSlug(slug: string): Promise<Projeto | undefined>;
}
