import { Routes } from '@angular/router';
import {
  resolverConfiguracoes,
  resolverEventos,
  resolverHome,
  resolverMenu,
} from './conteudo/resolvers';

const naoEncontrada = {
  title: 'FAYA LAB · Página não encontrada',
  resolve: { configuracoes: resolverConfiguracoes },
  loadComponent: () =>
    import('./shared/ui/nao-encontrada/nao-encontrada').then((m) => m.NaoEncontrada),
};

// Cada página é carregada sob demanda e sai do build como HTML pronto.
// O conteúdo vem dos repositórios, pelos resolvers (as telas recebem os dados como `input()`).
export const routes: Routes = [
  {
    path: '',
    title: 'FAYA LAB · Foto e vídeo para eventos esportivos e marcas',
    resolve: { configuracoes: resolverConfiguracoes, menu: resolverMenu, conteudo: resolverHome },
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'eventos',
    title: 'FAYA LAB · Eventos realizados',
    resolve: { configuracoes: resolverConfiguracoes, eventos: resolverEventos },
    loadComponent: () => import('./features/eventos/eventos').then((m) => m.Eventos),
  },
  // `/404` sai do build como HTML pronto: é a página de erro que a hospedagem estática serve
  // quando o endereço não existe. A rota `**` cobre os endereços errados dentro do navegador.
  { path: '404', ...naoEncontrada },
  { path: '**', ...naoEncontrada },
];
