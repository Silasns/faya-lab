import { Apoiador } from '../modelos/apoiador';
import { Configuracoes } from '../modelos/configuracoes';
import { Depoimento } from '../modelos/depoimento';
import { Evento } from '../modelos/evento';
import { ConteudoHome } from '../modelos/home';
import { Projeto } from '../modelos/projeto';
import { Menu } from '../modelos/menu';
import { ApoiadoresRepository } from '../repositorios/apoiadores.repository';
import { ConfiguracoesRepository } from '../repositorios/configuracoes.repository';
import { DepoimentosRepository } from '../repositorios/depoimentos.repository';
import { EventosRepository } from '../repositorios/eventos.repository';
import { HomeRepository } from '../repositorios/home.repository';
import { MenuRepository } from '../repositorios/menu.repository';
import { ProjetosRepository } from '../repositorios/projetos.repository';

// Adaptadores de mock: leem os JSON de `dados/`. Cada JSON vira um pedaço carregado sob demanda.

export class MockConfiguracoesRepository extends ConfiguracoesRepository {
  override async obter(): Promise<Configuracoes> {
    return (await import('./dados/configuracoes.json')).default as Configuracoes;
  }
}

export class MockMenuRepository extends MenuRepository {
  override async obter(): Promise<Menu> {
    return (await import('./dados/menu.json')).default as Menu;
  }
}

export class MockHomeRepository extends HomeRepository {
  override async obter(): Promise<ConteudoHome> {
    return (await import('./dados/home.json')).default as ConteudoHome;
  }
}

export class MockEventosRepository extends EventosRepository {
  override async listar(): Promise<Evento[]> {
    return (await import('./dados/eventos.json')).default as Evento[];
  }

  override async buscarPorSlug(slug: string): Promise<Evento | undefined> {
    return (await this.listar()).find((evento) => evento.slug === slug);
  }
}

export class MockApoiadoresRepository extends ApoiadoresRepository {
  override async listar(): Promise<Apoiador[]> {
    return (await import('./dados/apoiadores.json')).default as Apoiador[];
  }
}

export class MockDepoimentosRepository extends DepoimentosRepository {
  override async listar(): Promise<Depoimento[]> {
    return (await import('./dados/depoimentos.json')).default as Depoimento[];
  }
}

export class MockProjetosRepository extends ProjetosRepository {
  override async listar(): Promise<Projeto[]> {
    const projetos = (await import('./dados/projetos.json')).default as Projeto[];
    return [...projetos].sort((a, b) => a.ordem - b.ordem);
  }

  override async buscarPorSlug(slug: string): Promise<Projeto | undefined> {
    return (await this.listar()).find((projeto) => projeto.slug === slug);
  }
}
