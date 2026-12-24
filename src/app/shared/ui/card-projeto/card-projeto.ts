import { NgOptimizedImage } from '@angular/common';
import { Component, ElementRef, computed, input, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Projeto } from '../../../conteudo/modelos/projeto';

/**
 * Card de um projeto: capa (com cantos de câmera), título e categoria. Leva à página do projeto.
 * Se o projeto tem vídeo, uma prévia toca sem som enquanto o mouse passa (ou o foco está no card),
 * a menos que a pessoa tenha pedido "reduzir movimento". Usado na home e na página Projetos.
 */
@Component({
  selector: 'app-card-projeto',
  imports: [NgOptimizedImage, RouterLink],
  host: { style: 'display: block' },
  templateUrl: './card-projeto.html',
})
export class CardProjeto {
  readonly projeto = input.required<Projeto>();

  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('video');

  protected readonly paisagem = computed(
    () => this.projeto().capa.largura > this.projeto().capa.altura,
  );
  protected readonly tocando = signal(false);

  protected tocar(): void {
    const video = this.video()?.nativeElement;
    if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.tocando.set(true);
    // Se o navegador não deixar tocar, a capa continua à vista.
    void video.play().catch(() => this.tocando.set(false));
  }

  protected pausar(): void {
    this.tocando.set(false);
    this.video()?.nativeElement.pause();
  }
}
