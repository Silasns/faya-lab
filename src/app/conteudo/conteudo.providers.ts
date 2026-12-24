import { Provider } from '@angular/core';
import { ApoiadoresRepository } from './repositorios/apoiadores.repository';
import { ConfiguracoesRepository } from './repositorios/configuracoes.repository';
import { DepoimentosRepository } from './repositorios/depoimentos.repository';
import { EventosRepository } from './repositorios/eventos.repository';
import { HomeRepository } from './repositorios/home.repository';
import { MenuRepository } from './repositorios/menu.repository';
import { ProjetosRepository } from './repositorios/projetos.repository';
import {
  MockApoiadoresRepository,
  MockConfiguracoesRepository,
  MockDepoimentosRepository,
  MockEventosRepository,
  MockHomeRepository,
  MockMenuRepository,
  MockProjetosRepository,
} from './mock/mock-repositorios';

/**
 * Fonte do conteúdo. Hoje é o mock (JSON). Para trocar pelo CMS ou pela Fotop, crie os
 * adaptadores e troque só esta lista (ela é usada no `app.config.ts`).
 */
export function provideConteudo(): Provider[] {
  return [
    { provide: ConfiguracoesRepository, useFactory: () => new MockConfiguracoesRepository() },
    { provide: MenuRepository, useFactory: () => new MockMenuRepository() },
    { provide: HomeRepository, useFactory: () => new MockHomeRepository() },
    { provide: EventosRepository, useFactory: () => new MockEventosRepository() },
    { provide: ApoiadoresRepository, useFactory: () => new MockApoiadoresRepository() },
    { provide: DepoimentosRepository, useFactory: () => new MockDepoimentosRepository() },
    { provide: ProjetosRepository, useFactory: () => new MockProjetosRepository() },
  ];
}
