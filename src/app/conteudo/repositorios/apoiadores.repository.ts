import { Apoiador } from '../modelos/apoiador';

export abstract class ApoiadoresRepository {
  abstract listar(): Promise<Apoiador[]>;
}
