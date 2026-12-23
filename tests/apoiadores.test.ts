import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, inject, it } from 'vitest';
import {
  LOGOS_PARA_ROLAR,
  apoiadoresDoEvento,
  apoiadoresGerais,
  apoiadoresParaEvento,
  deveRolar,
} from '../src/app/conteudo/apoiadores';
import {
  MockApoiadoresRepository,
  MockEventosRepository,
} from '../src/app/conteudo/mock/mock-repositorios';
import { MockConfiguracoesRepository } from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');
const apoiadores = await new MockApoiadoresRepository().listar();
const eventos = await new MockEventosRepository().listar();
const nomes = (lista: { nome: string }[]) =>
  lista.map((a) => a.nome.replace('Apoiador de exemplo ', 'A'));

/** A faixa de apoiadores da página de um evento (vazia se a faixa não existir). */
async function faixa(slug: string): Promise<string> {
  const html = await (await fetch(`${baseUrl}/eventos/${slug}`)).text();
  const inicio = html.indexOf('class="apoiadores"');
  return inicio < 0 ? '' : html.slice(inicio, html.indexOf('</ul>', inicio));
}

describe('escolha dos apoiadores', () => {
  it('o evento mostra os próprios apoiadores, na ordem cadastrada', () => {
    expect(nomes(apoiadoresDoEvento(apoiadores, 'corrida-da-orla'))).toEqual(['A1', 'A2', 'A3']);
    expect(nomes(apoiadoresDoEvento(apoiadores, 'pedal-da-primavera'))).toEqual(['A3', 'A4']);
    const desordenados = [...apoiadores].reverse();
    expect(nomes(apoiadoresDoEvento(desordenados, 'corrida-da-orla'))).toEqual(['A1', 'A2', 'A3']);
  });

  it('evento sem apoiadores próprios não mostra nada com o toggle desligado (o padrão)', () => {
    expect(apoiadoresParaEvento(apoiadores, 'copa-de-judo', false)).toEqual([]);
    expect(apoiadoresParaEvento(apoiadores, 'evento-que-nao-existe', false)).toEqual([]);
  });

  it('com o toggle ligado, o evento sem apoiadores próprios mostra os gerais', () => {
    expect(nomes(apoiadoresParaEvento(apoiadores, 'copa-de-judo', true))).toEqual(['A1', 'A2']);
    expect(nomes(apoiadoresGerais(apoiadores))).toEqual(['A1', 'A2']);
  });

  it('o toggle não troca os apoiadores de quem já tem os próprios', () => {
    const com = apoiadoresParaEvento(apoiadores, 'pedal-da-primavera', true);
    const sem = apoiadoresParaEvento(apoiadores, 'pedal-da-primavera', false);
    expect(nomes(com)).toEqual(['A3', 'A4']);
    expect(com).toEqual(sem);
  });

  it('o toggle vem desligado por padrão nas configurações', async () => {
    const { featureToggles } = await new MockConfiguracoesRepository().obter();
    expect(featureToggles.apoiadoresGeraisNoEvento).toBe(false);
  });
});

describe('apoiadores de exemplo (mock)', () => {
  it('têm logo que existe, e um deles não tem link', () => {
    for (const a of apoiadores) expect(existsSync(`public/${a.logo}`), a.nome).toBe(true);
    expect(apoiadores.filter((a) => !a.link)).toHaveLength(1);
  });

  it('só apontam para eventos que existem, e há evento sem nenhum apoiador', () => {
    const slugs = new Set(eventos.map((e) => e.slug));
    for (const a of apoiadores)
      for (const slug of a.eventos) expect(slugs.has(slug), slug).toBe(true);
    const semApoiador = eventos.filter((e) => apoiadoresDoEvento(apoiadores, e.slug).length === 0);
    expect(semApoiador.length).toBeGreaterThanOrEqual(1);
  });
});

describe('faixa de apoiadores na página do evento', () => {
  it('aparece abaixo do botão da Fotop, com os logos na ordem', async () => {
    const html = await (await fetch(`${baseUrl}/eventos/corrida-da-orla`)).text();
    const botao = html.indexOf('Ver minhas fotos na Fotop');
    const inicio = html.indexOf('class="apoiadores"');
    const texto = html.indexOf('class="evento__texto"');
    expect(botao).toBeGreaterThan(-1);
    expect(inicio).toBeGreaterThan(botao);
    expect(inicio).toBeLessThan(texto);
    const logos = [
      ...(await faixa('corrida-da-orla')).matchAll(/src="(img\/apoiadores\/[^"]+)"/g),
    ].map((m) => m[1]);
    expect(logos).toEqual([
      'img/apoiadores/exemplo-01.svg',
      'img/apoiadores/exemplo-02.svg',
      'img/apoiadores/exemplo-03.svg',
    ]);
  });

  it('cada logo com link abre o site da marca em nova aba; sem link, o logo não é link', async () => {
    const html = await faixa('corrida-da-orla');
    const tags = [...html.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
    expect(tags).toHaveLength(2); // o 3º logo não tem link
    for (const [tag, site] of [
      [tags[0], 'apoiador-1'],
      [tags[1], 'apoiador-2'],
    ]) {
      expect(tag).toContain(`href="https://www.exemplo.com.br/${site}"`);
      expect(tag).toContain('target="_blank"');
      expect(tag).toContain('rel="noopener sponsored"');
    }
    const logo3 = html.slice(
      html.indexOf('exemplo-03.svg') - 80,
      html.indexOf('exemplo-03.svg') + 40,
    );
    expect(logo3).not.toContain('<a');
    expect(html).toContain('alt="Apoiador de exemplo 3"');
  });

  it('evento sem apoiadores próprios esconde a faixa inteira', async () => {
    expect(await faixa('copa-de-judo')).toBe('');
    expect(await faixa('corrida-noturna')).toBe('');
    const html = await (await fetch(`${baseUrl}/eventos/copa-de-judo`)).text();
    expect(html).not.toContain('apoiadores__titulo');
  });
});

describe('faixa de apoiadores da home', () => {
  it('só corre sozinha com logos suficientes; com poucos, fica parada', () => {
    expect(LOGOS_PARA_ROLAR).toBe(5);
    for (const quantidade of [0, 1, 2, 4])
      expect(deveRolar(quantidade), String(quantidade)).toBe(false);
    for (const quantidade of [5, 6, 12])
      expect(deveRolar(quantidade), String(quantidade)).toBe(true);
  });

  it('sem apoiadores gerais, a faixa da home some', () => {
    expect(apoiadoresGerais([])).toEqual([]);
    expect(apoiadoresGerais(apoiadores.map((a) => ({ ...a, apareceNaHome: false })))).toEqual([]);
  });

  it('com os apoiadores de exemplo (só 2 gerais) a faixa da home aparece parada', async () => {
    const html = await (await fetch(`${baseUrl}/`)).text();
    const inicio = html.indexOf('id="apoiadores"');
    expect(inicio).toBeGreaterThan(-1);
    const secao = html.slice(inicio, html.indexOf('</section>', inicio));
    const logos = [...secao.matchAll(/src="(img\/apoiadores\/[^"]+)"/g)].map((m) => m[1]);
    expect(logos).toEqual(['img/apoiadores/exemplo-01.svg', 'img/apoiadores/exemplo-02.svg']);
    expect(secao).not.toContain('apoiadores--rolando'); // parada
    expect(secao).not.toContain('apoiadores__copia'); // sem a cópia do ciclo
    expect(secao).toContain('aria-label="Apoio"');
  });

  it('fica entre os projetos e o fim da página, depois dos serviços', async () => {
    const html = await (await fetch(`${baseUrl}/`)).text();
    const posicoes = ['id="servicos"', 'id="projetos"', 'id="apoiadores"', 'class="contato"'].map(
      (t) => html.indexOf(t),
    );
    expect(posicoes.every((p) => p > -1)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
  });
});

describe('CSS da faixa de apoiadores', () => {
  const pasta = 'dist/faya-lab/browser';
  const css = readdirSync(pasta)
    .filter((a) => a.endsWith('.css'))
    .map((a) => readFileSync(`${pasta}/${a}`, 'utf8'))
    .join('');

  it('a faixa parada quebra de linha (sem rolagem horizontal no celular)', () => {
    const regra = css.match(/\.apoiadores__lista\{[^}]*\}/)?.[0] ?? '';
    expect(regra).toContain('flex-wrap:wrap');
    expect(regra).not.toContain('flex:none'); // só a faixa que corre pode ter largura fixa
  });

  it('só a faixa que corre tem a animação, e ela pausa no hover e no foco', () => {
    expect(css).toMatch(
      /\.apoiadores--rolando \.apoiadores__trilho\{[^}]*animation:apoiadores-correr/,
    );
    expect(css).toContain('.apoiadores--rolando:hover .apoiadores__trilho');
    expect(css).toContain('.apoiadores--rolando:focus-within .apoiadores__trilho');
    expect(css).toContain('animation-play-state:paused');
  });
});
