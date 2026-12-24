import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, inject, it } from 'vitest';
import { destinoNoMenu } from '../src/app/conteudo/menu';
import { QUANTIDADE_DESTAQUES, projetosEmDestaque } from '../src/app/conteudo/projetos';
import { MockMenuRepository } from '../src/app/conteudo/mock/mock-repositorios';
import {
  MockConfiguracoesRepository,
  MockHomeRepository,
  MockProjetosRepository,
} from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');
const home = async () => (await fetch(`${baseUrl}/`)).text();

/** O trecho do hero (seção "class=hero") do HTML da home. */
async function hero(): Promise<string> {
  const html = await home();
  const inicio = html.indexOf('<section class="hero"');
  return html.slice(inicio, html.indexOf('</section>', inicio));
}

describe('hero da home', () => {
  it('tem o título, o subtítulo e o botão "Encontre sua foto" que leva a /eventos', async () => {
    const trecho = await hero();
    expect(trecho).toContain('<h1>O movimento merece ser contado.</h1>');
    expect(trecho).toContain('Correu, lutou ou jogou com a gente? Sua foto está aqui.');
    const botao = trecho.match(/<a[^>]*href="\/eventos"[^>]*>[^]*?<\/a>/)?.[0];
    expect(botao).toBeDefined();
    expect(botao).toMatch(/>\s*Encontre sua foto\s*</);
  });

  it('mostra a foto de abertura com os grafismos coloridos do projeto', async () => {
    const trecho = await hero();
    expect(trecho).toContain('img/hero.jpg');
    const grafismos = [...trecho.matchAll(/src="(img\/grafismos\/[^"]+)"/g)].map((m) => m[1]);
    expect(grafismos.length).toBeGreaterThanOrEqual(2);
    // decorativos: sem texto alternativo e escondidos dos leitores de tela
    expect(trecho).toMatch(/<img[^>]*img\/grafismos[^>]*aria-hidden="true"/);
  });

  it('o bloco de números e os textos antigos foram removidos', async () => {
    const html = await home();
    for (const antigo of [
      'class="numeros"',
      'eventos cobertos',
      'fotos entregues',
      'marcas atendidas',
      'Orçar meu evento',
      'class="kicker"',
    ]) {
      expect(html, antigo).not.toContain(antigo);
    }
  });

  it('a altura é metade da tela no computador e cerca de 70% no celular, e cresce se precisar', () => {
    const pasta = 'dist/faya-lab/browser';
    const css = readdirSync(pasta)
      .filter((a) => a.endsWith('.css'))
      .map((a) => readFileSync(`${pasta}/${a}`, 'utf8'))
      .join('');
    expect(css).toMatch(/\.hero\{[^}]*min-height:70svh/);
    // o minificador pode escrever a media query de outro jeito; o que importa é a regra existir
    expect(css).toMatch(/\.hero\{[^}]*min-height:50svh/);
  });
});

describe('Nossos serviços', () => {
  /** O trecho da seção de serviços. */
  async function servicos(): Promise<string> {
    const html = await home();
    const inicio = html.indexOf('id="servicos"');
    return html.slice(inicio, html.indexOf('</section>', inicio));
  }

  it('lista os 4 serviços do conteúdo, na ordem, cada um com ícone, texto e seta', async () => {
    const { servicos: conteudo } = await new MockHomeRepository().obter();
    const trecho = await servicos();
    expect(conteudo.itens.map((s) => s.nome)).toEqual([
      'Fotografia',
      'Audiovisual',
      'Cobertura de eventos',
      'Direção criativa',
    ]);
    const posicoes = conteudo.itens.map((s) => trecho.indexOf(`<h3>${s.nome}</h3>`));
    expect(posicoes.every((p) => p > -1)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
    for (const s of conteudo.itens) {
      expect(trecho, s.nome).toContain(s.descricao);
      expect(trecho, s.nome).toContain(s.icone);
    }
    expect(trecho.match(/seta-diagonal-preto\.svg/g)).toHaveLength(4);
  });

  it('a linha inteira é um link que abre o WhatsApp com a mensagem daquele serviço', async () => {
    const { servicos: conteudo } = await new MockHomeRepository().obter();
    const { contato } = await new MockConfiguracoesRepository().obter();
    const trecho = await servicos();
    const links = [...trecho.matchAll(/<a[^>]*class="servico"[^>]*>[^]*?<\/a>/g)].map((m) => m[0]);
    expect(links).toHaveLength(4);
    links.forEach((link, i) => {
      const { nome, mensagem } = conteudo.itens[i];
      const href = link.match(/href="([^"]+)"/)![1].replaceAll('&amp;', '&');
      expect(href.startsWith(`https://wa.me/${contato.whatsapp}?text=`), nome).toBe(true);
      expect(decodeURIComponent(href.split('text=')[1]), nome).toBe(mensagem);
      expect(link, nome).toContain('target="_blank"');
      expect(link, nome).toContain(`<h3>${nome}</h3>`); // o título está dentro do link
    });
    expect(conteudo.itens[1].mensagem).toBe('Olá, FAYA! Quero saber mais sobre Audiovisual.');
  });

  it('a seção vem depois dos últimos eventos e antes dos projetos, e o menu rola até ela', async () => {
    const html = await home();
    const posicoes = ['id="ultimos-eventos"', 'id="servicos"', 'id="projetos"'].map((t) =>
      html.indexOf(t),
    );
    expect(posicoes.every((p) => p > -1)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
    expect(html).toContain('href="/#servicos"');
  });
});

describe('Faixa final', () => {
  async function faixa(): Promise<string> {
    const html = await home();
    const inicio = html.indexOf('class="contato"');
    return html.slice(inicio, html.indexOf('</section>', inicio));
  }

  it('pergunta "Tem uma história para contar?" e tem o botão principal "Falar com a FAYA LAB" (WhatsApp)', async () => {
    const { contato } = await new MockConfiguracoesRepository().obter();
    const trecho = await faixa();
    expect(trecho).toContain('Tem uma história para contar?');
    const tags = [...trecho.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
    const principal = tags[0];
    expect(principal).toContain('botao--claro');
    expect(principal).toContain('target="_blank"');
    const href = principal.match(/href="([^"]+)"/)![1].replaceAll('&amp;', '&');
    expect(href.startsWith(`https://wa.me/${contato.whatsapp}?text=`)).toBe(true);
    expect(decodeURIComponent(href.split('text=')[1])).toBe(contato.mensagem);
    expect(trecho).toMatch(/>\s*Falar com a FAYA LAB\s*</);
  });

  it('"Conheça a FAYA LAB" fica ao lado e leva à página Sobre, quando ela está no menu', async () => {
    const trecho = await faixa();
    expect(trecho).toMatch(/>\s*Conheça a FAYA LAB\s*</);
    const botoes = [...trecho.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]);
    expect(botoes).toHaveLength(2);
    expect(botoes[1]).toContain('href="/sobre"');
    expect(trecho.indexOf('Falar com a FAYA LAB')).toBeLessThan(
      trecho.indexOf('Conheça a FAYA LAB'),
    );
  });

  it('o botão secundário depende de a página Sobre estar no menu', async () => {
    const menu = await new MockMenuRepository().obter();
    expect(destinoNoMenu(menu, '/sobre')).toBe(true);
    const semSobre = {
      ...menu,
      itens: menu.itens.map((i) => (i.destino === '/sobre' ? { ...i, visivel: false } : i)),
    };
    expect(destinoNoMenu(semSobre, '/sobre')).toBe(false);
    expect(destinoNoMenu(menu, '/nao-existe')).toBe(false);
  });
});

describe('Projetos na home', () => {
  async function secao(): Promise<string> {
    const html = await home();
    const inicio = html.indexOf('id="projetos"');
    return html.slice(inicio, html.indexOf('</section>', inicio));
  }

  it('mostra os 3 projetos marcados como destaque, na ordem do cadastro, e só eles', async () => {
    const projetos = await new MockProjetosRepository().listar();
    const destaques = projetos.filter((p) => p.destaque);
    const naoDestaques = projetos.filter((p) => !p.destaque);
    expect(destaques).toHaveLength(3);
    expect(naoDestaques.length).toBeGreaterThan(0);
    const trecho = await secao();
    const posicoes = destaques.map((p) => trecho.indexOf(`href="/projetos/${p.slug}"`));
    expect(posicoes.every((x) => x > -1)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
    for (const p of naoDestaques) expect(trecho, p.slug).not.toContain(p.slug);
    expect(trecho.match(/class="card-projeto[ "]/g)).toHaveLength(3);
  });

  it('cada card tem capa, título e categoria, com capas em retrato e em paisagem', async () => {
    const destaques = (await new MockProjetosRepository().listar()).filter((p) => p.destaque);
    const trecho = await secao();
    for (const p of destaques) {
      expect(trecho, p.slug).toContain(p.capa.src);
      expect(trecho, p.slug).toContain(`<h3>${p.titulo}</h3>`);
      expect(trecho, p.slug).toContain(`<p>${p.categoria}</p>`);
    }
    const paisagens = destaques.filter((p) => p.capa.largura > p.capa.altura).length;
    expect(paisagens).toBeGreaterThan(0);
    expect(paisagens).toBeLessThan(destaques.length);
    expect(trecho.match(/card-projeto--paisagem/g)).toHaveLength(paisagens);
  });

  it('"Ver todos" leva à página Projetos', async () => {
    const trecho = await secao();
    const link = trecho.match(/<a[^>]*href="\/projetos"[^>]*>[^]*?<\/a>/)?.[0];
    expect(link).toBeDefined();
    expect(link).toMatch(/>\s*Ver todos\s*</);
  });

  it('a seção vem depois dos serviços e antes dos apoiadores', async () => {
    const html = await home();
    const posicoes = ['id="servicos"', 'id="projetos"', 'id="apoiadores"'].map((t) =>
      html.indexOf(t),
    );
    expect(posicoes.every((x) => x > -1)).toBe(true);
    expect(posicoes).toEqual([...posicoes].sort((a, b) => a - b));
  });

  it('os projetos de exemplo da home antiga (sem página) saíram', async () => {
    const trecho = await secao();
    for (const antigo of ['Trail Run', 'Beach Tennis', 'Corrida de Rua', 'Judô', 'class="midia"']) {
      expect(trecho, antigo).not.toContain(antigo);
    }
  });

  it('a regra dos destaques: só os marcados, até 3, na ordem; sem nenhum, a seção some', async () => {
    const projetos = await new MockProjetosRepository().listar();
    expect(QUANTIDADE_DESTAQUES).toBe(3);
    expect(projetosEmDestaque(projetos).map((p) => p.slug)).toEqual([
      'cobertura-corrida-da-orla',
      'minidoc-trail-do-vale',
      'campanha-marca-esportiva',
    ]);
    const todosMarcados = projetos.map((p) => ({ ...p, destaque: true }));
    expect(projetosEmDestaque(todosMarcados)).toHaveLength(3); // o limite da home
    expect(projetosEmDestaque(projetos.map((p) => ({ ...p, destaque: false })))).toEqual([]);
    expect(projetosEmDestaque([])).toEqual([]);
  });
});
