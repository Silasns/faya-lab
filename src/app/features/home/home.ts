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
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { ConteudoHome } from '../../conteudo/modelos/home';
import { Menu } from '../../conteudo/modelos/menu';
import { urlWhatsapp } from '../../conteudo/whatsapp';
import { prepararGsap } from '../../shared/ui/animacao/gsap';
import { Revelar } from '../../shared/ui/animacao/revelar';
import { TituloPalavras } from '../../shared/ui/animacao/titulo-palavras';
import { Botao } from '../../shared/ui/botao/botao';

@Component({
  selector: 'app-home',
  imports: [NgOptimizedImage, RouterLink, Botao, TituloPalavras, Revelar],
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
      prepararGsap();

      // O contexto agrupa o que o GSAP cria, para desfazer ao sair da página.
      animacoes = gsap.context(() => {
        // Barra de CTAs do celular: aparece ao passar do hero e some ao voltar para ele.
        ScrollTrigger.create({
          trigger: '.hero',
          start: 'bottom top',
          onEnter: () => this.mostrarBarra.set(true),
          onLeaveBack: () => this.mostrarBarra.set(false),
        });
      });
    });

    inject(DestroyRef).onDestroy(() => animacoes?.revert());
  }
}
