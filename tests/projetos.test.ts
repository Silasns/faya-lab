import { existsSync } from 'node:fs';
import { describe, expect, inject, it } from 'vitest';
import { Projeto } from '../src/app/conteudo/modelos/projeto';
import { MockProjetosRepository } from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');
const projetos = await new MockProjetosRepository().listar();
const por = (slug: string) => projetos.find((p) => p.slug === slug)!;
const pagina = async (slug: string) => (await fetch(`${baseUrl}/projetos/${slug}`)).text();

/** Valor de uma meta tag do <head> (property ou name). */
function meta(html: string, chave: string): string | undefined {
  const tag = html.match(new RegExp(`<meta[^>]*(?:property|name)="${chave}"[^>]*>`))?.[0];
  return tag?.match(/content="([^"]*)"/)?.[1];
}

/** O miolo (<main>) da página do projeto. */
function principal(html: string): string {
  const inicio = html.indexOf('<main class="projeto"');
  return html.slice(inicio, html.indexOf('</main>', inicio));
}

const imagensDe = (p: Projeto) => [p.capa, ...p.fotos, ...p.bastidores];

describe('projetos de exemplo (mock)', () => {
  it('são 4 fictícios (2 de evento e 2 de marca), todos marcados como exemplo', () => {
    expect(projetos).toHaveLength(4);
    expect(projetos.every((p) => p.exemplo)).toBe(true);
    expect(projetos.filter((p) => p.tipo === 'evento')).toHaveLength(2);
    expect(projetos.filter((p) => p.tipo === 'marca')).toHaveLength(2);
    expect(new Set(projetos.map((p) => p.slug)).size).toBe(4);
  });

  it('vêm na ordem do cadastro, com 3 destacados e capas em retrato e em paisagem', () => {
    expect(projetos.map((p) => p.ordem)).toEqual([1, 2, 3, 4]);
    expect(projetos.filter((p) => p.destaque)).toHaveLength(3);
    const formas = projetos.map((p) => (p.capa.largura > p.capa.altura ? 'paisagem' : 'retrato'));
    expect(formas).toContain('retrato');
    expect(formas).toContain('paisagem');
  });

  it('todas as fotos (miniatura e versão grande) existem em public', () => {
    for (const p of projetos) {
      for (const imagem of imagensDe(p)) {
        expect(existsSync(`public/${imagem.src}`), imagem.src).toBe(true);
        expect(existsSync(`public/${imagem.grande}`), imagem.grande).toBe(true);
      }
      if (p.video) expect(existsSync(`public/${p.video}`), p.video).toBe(true);
    }
  });

  it('há projetos com campos vazios, para provar que o campo some', () => {
    expect(projetos.some((p) => !p.ano)).toBe(true);
    expect(projetos.some((p) => p.bastidores.length === 0)).toBe(true);
    expect(projetos.some((p) => p.creditos.length === 0)).toBe(true);
    expect(projetos.some((p) => !p.video)).toBe(true);
  });
});

describe('página do projeto', () => {
  it('cada projeto cadastrado tem a sua página, gerada no build', async () => {
    for (const p of projetos) {
      expect((await fetch(`${baseUrl}/projetos/${p.slug}`)).status, p.slug).toBe(200);
    }
  });

  it('endereço de um projeto que não existe cai na página de erro (404)', async () => {
    const resposta = await fetch(`${baseUrl}/projetos/nao-existe`);
    expect(resposta.status).toBe(404);
    expect(await resposta.text()).toContain('Página não encontrada');
  });

  it('mostra a imagem grande no topo e, abaixo, tipo e ano, título, texto e créditos', async () => {
    const p = por('cobertura-corrida-da-orla');
    const html = principal(await pagina(p.slug));
    const posicoes = [
      html.indexOf(p.capa.grande),
      html.indexOf('Cobertura de evento'),
      html.indexOf(`<h1>${p.titulo}</h1>`),
      html.indexOf(p.texto[0]),
      html.indexOf('Créditos'),
      html.indexOf('>Fotos<'),
    ];
    expect(posicoes.every((x) => x > -1)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
    expect(html).toContain('datetime="2026"');
    for (const c of p.creditos) {
      expect(html).toContain(c.funcao);
      expect(html).toContain(c.nome);
    }
    for (const paragrafo of p.texto) expect(html).toContain(paragrafo);
  });

  it('tem as galerias "Fotos" e "Bastidores", com todas as fotos', async () => {
    const p = por('cobertura-corrida-da-orla');
    const html = principal(await pagina(p.slug));
    expect(html).toMatch(/>\s*Fotos\s*</);
    expect(html).toMatch(/>\s*Bastidores\s*</);
    expect((html.match(/class="galeria__foto /g) ?? []).length).toBe(
      p.fotos.length + p.bastidores.length,
    );
  });

  it('a galeria alterna duas fotos grandes e três menores', async () => {
    const p = por('cobertura-corrida-da-orla'); // 7 fotos: 2 + 3 + 2
    const html = principal(await pagina(p.slug));
    const fotos = html.slice(html.indexOf('>Fotos<'), html.indexOf('>Bastidores<'));
    const tipos = [...fotos.matchAll(/class="galeria__foto galeria__foto--(grande|pequena)/g)].map(
      (m) => m[1],
    );
    expect(tipos).toEqual([
      'grande',
      'grande',
      'pequena',
      'pequena',
      'pequena',
      'grande',
      'grande',
    ]);
  });

  it('campo ou galeria sem conteúdo some', async () => {
    const semAno = principal(await pagina('serie-editorial-judo'));
    expect(semAno).not.toContain('<time');
    expect(semAno).not.toContain(' · '); // sem ano, sem o separador
    const semBastidores = principal(await pagina('minidoc-trail-do-vale'));
    expect(semBastidores).toMatch(/>\s*Fotos\s*</);
    expect(semBastidores).not.toMatch(/>\s*Bastidores\s*</);
    const semCreditos = principal(await pagina('campanha-marca-esportiva'));
    expect(semCreditos).not.toContain('Créditos');
    expect(semCreditos).not.toContain('<dl');
  });

  it('o link compartilhado tem prévia própria (título, descrição e imagem do projeto)', async () => {
    for (const p of projetos) {
      const html = await pagina(p.slug);
      expect(meta(html, 'og:title'), p.slug).toBe(p.titulo);
      expect(meta(html, 'og:description'), p.slug).toBe(p.texto[0]);
      expect(meta(html, 'og:image'), p.slug).toBe(`https://SEU-DOMINIO/${p.capa.grande}`);
      expect(meta(html, 'og:url'), p.slug).toBe(`https://SEU-DOMINIO/projetos/${p.slug}`);
      expect(html, p.slug).toContain(`<title>FAYA LAB · ${p.titulo}</title>`);
    }
    const titulos = new Set(
      await Promise.all(projetos.map(async (p) => meta(await pagina(p.slug), 'og:title'))),
    );
    expect(titulos.size).toBe(4);
  });
});
