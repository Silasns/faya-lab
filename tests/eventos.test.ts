import { existsSync } from 'node:fs';
import { describe, expect, inject, it } from 'vitest';
import {
  QUANTIDADE_ULTIMOS_EVENTOS,
  cidadeUf,
  formatarData,
  ordenarMaisRecentes,
  ultimosEventos,
} from '../src/app/conteudo/eventos';
import { Evento } from '../src/app/conteudo/modelos/evento';
import { MockEventosRepository } from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');

const evento = (slug: string, data: string): Evento => ({
  nome: slug,
  slug,
  data,
  cidade: 'Salvador',
  estado: 'BA',
  modalidade: 'Corrida de rua',
  textoCurto: 'Texto.',
  capa: 'img/judo.jpg',
  linkFotop: '',
});

describe('lógica dos eventos', () => {
  it('ordena do mais recente ao mais antigo, sem alterar a lista original', () => {
    const lista = [evento('a', '2026-01-10'), evento('b', '2026-03-05'), evento('c', '2025-12-31')];
    expect(ordenarMaisRecentes(lista).map((e) => e.slug)).toEqual(['b', 'a', 'c']);
    expect(lista.map((e) => e.slug)).toEqual(['a', 'b', 'c']);
  });

  it('os últimos eventos são os 5 mais recentes', () => {
    const lista = Array.from({ length: 8 }, (_, i) => evento(`e${i}`, `2026-0${i + 1}-15`));
    const ultimos = ultimosEventos(lista);
    expect(QUANTIDADE_ULTIMOS_EVENTOS).toBe(5);
    expect(ultimos.map((e) => e.slug)).toEqual(['e7', 'e6', 'e5', 'e4', 'e3']);
  });

  it('com menos de 5 eventos mostra os que houver; sem nenhum, a lista é vazia', () => {
    expect(ultimosEventos([evento('a', '2026-01-10'), evento('b', '2026-02-10')])).toHaveLength(2);
    expect(ultimosEventos([])).toEqual([]);
  });

  it('formata a data em português, sem mudar o dia por causa do fuso', () => {
    expect(formatarData('2026-12-06')).toBe('06/12/2026');
    expect(formatarData('2026-01-01')).toBe('01/01/2026');
    expect(cidadeUf(evento('a', '2026-01-01'))).toBe('Salvador/BA');
  });
});

describe('eventos de exemplo (mock)', () => {
  it('são 8, com mais de um estado, cidade e modalidade, e um sem link da Fotop', async () => {
    const eventos = await new MockEventosRepository().listar();
    expect(eventos).toHaveLength(8);
    expect(new Set(eventos.map((e) => e.estado)).size).toBeGreaterThan(1);
    expect(new Set(eventos.map((e) => e.cidade)).size).toBeGreaterThan(1);
    expect(new Set(eventos.map((e) => e.modalidade)).size).toBeGreaterThan(1);
    expect(eventos.filter((e) => !e.linkFotop)).toHaveLength(1);
    expect(new Set(eventos.map((e) => e.slug)).size).toBe(8);
  });

  it('todos têm texto curto e uma capa que existe em public', async () => {
    for (const e of await new MockEventosRepository().listar()) {
      expect(e.textoCurto.trim(), e.slug).not.toBe('');
      expect(existsSync(`public/${e.capa}`), e.slug).toBe(true);
    }
  });
});

describe('Últimos eventos na home', () => {
  it('mostra os 5 mais recentes e o card final "Ver mais", que leva a /eventos', async () => {
    const eventos = ordenarMaisRecentes(await new MockEventosRepository().listar());
    const html = await (await fetch(`${baseUrl}/`)).text();
    const inicio = html.indexOf('id="ultimos-eventos"');
    expect(inicio).toBeGreaterThan(-1);
    const secao = html.slice(inicio, html.indexOf('</section>', inicio));
    expect(secao).toContain('role="region"');
    expect(secao.match(/class="card-evento"/g)).toHaveLength(5);
    for (const e of eventos.slice(0, 5)) {
      expect(secao).toContain(`href="/eventos/${e.slug}"`);
      expect(secao).toContain(e.nome);
    }
    for (const e of eventos.slice(5)) expect(secao).not.toContain(`/eventos/${e.slug}`);
    expect(secao).toMatch(
      /class="card-evento card-evento--mais"[^>]*href="\/eventos"|href="\/eventos"[^>]*card-evento--mais/,
    );
    expect(secao).toContain('Ver mais');
  });

  it('a seção vem logo depois do hero e antes dos projetos', async () => {
    const html = await (await fetch(`${baseUrl}/`)).text();
    const posicoes = ['class="hero"', 'id="ultimos-eventos"', 'id="projetos"'].map((t) =>
      html.indexOf(t),
    );
    expect(posicoes.every((p) => p > -1)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
  });

  it('o card mostra capa, nome, data e cidade/UF', async () => {
    const html = await (await fetch(`${baseUrl}/`)).text();
    expect(html).toContain('Corrida da Orla (exemplo)');
    expect(html).toContain('datetime="2026-12-06"');
    expect(html).toContain('06/12/2026');
    expect(html).toContain('Salvador/BA');
    expect(html).toContain('img/corrida-de-rua.jpg');
  });
});
