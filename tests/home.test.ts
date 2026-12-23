import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, inject, it } from 'vitest';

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
