import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, inject, it } from 'vitest';
import {
  CORES_GRAFISMO,
  QUANTIDADE_GRAFISMOS,
  TipoGrafismo,
  caminhoGrafismo,
} from '../src/app/shared/ui/grafismo/caminho-grafismo';

const baseUrl = inject('baseUrl');

describe('grafismos', () => {
  it('monta o caminho no padrão dos arquivos', () => {
    expect(caminhoGrafismo('contorno', 1, 'roxo-movimento')).toBe(
      'img/grafismos/contorno-01-roxo-movimento.svg',
    );
    expect(caminhoGrafismo('massa', 5, 'vermelho-endorfina')).toBe(
      'img/grafismos/massa-05-vermelho-endorfina.svg',
    );
  });

  it('todo grafismo de todas as cores existe em public/img/grafismos', () => {
    const faltando: string[] = [];
    for (const tipo of Object.keys(QUANTIDADE_GRAFISMOS) as TipoGrafismo[]) {
      for (let n = 1; n <= QUANTIDADE_GRAFISMOS[tipo]; n++) {
        for (const cor of CORES_GRAFISMO) {
          const caminho = caminhoGrafismo(tipo, n, cor);
          if (!existsSync(`public/${caminho}`)) faltando.push(caminho);
        }
      }
    }
    expect(faltando).toEqual([]);
  });

  it('a pasta não tem grafismo fora da lista do componente', () => {
    const total = Object.values(QUANTIDADE_GRAFISMOS).reduce((a, b) => a + b, 0);
    expect(readdirSync('public/img/grafismos')).toHaveLength(total * CORES_GRAFISMO.length);
  });
});

describe('seta do botão', () => {
  it('as duas versões da seta existem e têm a cor certa', () => {
    expect(readFileSync('public/img/componentes/seta-diagonal-bege.svg', 'utf8')).toContain(
      '#F6EDE1',
    );
    expect(readFileSync('public/img/componentes/seta-diagonal-preto.svg', 'utf8')).toContain(
      '#0D0D0D',
    );
  });
});

describe('botão inclinado', () => {
  it('as três versões do botão estão em uso no site', async () => {
    const home = await (await fetch(`${baseUrl}/`)).text();
    expect(home).toMatch(/class="botao botao--claro"/); // faixa de contato
    expect(home).toMatch(/class="[^"]*botao--vermelho"/); // hero e botão de destaque do menu
    const sobre = await (await fetch(`${baseUrl}/sobre`)).text();
    expect(sobre).toMatch(/class="botao"/); // preto (voltar para a home)
  });

  it('o CSS tem hover, foco visível e respeita "reduzir movimento"', () => {
    const arquivos = readdirSync('dist/faya-lab/browser').filter((a) => a.endsWith('.css'));
    const css = arquivos.map((a) => readFileSync(`dist/faya-lab/browser/${a}`, 'utf8')).join('');
    expect(css).toContain('.botao:hover');
    expect(css).toContain('.botao:focus-visible');
    expect(css).toMatch(/prefers-reduced-motion:\s*reduce[^]*transition:\s*none/);
  });
});
