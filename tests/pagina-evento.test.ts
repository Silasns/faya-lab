import { describe, expect, inject, it } from 'vitest';
import { formatarData } from '../src/app/conteudo/eventos';
import {
  MockApoiadoresRepository,
  MockEventosRepository,
} from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');
const eventos = await new MockEventosRepository().listar();
const logosDeApoiadores = (await new MockApoiadoresRepository().listar()).map((a) => a.logo);
const pagina = async (slug: string) => (await fetch(`${baseUrl}/eventos/${slug}`)).text();

/** Valor de uma meta tag do <head> (property ou name). */
function meta(html: string, chave: string): string | undefined {
  const tag = html.match(new RegExp(`<meta[^>]*(?:property|name)="${chave}"[^>]*>`))?.[0];
  return tag?.match(/content="([^"]*)"/)?.[1];
}

describe('página do evento', () => {
  it('cada evento cadastrado tem a sua página, gerada no build', async () => {
    for (const e of eventos) {
      const resposta = await fetch(`${baseUrl}/eventos/${e.slug}`);
      expect(resposta.status, e.slug).toBe(200);
    }
  });

  it('endereço de um evento que não existe cai na página de erro (404)', async () => {
    const resposta = await fetch(`${baseUrl}/eventos/nao-existe`);
    expect(resposta.status).toBe(404);
    expect(await resposta.text()).toContain('Página não encontrada');
  });

  it('mostra capa, nome, data, cidade/UF, modalidade e o texto curto', async () => {
    const e = eventos.find((x) => x.slug === 'corrida-da-orla')!;
    const html = await pagina(e.slug);
    expect(html).toContain(`<h1>${e.nome}</h1>`);
    expect(html).toContain(formatarData(e.data));
    expect(html).toContain(`datetime="${e.data}"`);
    expect(html).toContain('Salvador/BA');
    expect(html).toContain(e.modalidade);
    expect(html).toContain(e.textoCurto);
    expect(html).toContain(e.capa);
    expect(html).toContain('<title>FAYA LAB · Corrida da Orla (exemplo)</title>');
  });

  it('o botão "Ver minhas fotos na Fotop" abre a Fotop em nova aba, antes do texto', async () => {
    const e = eventos.find((x) => x.slug === 'corrida-da-orla')!;
    const html = await pagina(e.slug);
    const inicio = html.indexOf('<main class="evento"');
    const principal = html.slice(inicio, html.indexOf('</main>', inicio));
    const botao = principal.match(/<a[^>]*href="\S+fotop[^"]*"[^>]*>/)?.[0];
    expect(botao).toBeDefined();
    expect(botao).toContain(`href="${e.linkFotop}"`);
    expect(botao).toContain('target="_blank"');
    expect(botao).toContain('rel="noopener"');
    expect(principal).toContain('Ver minhas fotos na Fotop');
    expect(principal.indexOf('Ver minhas fotos na Fotop')).toBeLessThan(
      principal.indexOf(e.textoCurto),
    );
    expect(principal).not.toContain('Fotos em breve');
  });

  it('sem link da Fotop, o botão dá lugar a "Fotos em breve"', async () => {
    const semLink = eventos.filter((e) => !e.linkFotop);
    expect(semLink.length).toBeGreaterThan(0);
    for (const e of semLink) {
      const html = await pagina(e.slug);
      expect(html, e.slug).toContain('Fotos em breve');
      expect(html, e.slug).not.toContain('Ver minhas fotos na Fotop');
    }
  });

  it('não mostra fotos do evento além da capa', async () => {
    for (const e of eventos) {
      const html = await pagina(e.slug);
      const inicio = html.indexOf('<main class="evento"');
      const principal = html.slice(inicio, html.indexOf('</main>', inicio));
      const imagens = [...principal.matchAll(/<img[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
      const permitidas = [e.capa, 'img/componentes/seta-diagonal-bege.svg', ...logosDeApoiadores];
      expect(
        imagens.filter((src) => !permitidas.includes(src)),
        e.slug,
      ).toEqual([]);
      expect(imagens, e.slug).toContain(e.capa);
    }
  });

  it('o link compartilhado mostra a capa e o nome do evento (og:image e og:title)', async () => {
    for (const e of eventos) {
      const html = await pagina(e.slug);
      expect(meta(html, 'og:title'), e.slug).toBe(e.nome);
      expect(meta(html, 'og:image'), e.slug).toBe(`https://SEU-DOMINIO/${e.capa}`);
      expect(meta(html, 'og:description'), e.slug).toBe(e.textoCurto);
      expect(meta(html, 'description'), e.slug).toBe(e.textoCurto);
      expect(meta(html, 'og:url'), e.slug).toBe(`https://SEU-DOMINIO/eventos/${e.slug}`);
      expect(meta(html, 'twitter:card'), e.slug).toBe('summary_large_image');
    }
  });

  it('cada página tem texto e título próprios (importante para o Google)', async () => {
    const descricoes = new Set<string | undefined>();
    const titulos = new Set<string | undefined>();
    for (const e of eventos) {
      const html = await pagina(e.slug);
      descricoes.add(meta(html, 'description'));
      titulos.add(html.match(/<title>([^<]*)<\/title>/)?.[1]);
    }
    expect(descricoes.size).toBe(eventos.length);
    expect(titulos.size).toBe(eventos.length);
  });
});
