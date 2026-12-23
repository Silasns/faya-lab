import { describe, expect, inject, it } from 'vitest';

const baseUrl = inject('baseUrl');

/** Procura um link pelo texto, sem depender dos espaços, da seta e dos marcadores do Angular. */
const link = (texto: string) => new RegExp(`>\\s*${texto}\\s*(<img[^>]*>)?\\s*(<!---->)*\\s*</a>`);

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
    for (const visivel of ['Sobre', 'Serviços', 'Projetos', 'Eventos', 'Encontre sua foto aqui']) {
      expect(html).toMatch(link(visivel));
    }
    // ordem do menu: Sobre, Serviços, Projetos e Eventos
    const ordem = ['Sobre', 'Serviços', 'Projetos', 'Eventos'].map((n) => html.search(link(n)));
    expect(ordem).toEqual([...ordem].sort((a, b) => a - b));
    expect(ordem.every((posicao) => posicao > -1)).toBe(true);
  });

  it('o menu aparece em todas as páginas, com o hambúrguer fechado e sem a barra de baixo', async () => {
    for (const caminho of ['/', '/eventos', '/404']) {
      const html = await (await fetch(`${baseUrl}${caminho}`)).text();
      expect(html, caminho).toContain('class="topo"');
      expect(html, caminho).toContain('img/logo/logo-compacto-preto.svg');
      expect(html, caminho).toContain('aria-expanded="false"');
      expect(html, caminho).toContain('aria-controls="menu-celular"');
      expect(html, caminho).toMatch(link('Encontre sua foto aqui'));
      expect(html, caminho).toMatch(link('Encontre sua foto')); // versão curta do celular
      expect(html, caminho).not.toContain('class="barra"'); // só aparece depois de rolar
    }
  });

  it('o item Serviços leva à seção da home e o botão em destaque leva aos eventos', async () => {
    const html = await (await fetch(`${baseUrl}/eventos`)).text();
    expect(html).toContain('href="/#servicos"');
    expect(html).toMatch(/href="\/eventos"[^>]*>\s*Encontre sua foto aqui/);
  });

  it('o botão "Encontre sua foto" tem a seta ↗: clara no menu e escura no rodapé', async () => {
    const html = await (await fetch(`${baseUrl}/`)).text();
    const inicio = html.indexOf('<footer class="rodape"');
    const menu = html.slice(0, html.indexOf('</header>'));
    const rodape = html.slice(inicio);
    expect(menu).toContain('img/componentes/seta-diagonal-bege.svg');
    expect(menu).not.toContain('seta-diagonal-preto.svg');
    expect(rodape).toContain('img/componentes/seta-diagonal-preto.svg');
  });

  it('o rodapé aparece em todas as páginas, com logo claro, links do menu, redes e o ano atual', async () => {
    const ano = new Date().getFullYear();
    for (const caminho of ['/', '/eventos', '/404']) {
      const html = await (await fetch(`${baseUrl}${caminho}`)).text();
      const inicio = html.indexOf('<footer class="rodape"');
      const rodape = html.slice(inicio, html.indexOf('</footer>', inicio));
      expect(inicio, caminho).toBeGreaterThan(-1);
      expect(rodape, caminho).toContain('img/logo/logo-horizontal-claro.svg');
      for (const item of ['Sobre', 'Serviços', 'Projetos', 'Eventos', 'Encontre sua foto aqui']) {
        expect(rodape, caminho).toMatch(link(item));
      }
      expect(rodape, caminho).toMatch(link('Instagram'));
      expect(rodape, caminho).toContain(`© ${ano} FAYA LAB. Todos os direitos reservados.`);
    }
  });

  it('links legais sem endereço cadastrado não aparecem no rodapé', async () => {
    const html = await (await fetch(`${baseUrl}/`)).text();
    expect(html).not.toContain('Política de privacidade');
    expect(html).not.toContain('Termos de uso');
  });

  it('o nome é Projetos (e nunca Portfólio) no menu, no rodapé e nas páginas', async () => {
    for (const caminho of ['/', '/eventos', '/sobre', '/projetos', '/404']) {
      const html = await (await fetch(`${baseUrl}${caminho}`)).text();
      expect(html, caminho).toMatch(link('Projetos'));
      expect(html, caminho).not.toMatch(/portf[oó]lio/i);
    }
    const pagina = await (await fetch(`${baseUrl}/projetos`)).text();
    expect(pagina).toContain('<h1>Projetos</h1>');
    expect(pagina).toContain('<title>FAYA LAB · Projetos</title>');
  });

  it('/sobre e /projetos existem (cascas) e abrem com título próprio', async () => {
    for (const [caminho, titulo] of [
      ['/sobre', 'Sobre a FAYA LAB'],
      ['/projetos', 'Projetos'],
    ]) {
      const resposta = await fetch(`${baseUrl}${caminho}`);
      expect(resposta.status, caminho).toBe(200);
      expect(await resposta.text(), caminho).toContain(titulo);
    }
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
