import { execSync } from 'node:child_process';
import { existsSync, readFileSync, rmSync } from 'node:fs';
import { afterAll, describe, expect, inject, it } from 'vitest';
import { depoimentosVisiveis, identificacao } from '../src/app/conteudo/depoimentos';
import { Depoimento } from '../src/app/conteudo/modelos/depoimento';
import { MockDepoimentosRepository } from '../src/app/conteudo/mock/mock-repositorios';

const baseUrl = inject('baseUrl');
const PASTA_DEV = '.tmp-build-dev';

const depoimento = (extra: Partial<Depoimento> = {}): Depoimento => ({
  tipo: 'atleta',
  texto: 'Texto.',
  nome: 'Nome',
  prova: 'Prova',
  cargo: '',
  empresa: '',
  foto: '',
  exemplo: false,
  ...extra,
});

afterAll(() => rmSync(PASTA_DEV, { recursive: true, force: true }));

describe('regra dos depoimentos', () => {
  it('depoimento de exemplo só aparece no desenvolvimento, nunca no site publicado', () => {
    const lista = [depoimento({ nome: 'Real' }), depoimento({ nome: 'Exemplo', exemplo: true })];
    expect(depoimentosVisiveis(lista, false).map((d) => d.nome)).toEqual(['Real']);
    expect(depoimentosVisiveis(lista, true).map((d) => d.nome)).toEqual(['Real', 'Exemplo']);
  });

  it('só com exemplos, o site publicado fica sem depoimentos (e a seção some)', () => {
    const lista = [depoimento({ exemplo: true }), depoimento({ exemplo: true })];
    expect(depoimentosVisiveis(lista, false)).toEqual([]);
    expect(depoimentosVisiveis([], true)).toEqual([]);
  });

  it('identifica o atleta pela prova e o contratante por cargo e empresa', () => {
    expect(identificacao(depoimento({ tipo: 'atleta', prova: 'Corrida Exemplo' }))).toBe(
      'Corrida Exemplo',
    );
    expect(
      identificacao(
        depoimento({
          tipo: 'contratante',
          prova: '',
          cargo: 'Organização',
          empresa: 'Evento Exemplo',
        }),
      ),
    ).toBe('Organização, Evento Exemplo');
    expect(
      identificacao(
        depoimento({ tipo: 'contratante', prova: '', cargo: '', empresa: 'Só empresa' }),
      ),
    ).toBe('Só empresa');
  });
});

describe('depoimentos de exemplo (mock)', () => {
  it('são o do atleta e o do contratante, os dois marcados como exemplo', async () => {
    const lista = await new MockDepoimentosRepository().listar();
    expect(lista).toHaveLength(2);
    expect(lista.every((d) => d.exemplo)).toBe(true);
    const [atleta, contratante] = lista;
    expect(atleta).toMatchObject({
      tipo: 'atleta',
      texto: 'Achei minha foto no mesmo dia e revivi a chegada inteira.',
      nome: 'Atleta Exemplo',
      prova: 'Corrida Exemplo',
    });
    expect(contratante).toMatchObject({
      tipo: 'contratante',
      texto: 'A equipe entendeu o clima da prova e entregou fotos que usamos o ano todo.',
      nome: 'Contratante Exemplo',
      cargo: 'Organização',
      empresa: 'Evento Exemplo',
    });
  });
});

describe('home com e sem depoimentos', () => {
  it('no site publicado (build de produção) os exemplos não aparecem e a seção some', async () => {
    const html = await (await fetch(`${baseUrl}/`)).text();
    expect(html).not.toContain('id="depoimentos"');
    expect(html).not.toContain('Achei minha foto no mesmo dia');
    expect(html).not.toContain('Contratante Exemplo');
    expect(html).not.toContain('Quem já contou com a FAYA');
  });

  it('no desenvolvimento (build de desenvolvimento) os exemplos aparecem, com tipo, nome e identificação', () => {
    execSync(`npx ng build --configuration development --output-path ${PASTA_DEV}`, {
      stdio: 'pipe',
    });
    const arquivo = `${PASTA_DEV}/browser/index.html`;
    expect(existsSync(arquivo)).toBe(true);
    const html = readFileSync(arquivo, 'utf8');
    const inicio = html.indexOf('id="depoimentos"');
    expect(inicio).toBeGreaterThan(-1);
    const secao = html.slice(inicio, html.indexOf('</section>', inicio));
    expect(secao).toContain('Quem já contou com a FAYA.');
    for (const texto of [
      'Atleta',
      'Achei minha foto no mesmo dia e revivi a chegada inteira.',
      'Atleta Exemplo',
      'Corrida Exemplo',
      'Contratante',
      'A equipe entendeu o clima da prova e entregou fotos que usamos o ano todo.',
      'Contratante Exemplo',
      'Organização, Evento Exemplo',
    ]) {
      expect(secao, texto).toContain(texto);
    }
    expect(secao).not.toContain('class="depoimento__foto"'); // sem foto cadastrada, sem imagem
    // a faixa de apoiadores fica entre os projetos e os depoimentos
    const ordem = ['id="projetos"', 'id="apoiadores"', 'id="depoimentos"'].map((t) =>
      html.indexOf(t),
    );
    expect(ordem.every((p) => p > -1)).toBe(true);
    expect(ordem).toEqual([...ordem].sort((a, b) => a - b));
  }, 240_000);
});
