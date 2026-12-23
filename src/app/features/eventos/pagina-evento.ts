import { NgOptimizedImage } from '@angular/common';
import { Component, computed, effect, inject, input } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { apoiadoresParaEvento } from '../../conteudo/apoiadores';
import { cidadeUf, formatarData } from '../../conteudo/eventos';
import { Apoiador } from '../../conteudo/modelos/apoiador';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { Evento } from '../../conteudo/modelos/evento';
import { Menu } from '../../conteudo/modelos/menu';
import { Botao } from '../../shared/ui/botao/botao';
import { FaixaApoiadores } from '../../shared/ui/faixa-apoiadores/faixa-apoiadores';

/**
 * Página de um evento (`/eventos/<slug>`, gerada no build): o atleta confirma que é a prova dele
 * e vai direto às fotos na Fotop. Mostra só a capa, sem as fotos do evento.
 */
@Component({
  selector: 'app-pagina-evento',
  imports: [NgOptimizedImage, RouterLink, Botao, FaixaApoiadores],
  templateUrl: './pagina-evento.html',
})
export class PaginaEvento {
  // Vêm da rota (ver `resolve` em app.routes.ts) e do layout.
  readonly configuracoes = input.required<Configuracoes>();
  readonly menu = input.required<Menu>();
  readonly evento = input.required<Evento>();
  readonly apoiadores = input.required<Apoiador[]>();

  private readonly meta = inject(Meta);

  protected readonly data = computed(() => formatarData(this.evento().data));
  /** Apoiadores do evento; sem nenhum, a faixa some (ou mostra os gerais, se o toggle estiver ligado). */
  protected readonly faixa = computed(() =>
    apoiadoresParaEvento(
      this.apoiadores(),
      this.evento().slug,
      this.configuracoes().featureToggles.apoiadoresGeraisNoEvento,
    ),
  );
  protected readonly local = computed(() => cidadeUf(this.evento()));

  constructor() {
    // Prévia do link (WhatsApp, Instagram, Google): mostra a capa e o nome do evento.
    effect(() => {
      const evento = this.evento();
      const site = this.configuracoes().site.url;
      this.meta.updateTag({ name: 'description', content: evento.textoCurto });
      this.meta.updateTag({ property: 'og:type', content: 'website' });
      this.meta.updateTag({ property: 'og:title', content: evento.nome });
      this.meta.updateTag({ property: 'og:description', content: evento.textoCurto });
      this.meta.updateTag({ property: 'og:image', content: `${site}/${evento.capa}` });
      this.meta.updateTag({ property: 'og:image:alt', content: evento.nome });
      this.meta.updateTag({ property: 'og:url', content: `${site}/eventos/${evento.slug}` });
      this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    });
  }
}
