import { describe, expect, inject, it } from 'vitest';

const baseUrl = inject('baseUrl');

describe('site buildado', () => {
  it('a home retorna 200 e mostra "Em Construção"', async () => {
    const resposta = await fetch(`${baseUrl}/`);
    expect(resposta.status).toBe(200);
    expect(await resposta.text()).toContain('Em Construção');
  });

  it('um endereço que não existe retorna 404', async () => {
    const resposta = await fetch(`${baseUrl}/pagina-que-nao-existe`);
    expect(resposta.status).toBe(404);
  });
});
