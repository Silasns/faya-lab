import { Depoimento } from '../modelos/depoimento';

export abstract class DepoimentosRepository {
  abstract listar(): Promise<Depoimento[]>;
}
