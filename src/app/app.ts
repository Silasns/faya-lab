import { Component, afterNextRender, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import site from './content.json';

@Component({
  selector: 'app-root',
  imports: [NgOptimizedImage],
  templateUrl: './app.html',
})
export class App {
  protected readonly site = site;
  protected readonly whatsapp = `https://wa.me/${site.contato.whatsapp}?text=${encodeURIComponent(site.contato.mensagem)}`;
  protected readonly mostrarBarra = signal(false);

  constructor() {
    // Só roda no navegador, depois que a página pré-renderizada é hidratada.
    afterNextRender(() => {
      gsap.registerPlugin(ScrollTrigger, SplitText);
      gsap.defaults({ duration: 0.8, ease: 'power3.out' });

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
  }
}
