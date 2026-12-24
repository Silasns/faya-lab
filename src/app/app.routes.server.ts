import { inject } from '@angular/core';
import { RenderMode, ServerRoute } from '@angular/ssr';
import { EventosRepository } from './conteudo/repositorios/eventos.repository';
import { ProjetosRepository } from './conteudo/repositorios/projetos.repository';

// Todas as rotas fixas (/, /eventos, /404...) viram HTML pronto no build. A página de cada evento
// (/eventos/<slug>) e a de cada projeto (/projetos/<slug>) também: o build gera uma por cadastro.
export const serverRoutes: ServerRoute[] = [
  {
    path: 'eventos/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      const eventos = inject(EventosRepository);
      return (await eventos.listar()).map((evento) => ({ slug: evento.slug }));
    },
  },
  {
    path: 'projetos/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      const projetos = inject(ProjetosRepository);
      return (await projetos.listar()).map((projeto) => ({ slug: projeto.slug }));
    },
  },
  { path: '**', renderMode: RenderMode.Prerender },
];
