import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { EventosRepository } from './conteudo/repositorios/eventos.repository';

// Todas as rotas fixas (/, /eventos, /404...) viram HTML pronto no build. A página de cada evento
// (/eventos/<slug>) também: o build gera uma por evento cadastrado.
export const serverRoutes: ServerRoute[] = [
  {
    path: 'eventos/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      const eventos = inject(EventosRepository);
      return (await eventos.listar()).map((evento) => ({ slug: evento.slug }));
    },
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
