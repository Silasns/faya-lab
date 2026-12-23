import { describe, expect, inject, it } from 'vitest';

const baseUrl = inject('baseUrl');

describe('site buildado', () => {
  it('a home retorna 200 e mostra "Em Construção"', async () => {
    const resposta = await fetch(`${baseUrl}/`);
    expect(resposta.status).toBe(200);
    expect(await resposta.text()).toContain('Em Construção');
  });

  it('a home sai do build com o conteúdo do repository e o menu visível', async () => {
    const html = await (await fetch(`${baseUrl}/`)).text();
    expect(html).toContain('O movimento merece ser contado.');
    expect(html).toContain('Histórias em movimento.');
    for (const visivel of ['Serviços', 'Eventos', 'Contato', 'Encontre sua foto aqui']) {
      expect(html).toContain(`>${visivel}</a>`);
    }
    for (const oculto of ['>Sobre</a>', '>Portfólio</a>']) expect(html).not.toContain(oculto);
  });

  it('/eventos retorna 200 com e sem a barra final', async () => {
    for (const caminho of ['/eventos', '/eventos/']) {
      const resposta = await fetch(`${baseUrl}${caminho}`);
      expect(resposta.status, caminho).toBe(200);
      expect(await resposta.text()).toContain('Eventos realizados');
    }
  });

  it('um endereço que não existe retorna 404 com links para a home e os eventos', async () => {
    const resposta = await fetch(`${baseUrl}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
    const html = await resposta.text();
    expect(html).toContain('Página não encontrada');
    expect(html).toContain('href="/"');
    expect(html).toContain('href="/eventos"');
  });
});
