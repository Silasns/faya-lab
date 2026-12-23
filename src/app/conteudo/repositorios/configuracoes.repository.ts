import { Configuracoes } from '../modelos/configuracoes';

/** Porta: as telas pedem o conteúdo por aqui e não sabem se vem de mock, CMS ou API. */
export abstract class ConfiguracoesRepository {
  abstract obter(): Promise<Configuracoes>;
}
