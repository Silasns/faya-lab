import { Component, ElementRef, computed, input, output, signal, viewChild } from '@angular/core';
import { TextosAmpliador } from '../../../conteudo/modelos/configuracoes';
import { Imagem } from '../../../conteudo/modelos/projeto';

/** Quanto o dedo precisa andar (em pixels) para valer como "passar a foto". */
const DISTANCIA_DO_ARRASTE = 50;

/**
 * Foto em tela cheia. Usa a janela nativa `<dialog>`, que já cuida do Esc, de prender o foco
 * dentro dela e de bloquear o resto da página. Em cima disso:
 * - setas na tela e no teclado (← →) e arrastar com o dedo para avançar e voltar;
 * - fecha com Esc, no X ou clicando fora da foto;
 * - a versão grande da foto só é carregada quando a janela abre (e a de cada foto, quando ela aparece).
 *
 *   <app-ampliador #ampliador [imagens]="fotos" [textos]="textos" (fechou)="..." />
 *   <button (click)="ampliador.abrir(2)">...</button>
 */
@Component({
  selector: 'app-ampliador',
  templateUrl: './ampliador.html',
})
export class Ampliador {
  readonly imagens = input.required<readonly Imagem[]>();
  readonly textos = input.required<TextosAmpliador>();
  /** Avisa que a janela fechou, com a posição da última foto vista. */
  readonly fechou = output<number>();

  private readonly dialogo = viewChild.required<ElementRef<HTMLDialogElement>>('dialogo');

  protected readonly aberto = signal(false);
  protected readonly indice = signal(0);
  protected readonly atual = computed(() => this.imagens()[this.indice()]);
  protected readonly contador = computed(() =>
    this.textos()
      .contador.replace('{atual}', String(this.indice() + 1))
      .replace('{total}', String(this.imagens().length)),
  );
  protected readonly variasFotos = computed(() => this.imagens().length > 1);

  private xInicial = 0;
  private arrastou = false;

  abrir(indice: number): void {
    this.indice.set(indice);
    this.aberto.set(true);
    this.dialogo().nativeElement.showModal();
  }

  protected fechar(): void {
    this.dialogo().nativeElement.close();
  }

  /** Disparado quando a janela fecha, por qualquer caminho (Esc, X ou clique fora). */
  protected aoFechar(): void {
    this.aberto.set(false);
    this.fechou.emit(this.indice());
  }

  protected proxima(): void {
    this.mover(1);
  }

  protected anterior(): void {
    this.mover(-1);
  }

  private mover(passo: 1 | -1): void {
    const total = this.imagens().length;
    if (total < 2) return;
    this.indice.update((i) => (i + passo + total) % total);
  }

  protected aoTeclar(evento: KeyboardEvent): void {
    if (evento.key === 'ArrowRight') this.proxima();
    else if (evento.key === 'ArrowLeft') this.anterior();
  }

  protected aoPressionar(evento: PointerEvent): void {
    this.xInicial = evento.clientX;
    this.arrastou = false;
  }

  protected aoSoltar(evento: PointerEvent): void {
    const distancia = evento.clientX - this.xInicial;
    if (Math.abs(distancia) < DISTANCIA_DO_ARRASTE) return;
    this.arrastou = true;
    if (distancia < 0) this.proxima();
    else this.anterior();
  }

  /** Clicar no fundo (fora da foto e dos botões) fecha; o fim de um arraste não conta como clique. */
  protected aoClicar(evento: MouseEvent): void {
    if (this.arrastou) {
      this.arrastou = false;
      return;
    }
    const alvo = evento.target as HTMLElement;
    if (alvo === this.dialogo().nativeElement || alvo.classList.contains('ampliador__palco')) {
      this.fechar();
    }
  }
}
