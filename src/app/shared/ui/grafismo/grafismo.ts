import { Component, computed, input } from '@angular/core';
import { CorGrafismo, TipoGrafismo, caminhoGrafismo } from './caminho-grafismo';

/**
 * Grafismo decorativo da marca, a partir dos SVGs de `public/img/grafismos`.
 *
 *   <app-grafismo tipo="massa" [numero]="1" cor="amarelo-pulso" />
 *
 * Por padrão é decorativo (`alt=""` e `aria-hidden`). Só passe `alt` se a imagem carregar informação.
 * A proporção original é mantida: defina só a largura (ou o tamanho do elemento pai).
 */
@Component({
  selector: 'app-grafismo',
  template: `<img
    [src]="caminho()"
    [alt]="alt()"
    [attr.aria-hidden]="alt() ? null : 'true'"
    loading="lazy"
    decoding="async"
  />`,
  host: { style: 'display: block' },
})
export class Grafismo {
  readonly tipo = input.required<TipoGrafismo>();
  readonly numero = input.required<number>();
  readonly cor = input.required<CorGrafismo>();
  readonly alt = input('');

  protected readonly caminho = computed(() =>
    caminhoGrafismo(this.tipo(), this.numero(), this.cor()),
  );
}
