import { describe, expect, it } from 'vitest';
import { provideConteudo } from '../src/app/conteudo/conteudo.providers';
import {
  MockApoiadoresRepository,
  MockConfiguracoesRepository,
  MockDepoimentosRepository,
  MockEventosRepository,
  MockHomeRepository,
  MockMenuRepository,
  MockProjetosRepository,
} from '../src/app/conteudo/mock/mock-repositorios';
import { DepoimentosRepository } from '../src/app/conteudo/repositorios/depoimentos.repository';
import { ProjetosRepository } from '../src/app/conteudo/repositorios/projetos.repository';
import { ApoiadoresRepository } from '../src/app/conteudo/repositorios/apoiadores.repository';
import { ConfiguracoesRepository } from '../src/app/conteudo/repositorios/configuracoes.repository';
import { EventosRepository } from '../src/app/conteudo/repositorios/eventos.repository';
import { HomeRepository } from '../src/app/conteudo/repositorios/home.repository';
import { MenuRepository } from '../src/app/conteudo/repositorios/menu.repository';
import { comEndereco } from '../src/app/conteudo/links';
import { urlWhatsapp } from '../src/app/conteudo/whatsapp';

/** Junta todos os textos de um objeto, para conferir que nenhum ficou vazio. */
function textosVazios(valor: unknown, caminho = ''): string[] {
  if (typeof valor === 'string') return valor.trim() ? [] : [caminho];
  if (Array.isArray(valor)) return valor.flatMap((v, i) => textosVazios(v, `${caminho}[${i}]`));
  if (valor && typeof valor === 'object') {
    return Object.entries(valor).flatMap(([k, v]) => textosVazios(v, `${caminho}.${k}`));
  }
  return [];
}

describe('conteúdo (mock)', () => {
  it('as configurações trazem os feature toggles com valor padrão', async () => {
    const configuracoes = await new MockConfiguracoesRepository().obter();
    expect(configuracoes.featureToggles).toEqual({ apoiadoresGeraisNoEvento: false });
    expect(configuracoes.contato.whatsapp).not.toBe('');
  });

  it('o link do WhatsApp leva a mensagem pronta', async () => {
    const { contato } = await new MockConfiguracoesRepository().obter();
    const url = urlWhatsapp(contato);
    expect(url).toContain(`https://wa.me/${contato.whatsapp}?text=`);
    expect(decodeURIComponent(url)).toContain(contato.mensagem);
  });

  it('o link do WhatsApp aceita uma mensagem própria (a do serviço)', async () => {
    const { contato } = await new MockConfiguracoesRepository().obter();
    const url = urlWhatsapp(contato, 'Olá, FAYA! Quero saber mais sobre Audiovisual.');
    expect(url.startsWith(`https://wa.me/${contato.whatsapp}?text=`)).toBe(true);
    expect(decodeURIComponent(url)).toContain('Quero saber mais sobre Audiovisual.');
    expect(decodeURIComponent(url)).not.toContain(contato.mensagem);
  });

  it('o menu tem, nesta ordem, Sobre, Serviços, Projetos e Eventos, todos visíveis, e destaca só "Encontre sua foto aqui"', async () => {
    const { itens } = await new MockMenuRepository().obter();
    expect(itens.filter((i) => !i.visivel)).toEqual([]);
    expect(itens.filter((i) => !i.destaque).map((i) => i.rotulo)).toEqual([
      'Sobre',
      'Serviços',
      'Projetos',
      'Eventos',
    ]);
    expect(itens.find((i) => i.rotulo === 'Projetos')?.destino).toBe('/projetos');
    expect(itens.find((i) => i.rotulo === 'Sobre')?.destino).toBe('/sobre');
    expect(itens.filter((i) => i.destaque).map((i) => i.rotulo)).toEqual([
      'Encontre sua foto aqui',
    ]);
  });

  it('o menu traz os textos de acessibilidade e o botão curto do celular', async () => {
    const { textos } = await new MockMenuRepository().obter();
    expect(textosVazios(textos)).toEqual([]);
    expect(textos.botaoCelular).toBe('Encontre sua foto');
  });

  it('rede e link legal sem endereço não aparecem; com endereço, aparecem', () => {
    const lista = [
      { nome: 'A', url: '' },
      { nome: 'B', url: '   ' },
      { nome: 'C', url: 'https://exemplo.com' },
    ];
    expect(comEndereco(lista).map((i) => i.nome)).toEqual(['C']);
  });

  it('os links legais do mock ainda não têm endereço', async () => {
    const { linksLegais } = await new MockConfiguracoesRepository().obter();
    expect(comEndereco(linksLegais)).toEqual([]);
  });

  it('a home não tem nenhum texto vazio (o vídeo é opcional)', async () => {
    const home = await new MockHomeRepository().obter();
    const vazios = textosVazios(home).filter((c) => !c.endsWith('.video'));
    expect(vazios).toEqual([]);
  });

  it('os eventos vêm de um repository assíncrono', async () => {
    const eventos = new MockEventosRepository();
    expect(Array.isArray(await eventos.listar())).toBe(true);
    expect(await eventos.buscarPorSlug('nao-existe')).toBeUndefined();
  });

  it('trocar a fonte do conteúdo é mudar só a lista de providers', () => {
    const providers = provideConteudo() as {
      provide: unknown;
      useFactory: () => unknown;
    }[];
    const esperado = new Map<unknown, unknown>([
      [ConfiguracoesRepository, MockConfiguracoesRepository],
      [MenuRepository, MockMenuRepository],
      [HomeRepository, MockHomeRepository],
      [EventosRepository, MockEventosRepository],
      [ApoiadoresRepository, MockApoiadoresRepository],
      [DepoimentosRepository, MockDepoimentosRepository],
      [ProjetosRepository, MockProjetosRepository],
    ]);
    expect(providers).toHaveLength(esperado.size);
    for (const { provide, useFactory } of providers) {
      expect(useFactory()).toBeInstanceOf(esperado.get(provide));
    }
  });
});
