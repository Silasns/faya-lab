import { Routes } from '@angular/router';
import {
  resolverConfiguracoes,
  resolverDepoimentos,
  resolverApoiadores,
  resolverEvento,
  resolverEventos,
  resolverHome,
  resolverMenu,
  resolverProjeto,
  resolverProjetos,
  tituloDoEvento,
  tituloDoProjeto,
} from './conteudo/resolvers';
import { Layout } from './shared/ui/layout/layout';

const naoEncontrada = {
  title: 'FAYA LAB · Página não encontrada',
  loadComponent: () =>
    import('./shared/ui/nao-encontrada/nao-encontrada').then((m) => m.NaoEncontrada),
};

// Cada página é carregada sob demanda e sai do build como HTML pronto.
// O conteúdo vem dos repositórios, pelos resolvers (as telas recebem os dados como `input()`).
// Todas as páginas ficam dentro do layout (menu no topo). Como a rota do layout tem caminho
// vazio, as páginas também recebem `configuracoes` e `menu` do layout.
export const routes: Routes = [
  {
    path: '',
    component: Layout,
    resolve: { configuracoes: resolverConfiguracoes, menu: resolverMenu },
    children: [
      {
        path: '',
        title: 'FAYA LAB · Foto e vídeo para eventos esportivos e marcas',
        resolve: {
          conteudo: resolverHome,
          eventos: resolverEventos,
          depoimentos: resolverDepoimentos,
          apoiadores: resolverApoiadores,
          projetos: resolverProjetos,
        },
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
      },
      {
        path: 'eventos',
        title: 'FAYA LAB · Eventos realizados',
        resolve: { eventos: resolverEventos },
        loadComponent: () => import('./features/eventos/eventos').then((m) => m.Eventos),
      },
      {
        path: 'eventos/:slug',
        title: tituloDoEvento,
        resolve: { evento: resolverEvento, apoiadores: resolverApoiadores },
        loadComponent: () => import('./features/eventos/pagina-evento').then((m) => m.PaginaEvento),
      },
      {
        path: 'sobre',
        title: 'FAYA LAB · Sobre',
        loadComponent: () => import('./features/sobre/sobre').then((m) => m.Sobre),
      },
      {
        path: 'projetos/:slug',
        title: tituloDoProjeto,
        resolve: { projeto: resolverProjeto },
        loadComponent: () =>
          import('./features/projetos/pagina-projeto').then((m) => m.PaginaProjeto),
      },
      {
        path: 'projetos',
        title: 'FAYA LAB · Projetos',
        resolve: { projetos: resolverProjetos },
        loadComponent: () => import('./features/projetos/projetos').then((m) => m.Projetos),
      },
      // `/404` sai do build como HTML pronto: é a página de erro que a hospedagem estática serve
      // quando o endereço não existe. A rota `**` cobre os endereços errados dentro do navegador.
      { path: '404', ...naoEncontrada },
      { path: '**', ...naoEncontrada },
    ],
  },
];
