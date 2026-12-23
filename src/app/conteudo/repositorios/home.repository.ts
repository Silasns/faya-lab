import { ConteudoHome } from '../modelos/home';

export abstract class HomeRepository {
  abstract obter(): Promise<ConteudoHome>;
}
