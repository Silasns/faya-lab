import { NgOptimizedImage } from '@angular/common';
import { Component, computed, effect, inject, input } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { Projeto } from '../../conteudo/modelos/projeto';
import { Ampliador } from '../../shared/ui/ampliador/ampliador';
import { GaleriaFotos } from '../../shared/ui/galeria-fotos/galeria-fotos';

/**
 * Página de um projeto (`/projetos/<slug>`, gerada no build): imagem grande no topo e, abaixo,
 * tipo e ano, título, texto, créditos e as galerias "Fotos" e "Bastidores".
 * Campo ou galeria sem conteúdo some.
 */
@Component({
  selector: 'app-pagina-projeto',
  imports: [NgOptimizedImage, RouterLink, GaleriaFotos, Ampliador],
  templateUrl: './pagina-projeto.html',
})
export class PaginaProjeto {
  // Vêm da rota (ver `resolve` em app.routes.ts) e do layout.
  readonly configuracoes = input.required<Configuracoes>();
  readonly projeto = input.required<Projeto>();

  private readonly meta = inject(Meta);

  /** A imagem do topo também amplia (uma foto só, sem setas). */
  protected readonly capaAmpliavel = computed(() => [this.projeto().capa]);

  constructor() {
    // Prévia do link ao compartilhar: mostra a imagem e o título do próprio projeto.
    effect(() => {
      const projeto = this.projeto();
      const site = this.configuracoes().site.url;
      const descricao = projeto.texto[0] ?? projeto.titulo;
      this.meta.updateTag({ name: 'description', content: descricao });
      this.meta.updateTag({ property: 'og:type', content: 'website' });
      this.meta.updateTag({ property: 'og:title', content: projeto.titulo });
      this.meta.updateTag({ property: 'og:description', content: descricao });
      this.meta.updateTag({ property: 'og:image', content: `${site}/${projeto.capa.grande}` });
      this.meta.updateTag({ property: 'og:image:alt', content: projeto.capa.alt });
      this.meta.updateTag({ property: 'og:url', content: `${site}/projetos/${projeto.slug}` });
      this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    });
  }
}
