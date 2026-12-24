import { NgOptimizedImage } from '@angular/common';
import { Component, ElementRef, inject, input, viewChild } from '@angular/core';
import { TextosAmpliador } from '../../../conteudo/modelos/configuracoes';
import { Imagem } from '../../../conteudo/modelos/projeto';
import { TituloPalavras } from '../animacao/titulo-palavras';
import { Ampliador } from '../ampliador/ampliador';

/**
 * Galeria de fotos que alterna duas fotos grandes e três menores, em ciclo de cinco.
 * Clicar numa foto amplia (`<app-ampliador>`). Sem fotos, a galeria inteira (título incluído) some.
 */
@Component({
  selector: 'app-galeria-fotos',
  imports: [NgOptimizedImage, TituloPalavras, Ampliador],
  templateUrl: './galeria-fotos.html',
})
export class GaleriaFotos {
  readonly titulo = input.required<string>();
  readonly imagens = input.required<readonly Imagem[]>();
  readonly textos = input.required<TextosAmpliador>();

  private readonly ampliador = viewChild(Ampliador);
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Posição 0 e 1 do ciclo: grandes. Posições 2, 3 e 4: menores (a última ocupa a linha no celular). */
  protected classeDaFoto(indice: number): string {
    const posicao = indice % 5;
    if (posicao < 2) return 'galeria__foto galeria__foto--grande';
    return posicao === 4
      ? 'galeria__foto galeria__foto--pequena galeria__foto--ultima'
      : 'galeria__foto galeria__foto--pequena';
  }

  protected ampliar(indice: number): void {
    this.ampliador()?.abrir(indice);
  }

  /** Ao fechar, a página volta para a última foto vista (mesmo que a pessoa tenha passado outras). */
  protected voltarPara(indice: number): void {
    const botao = this.elemento.nativeElement.querySelector<HTMLElement>(
      `button[data-indice="${indice}"]`,
    );
    botao?.focus();
    botao?.scrollIntoView({ block: 'center' });
  }
}
