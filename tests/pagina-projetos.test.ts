import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, inject, it } from 'vitest';
import { MockProjetosRepository } from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');
const projetos = await new MockProjetosRepository().listar();
const pagina = async () => (await fetch(`${baseUrl}/projetos`)).text();

function principal(html: string): string {
  const inicio = html.indexOf('<main class="lista-projetos"');
  return html.slice(inicio, html.indexOf('</main>', inicio));
}

const css = readdirSync('dist/faya-lab/browser')
  .filter((a) => a.endsWith('.css'))
  .map((a) => readFileSync(`dist/faya-lab/browser/${a}`, 'utf8'))
  .join('');

describe('página Projetos', () => {
  it('abre em /projetos com o título "Projetos"', async () => {
    const resposta = await fetch(`${baseUrl}/projetos`);
    expect(resposta.status).toBe(200);
    const html = await resposta.text();
    expect(html).toContain('<h1>Projetos</h1>');
    expect(html).toContain('<title>FAYA LAB · Projetos</title>');
  });

  it('lista todos os projetos, na ordem definida no conteúdo, cada um com capa, título e categoria', async () => {
    const html = principal(await pagina());
    const posicoes = projetos.map((p) => html.indexOf(`href="/projetos/${p.slug}"`));
    expect(posicoes.every((x) => x > -1)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
    expect(projetos.map((p) => p.ordem)).toEqual([1, 2, 3, 4]);
    for (const p of projetos) {
      expect(html, p.slug).toContain(`<h3>${p.titulo}</h3>`);
      expect(html, p.slug).toContain(`<p>${p.categoria}</p>`);
      expect(html, p.slug).toContain(p.capa.src);
    }
    expect(html.match(/class="card-projeto[ "]/g)).toHaveLength(projetos.length);
  });

  it('não tem filtros nem busca', async () => {
    const html = principal(await pagina());
    for (const controle of ['<select', 'type="search"', '<input', 'Limpar filtros']) {
      expect(html, controle).not.toContain(controle);
    }
  });

  it('o card de capa em paisagem é marcado, e há capas em retrato e em paisagem', async () => {
    const html = principal(await pagina());
    const paisagens = projetos.filter((p) => p.capa.largura > p.capa.altura).length;
    expect(paisagens).toBeGreaterThan(0);
    expect(paisagens).toBeLessThan(projetos.length);
    expect(html.match(/card-projeto--paisagem/g)).toHaveLength(paisagens);
  });

  it('só o projeto que tem vídeo ganha a prévia, sem som e sem baixar antes de precisar', async () => {
    const html = principal(await pagina());
    const videos = [...html.matchAll(/<video\b[^>]*>/g)].map((m) => m[0]);
    expect(videos).toHaveLength(projetos.filter((p) => p.video).length);
    for (const video of videos) {
      expect(video).toContain('muted');
      expect(video).toContain('preload="none"');
      expect(video).toContain('loop');
    }
  });

  it('o item Projetos está no menu', async () => {
    const html = await pagina();
    expect(html).toMatch(/href="\/projetos"[^>]*>\s*Projetos\s*(<!---->)*\s*<\/a>/);
  });
});

describe('visual da página Projetos (CSS)', () => {
  it('tem fundo Preto Grafite e, no celular, uma coluna só', () => {
    expect(css).toMatch(/\.lista-projetos\{[^}]*background:var\(--preto-grafite\)/);
    expect(css).toMatch(/\.lista-projetos__grade\{[^}]*display:grid/);
    // a primeira regra (a do celular) não tem colunas; a coluna dupla vem depois, só para o computador
    const regraDoCelular = css.match(/\.lista-projetos__grade\{[^}]*\}/)?.[0] ?? '';
    expect(regraDoCelular).not.toContain('grid-template-columns');
  });

  it('no computador o grid é desencontrado: duas colunas, a segunda mais abaixo', () => {
    expect(css).toMatch(/\.lista-projetos__grade\{[^}]*grid-template-columns:repeat\(2/);
    expect(css).toMatch(/\.lista-projetos__grade li:nth-child\(2n\)\{[^}]*margin-top/);
  });

  it('os cards têm cantos de câmera sobre a capa', () => {
    const regra = css.match(/\.card-projeto__midia:after\{[^}]*\}/)?.[0] ?? '';
    expect(regra).toContain('position:absolute');
    expect((regra.match(/linear-gradient/g) ?? []).length).toBe(8); // 4 cantos, 2 traços cada
  });

  it('passar o mouse (ou o foco) num card apaga um pouco os outros, só no computador com mouse', () => {
    expect(css).toMatch(/@media\s*\(min-width:768px\)\s*and\s*\(hover:hover\)/);
    expect(css).toContain(
      '.lista-projetos__grade:has(.card-projeto:hover) .card-projeto:not(:hover)',
    );
    expect(css).toContain(':has(.card-projeto:focus-visible)');
    expect(css).toMatch(/opacity:\.35/);
  });
});
