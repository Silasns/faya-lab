import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';
import { Imagem } from '../../../conteudo/modelos/projeto';
import { TituloPalavras } from '../animacao/titulo-palavras';

/**
 * Galeria de fotos que alterna duas fotos grandes e três menores, em ciclo de cinco.
 * Sem fotos, a galeria inteira (título incluído) some.
 */
@Component({
  selector: 'app-galeria-fotos',
  imports: [NgOptimizedImage, TituloPalavras],
  templateUrl: './galeria-fotos.html',
})
export class GaleriaFotos {
  readonly titulo = input.required<string>();
  readonly imagens = input.required<readonly Imagem[]>();

  /** Posição 0 e 1 do ciclo: grandes. Posições 2, 3 e 4: menores (a última ocupa a linha no celular). */
  protected classeDaFoto(indice: number): string {
    const posicao = indice % 5;
    if (posicao < 2) return 'galeria__foto galeria__foto--grande';
    return posicao === 4
      ? 'galeria__foto galeria__foto--pequena galeria__foto--ultima'
      : 'galeria__foto galeria__foto--pequena';
  }
}
