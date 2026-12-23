import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { cidadeUf, formatarData } from '../../../conteudo/eventos';
import { Evento } from '../../../conteudo/modelos/evento';

/**
 * Card de um evento: capa, nome, data e cidade/UF. Leva à página do evento.
 * É o mesmo card da home (carrossel) e da lista em /eventos.
 */
@Component({
  selector: 'app-card-evento',
  imports: [NgOptimizedImage, RouterLink],
  host: { style: 'display: block' },
  template: `
    <a class="card-evento" [routerLink]="['/eventos', evento().slug]">
      <div class="card-evento__capa">
        <img [ngSrc]="evento().capa" width="800" height="1000" [alt]="evento().nome" />
      </div>
      <h3>{{ evento().nome }}</h3>
      <p>
        <time [attr.datetime]="evento().data">{{ data() }}</time> · {{ local() }}
      </p>
    </a>
  `,
})
export class CardEvento {
  readonly evento = input.required<Evento>();

  protected readonly data = computed(() => formatarData(this.evento().data));
  protected readonly local = computed(() => cidadeUf(this.evento()));
}
