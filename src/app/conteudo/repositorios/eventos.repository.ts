import { Evento } from '../modelos/evento';

export abstract class EventosRepository {
  abstract listar(): Promise<Evento[]>;
  /** Retorna undefined quando não há evento com esse endereço. */
  abstract buscarPorSlug(slug: string): Promise<Evento | undefined>;
}
