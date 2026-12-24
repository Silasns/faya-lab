import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, inject, it } from 'vitest';
import {
  MockConfiguracoesRepository,
  MockProjetosRepository,
} from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');
const projetos = await new MockProjetosRepository().listar();
const { textos } = await new MockConfiguracoesRepository().obter();
const pagina = async (slug: string) => (await fetch(`${baseUrl}/projetos/${slug}`)).text();

describe('foto ampliada: o que já vem no HTML', () => {
  it('cada galeria e a imagem do topo têm a sua janela, fechada', async () => {
    for (const p of projetos) {
      const html = await pagina(p.slug);
      const janelas = [...html.matchAll(/<dialog\b[^>]*>/g)].map((m) => m[0]);
      const esperadas = 1 + (p.fotos.length ? 1 : 0) + (p.bastidores.length ? 1 : 0);
      expect(janelas, p.slug).toHaveLength(esperadas);
      for (const janela of janelas) {
        expect(janela).toContain('class="ampliador"');
        expect(janela).toContain(`aria-label="${textos.ampliador.dialogo}"`);
        expect(janela).not.toMatch(/\sopen[\s=>]/); // fechadas
      }
      expect(html, p.slug).not.toContain('class="ampliador__foto"'); // nada de foto grande aberta
    }
  });

  it('a versão grande das galerias não vem na página: só carrega ao ampliar', async () => {
    for (const p of projetos) {
      const html = await pagina(p.slug);
      const grandesDasGalerias = [...p.fotos, ...p.bastidores]
        .map((f) => f.grande)
        .filter((grande) => grande !== p.capa.grande); // a capa grande é a imagem do topo, que aparece
      for (const grande of grandesDasGalerias)
        expect(html, `${p.slug}: ${grande}`).not.toContain(grande);
      for (const foto of [...p.fotos, ...p.bastidores]) expect(html, p.slug).toContain(foto.src);
    }
  });

  it('cada foto da galeria é um botão que diz o que faz, e a imagem do topo também', async () => {
    const p = projetos.find((x) => x.slug === 'cobertura-corrida-da-orla')!;
    const html = await pagina(p.slug);
    const botoes = [...html.matchAll(/<button[^>]*galeria__botao[^>]*>/g)].map((m) => m[0]);
    expect(botoes).toHaveLength(p.fotos.length + p.bastidores.length);
    for (const botao of botoes) {
      expect(botao).toContain('type="button"');
      expect(botao).toContain(`aria-label="${textos.ampliador.ampliar}: `);
    }
    expect(html).toMatch(/<button[^>]*projeto__capa-botao[^>]*>/);
  });

  it('os textos da janela vêm do conteúdo', () => {
    for (const texto of Object.values(textos.ampliador)) expect(texto.trim()).not.toBe('');
    expect(textos.ampliador.contador).toContain('{atual}');
    expect(textos.ampliador.contador).toContain('{total}');
  });

  it('o CSS limita a foto ao tamanho da tela e trava a página ao abrir', () => {
    const pasta = 'dist/faya-lab/browser';
    const css = readdirSync(pasta)
      .filter((a) => a.endsWith('.css'))
      .map((a) => readFileSync(`${pasta}/${a}`, 'utf8'))
      .join('');
    expect(css).toMatch(/\.ampliador__foto\{[^}]*max-width:100vw/);
    expect(css).toMatch(/\.ampliador__foto\{[^}]*max-height:100svh/);
    expect(css).toMatch(/html:has\(\.ampliador\[open\]\)\{overflow:hidden/);
  });
});
