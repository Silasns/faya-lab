import { describe, expect, inject, it } from 'vitest';
import { mensagemQueroAlgoAssim } from '../src/app/conteudo/projetos';
import {
  MockConfiguracoesRepository,
  MockProjetosRepository,
} from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');
const projetos = await new MockProjetosRepository().listar();
const { contato, textos } = await new MockConfiguracoesRepository().obter();
const pagina = async (slug: string) => (await fetch(`${baseUrl}/projetos/${slug}`)).text();

describe('mensagem "Quero algo assim"', () => {
  it('o modelo do conteúdo vira "Olá, FAYA! Vi o projeto [nome] e quero algo assim."', () => {
    expect(textos.projeto.mensagemQueroAlgoAssim).toBe(
      'Olá, FAYA! Vi o projeto {projeto} e quero algo assim.',
    );
    expect(
      mensagemQueroAlgoAssim(textos.projeto.mensagemQueroAlgoAssim, { titulo: 'Corrida da Orla' }),
    ).toBe('Olá, FAYA! Vi o projeto Corrida da Orla e quero algo assim.');
  });

  it('troca todas as ocorrências de {projeto} e não mexe em títulos com símbolos', () => {
    expect(mensagemQueroAlgoAssim('{projeto} e de novo {projeto}', { titulo: 'A & B $1' })).toBe(
      'A & B $1 e de novo A & B $1',
    );
  });
});

describe('botão "Quero algo assim" no fim da página do projeto', () => {
  /** O trecho do botão e a posição dele na página. */
  async function botaoDe(slug: string) {
    const html = await pagina(slug);
    const inicio = html.indexOf('class="projeto__acao"');
    expect(inicio, slug).toBeGreaterThan(-1);
    const bloco = html.slice(inicio, html.indexOf('</div>', inicio));
    return { html, bloco, inicio };
  }

  it('cada projeto tem o botão, depois das galerias e do texto', async () => {
    for (const p of projetos) {
      const { html, bloco, inicio } = await botaoDe(p.slug);
      expect(bloco, p.slug).toMatch(/>\s*Quero algo assim\s*</);
      expect(inicio, p.slug).toBeGreaterThan(html.indexOf(`<h1>${p.titulo}</h1>`));
      for (const foto of [...p.fotos, ...p.bastidores]) {
        expect(inicio, `${p.slug} ${foto.src}`).toBeGreaterThan(html.indexOf(foto.src));
      }
    }
  });

  it('abre o WhatsApp, em nova aba, com a mensagem do próprio projeto', async () => {
    for (const p of projetos) {
      const { bloco } = await botaoDe(p.slug);
      const tag = bloco.match(/<a\b[^>]*>/)![0];
      const href = tag.match(/href="([^"]+)"/)![1].replaceAll('&amp;', '&');
      expect(href.startsWith(`https://wa.me/${contato.whatsapp}?text=`), p.slug).toBe(true);
      expect(decodeURIComponent(href.split('text=')[1]), p.slug).toBe(
        `Olá, FAYA! Vi o projeto ${p.titulo} e quero algo assim.`,
      );
      expect(tag).toContain('target="_blank"');
      expect(tag).toContain('rel="noopener"');
    }
  });

  it('cada projeto manda uma mensagem diferente', async () => {
    const mensagens = new Set(
      await Promise.all(
        projetos.map(async (p) => {
          const { bloco } = await botaoDe(p.slug);
          return bloco.match(/href="([^"]+)"/)![1];
        }),
      ),
    );
    expect(mensagens.size).toBe(projetos.length);
  });
});
