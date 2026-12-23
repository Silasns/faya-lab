import {
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { ConteudoHome } from '../../conteudo/modelos/home';
import { Menu } from '../../conteudo/modelos/menu';
import { urlWhatsapp } from '../../conteudo/whatsapp';

@Component({
  selector: 'app-home',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './home.html',
})
export class Home {
  // Vêm da rota (ver `resolve` em app.routes.ts): a tela não sabe de onde o conteúdo vem.
  readonly configuracoes = input.required<Configuracoes>();
  readonly menu = input.required<Menu>();
  readonly conteudo = input.required<ConteudoHome>();

  protected readonly whatsapp = computed(() => urlWhatsapp(this.configuracoes().contato));
  protected readonly itensMenu = computed(() => this.menu().itens.filter((item) => item.visivel));
  protected readonly redes = computed(() => this.configuracoes().redes.filter((r) => r.url));
  protected readonly ano = new Date().getFullYear();
  protected readonly mostrarBarra = signal(false);

  constructor() {
    let animacoes: gsap.Context | undefined;

    // Só roda no navegador, depois que a página pré-renderizada é hidratada.
    afterNextRender(() => {
      gsap.registerPlugin(ScrollTrigger, SplitText);
      gsap.defaults({ duration: 0.8, ease: 'power3.out' });

      // O contexto agrupa tudo o que o GSAP cria, para desfazer ao sair da página.
      animacoes = gsap.context(() => {
        // Barra de CTAs do celular: aparece ao passar do hero e some ao voltar para ele.
        ScrollTrigger.create({
          trigger: '.hero',
          start: 'bottom top',
          onEnter: () => this.mostrarBarra.set(true),
          onLeaveBack: () => this.mostrarBarra.set(false),
        });

        // Animações de rolagem, desligadas se o sistema pedir menos movimento.
        gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
          for (const titulo of gsap.utils.toArray<HTMLElement>('h2')) {
            const { words } = SplitText.create(titulo, { type: 'words', mask: 'words' });
            gsap.from(words, { yPercent: 100, stagger: 0.08, scrollTrigger: titulo });
          }
          for (const bloco of gsap.utils.toArray<HTMLElement>('[data-reveal]')) {
            gsap.from(bloco, { y: 40, opacity: 0, scrollTrigger: bloco });
          }
        });
      });
    });

    inject(DestroyRef).onDestroy(() => animacoes?.revert());
  }
}
