import { Routes } from '@angular/router';

const naoEncontrada = {
  title: 'FAYA LAB · Página não encontrada',
  load: () => import('./shared/ui/nao-encontrada/nao-encontrada').then((m) => m.NaoEncontrada),
};

// Cada página é carregada sob demanda e sai do build como HTML pronto.
export const routes: Routes = [
  {
    path: '',
    title: 'FAYA LAB · Foto e vídeo para eventos esportivos e marcas',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'eventos',
    title: 'FAYA LAB · Eventos realizados',
    loadComponent: () => import('./features/eventos/eventos').then((m) => m.Eventos),
  },
  // `/404` sai do build como HTML pronto: é a página de erro que a hospedagem estática serve
  // quando o endereço não existe. A rota `**` cobre os endereços errados dentro do navegador.
  { path: '404', title: naoEncontrada.title, loadComponent: naoEncontrada.load },
  { path: '**', title: naoEncontrada.title, loadComponent: naoEncontrada.load },
];
