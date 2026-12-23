import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, inject, it } from 'vitest';
import {
  SEM_FILTROS,
  cidadeValida,
  filtrarEventos,
  normalizar,
  opcoesFiltros,
  paraParametros,
  temFiltro,
} from '../src/app/conteudo/filtros-eventos';
import { Evento } from '../src/app/conteudo/modelos/evento';
import { MockEventosRepository } from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');
const eventos = await new MockEventosRepository().listar();
const nomes = (lista: Evento[]) => lista.map((e) => e.nome.replace(' (exemplo)', ''));

describe('busca', () => {
  it('ignora acentos e maiúsculas', () => {
    expect(normalizar('  Judô  ')).toBe('judo');
    for (const busca of ['judo', 'JUDÔ', 'Judô', 'jUdO']) {
      expect(nomes(filtrarEventos(eventos, { ...SEM_FILTROS, busca }))).toEqual(['Copa de Judô']);
    }
    expect(filtrarEventos(eventos, { ...SEM_FILTROS, busca: 'maratona' })).toHaveLength(1);
  });

  it('procura só pelo nome do evento', () => {
    // "Salvador" está na cidade, não no nome de nenhum evento
    expect(filtrarEventos(eventos, { ...SEM_FILTROS, busca: 'salvador' })).toEqual([]);
  });

  it('sem busca nem filtros, lista tudo do mais recente ao mais antigo', () => {
    const todos = filtrarEventos(eventos, SEM_FILTROS);
    expect(todos).toHaveLength(8);
    const datas = todos.map((e) => e.data);
    expect(datas).toEqual([...datas].sort().reverse());
  });
});

describe('filtros', () => {
  it('filtram por estado, cidade e modalidade, e se combinam entre si e com a busca', () => {
    expect(filtrarEventos(eventos, { ...SEM_FILTROS, estado: 'BA' })).toHaveLength(5);
    expect(filtrarEventos(eventos, { ...SEM_FILTROS, estado: 'SP' })).toHaveLength(3);
    expect(filtrarEventos(eventos, { ...SEM_FILTROS, cidade: 'Salvador' })).toHaveLength(2);
    expect(filtrarEventos(eventos, { ...SEM_FILTROS, modalidade: 'Corrida de rua' })).toHaveLength(
      3,
    );
    expect(
      filtrarEventos(eventos, { ...SEM_FILTROS, estado: 'BA', modalidade: 'Corrida de rua' }),
    ).toHaveLength(2);
    expect(
      filtrarEventos(eventos, {
        busca: 'beach',
        estado: 'SP',
        cidade: 'São Paulo',
        modalidade: 'Beach tennis',
      }).map((e) => e.slug),
    ).toEqual(['open-de-beach-tennis']);
  });

  it('as opções vêm dos eventos e, com um estado escolhido, as cidades são só as dele', () => {
    const todas = opcoesFiltros(eventos);
    expect(todas.estados).toEqual(['BA', 'SP']);
    expect(todas.cidades).toEqual([
      'Feira de Santana',
      'Lauro de Freitas',
      'Salvador',
      'São Paulo',
    ]);
    expect(todas.modalidades).toEqual([
      'Beach tennis',
      'Ciclismo',
      'Corrida de rua',
      'Judô',
      'Trail run',
    ]);
    expect(opcoesFiltros(eventos, 'SP').cidades).toEqual(['São Paulo']);
    expect(opcoesFiltros(eventos, 'BA').cidades).toEqual([
      'Feira de Santana',
      'Lauro de Freitas',
      'Salvador',
    ]);
  });

  it('trocar o estado limpa a cidade que não pertence a ele', () => {
    expect(cidadeValida(eventos, 'BA', 'Salvador')).toBe('Salvador');
    expect(cidadeValida(eventos, 'SP', 'Salvador')).toBe('');
    expect(cidadeValida(eventos, '', 'Salvador')).toBe('Salvador');
    expect(cidadeValida(eventos, 'BA', 'Cidade que não existe')).toBe('');
  });

  it('só os campos preenchidos vão para o endereço', () => {
    expect(paraParametros({ busca: ' trail ', estado: 'BA', cidade: '', modalidade: '' })).toEqual({
      busca: 'trail',
      estado: 'BA',
      cidade: null,
      modalidade: null,
    });
    expect(temFiltro(SEM_FILTROS)).toBe(false);
    expect(temFiltro({ ...SEM_FILTROS, modalidade: 'Judô' })).toBe(true);
  });
});

describe('página /eventos', () => {
  it('o CSS da lista, dos campos e do carrossel está no build', () => {
    const pasta = 'dist/faya-lab/browser';
    const css = readdirSync(pasta)
      .filter((a) => a.endsWith('.css'))
      .map((a) => readFileSync(`${pasta}/${a}`, 'utf8'))
      .join('');
    for (const seletor of [
      '.eventos__lista',
      '.filtros',
      '.campo',
      '.eventos__vazio',
      '.card-evento',
      '.carrossel__faixa',
    ]) {
      expect(css, seletor).toContain(seletor);
    }
  });

  it('lista os 8 eventos com o mesmo card da home, do mais recente ao mais antigo', async () => {
    const html = await (await fetch(`${baseUrl}/eventos`)).text();
    const ordem = filtrarEventos(eventos, SEM_FILTROS).map((e) =>
      html.indexOf(`href="/eventos/${e.slug}"`),
    );
    expect(ordem.every((p) => p > -1)).toBe(true);
    expect(ordem).toEqual([...ordem].sort((a, b) => a - b));
    expect(html.match(/class="card-evento"/g)).toHaveLength(8);
    expect(html).toContain('8 eventos encontrados');
  });

  it('tem busca e os três filtros, com as opções dos eventos cadastrados', async () => {
    const html = await (await fetch(`${baseUrl}/eventos`)).text();
    expect(html).toContain('type="search"');
    for (const rotulo of ['Estado', 'Cidade', 'Modalidade'])
      expect(html).toContain(`>${rotulo}</label>`);
    for (const opcao of [
      'Todos os estados',
      'BA',
      'SP',
      'Feira de Santana',
      'Lauro de Freitas',
      'Trail run',
      'Ciclismo',
    ]) {
      expect(html).toContain(opcao);
    }
    // sem resultado e sem filtro ativo, a mensagem de "nenhum evento" não aparece
    expect(html).not.toContain('Nenhum evento encontrado');
  });
});
