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

  it('o menu aparece em todas as páginas, com o hambúrguer fechado e sem a barra de baixo', async () => {
    for (const caminho of ['/', '/eventos', '/404']) {
      const html = await (await fetch(`${baseUrl}${caminho}`)).text();
      expect(html, caminho).toContain('class="topo"');
      expect(html, caminho).toContain('img/logo/logo-compacto-preto.svg');
      expect(html, caminho).toContain('aria-expanded="false"');
      expect(html, caminho).toContain('aria-controls="menu-celular"');
      expect(html, caminho).toContain('>Encontre sua foto aqui</a>');
      expect(html, caminho).toContain('>Encontre sua foto</a>'); // versão curta do celular
      expect(html, caminho).not.toContain('class="barra"'); // só aparece depois de rolar
    }
  });

  it('o item Serviços leva à seção da home e Contato abre o WhatsApp', async () => {
    const html = await (await fetch(`${baseUrl}/eventos`)).text();
    expect(html).toContain('href="/#servicos"');
    expect(html).toMatch(/href="https:\/\/wa\.me\/\d+\?text=[^"]+"[^>]*>Contato</);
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
