import { Menu } from '../modelos/menu';

export abstract class MenuRepository {
  abstract obter(): Promise<Menu>;
}
