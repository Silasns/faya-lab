import { RenderMode, ServerRoute } from '@angular/ssr';

// Todas as rotas fixas (/, /eventos, /404) viram HTML pronto no build.
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];
