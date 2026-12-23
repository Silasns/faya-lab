import {
  Component,
  DestroyRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { Configuracoes } from '../../../conteudo/modelos/configuracoes';
import { Menu } from '../../../conteudo/modelos/menu';
import { urlWhatsapp } from '../../../conteudo/whatsapp';
import { LinkMenu } from '../link-menu/link-menu';

/**
 * Menu do topo. Não fica fixo ao rolar.
 * - Computador: logo, links e o botão em destaque.
 * - Celular: logo e botão em destaque sempre à vista; o resto no hambúrguer.
 *   Depois que o hero sai da tela, uma barra fixa embaixo repete só o botão em destaque.
 */
@Component({
  selector: 'app-menu',
  imports: [RouterLink, LinkMenu],
  templateUrl: './menu.html',
  host: { '(document:keydown.escape)': 'fecharComFoco()' },
})
export class MenuPrincipal {
  // Vêm da rota do layout (ver `resolve` em app.routes.ts).
  readonly configuracoes = input.required<Configuracoes>();
  readonly menu = input.required<Menu>();

  private readonly router = inject(Router);
  private readonly injector = inject(Injector);

  protected readonly whatsapp = computed(() => urlWhatsapp(this.configuracoes().contato));
  /** Itens ocultos (por exemplo Sobre e Portfólio, até as páginas existirem) não aparecem. */
  private readonly visiveis = computed(() => this.menu().itens.filter((item) => item.visivel));
  protected readonly links = computed(() => this.visiveis().filter((item) => !item.destaque));
  protected readonly destaque = computed(() => this.visiveis().find((item) => item.destaque));

  protected readonly aberto = signal(false);
  protected readonly mostrarBarra = signal(false);
  private observador?: IntersectionObserver;

  constructor() {
    // A barra de baixo depende do hero, que só existe em algumas páginas: confere a cada navegação.
    this.router.events
      .pipe(
        filter((evento) => evento instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.aberto.set(false);
        afterNextRender(() => this.observarHero(), { injector: this.injector });
      });
    afterNextRender(() => this.observarHero());
    inject(DestroyRef).onDestroy(() => this.observador?.disconnect());
  }

  protected alternar(): void {
    this.aberto.update((aberto) => !aberto);
  }

  protected fechar(): void {
    this.aberto.set(false);
  }

  /** Esc fecha o menu do celular e devolve o foco ao botão que o abriu. */
  protected fecharComFoco(): void {
    if (!this.aberto()) return;
    this.aberto.set(false);
    document.querySelector<HTMLElement>('.hamburguer')?.focus();
  }

  /** A barra aparece quando o hero já saiu da tela por cima (a pessoa rolou além dele). */
  private observarHero(): void {
    this.observador?.disconnect();
    this.mostrarBarra.set(false);
    const hero = document.querySelector('.hero');
    if (!hero) return;
    this.observador = new IntersectionObserver(([entrada]) =>
      this.mostrarBarra.set(!entrada.isIntersecting && entrada.boundingClientRect.bottom < 0),
    );
    this.observador.observe(hero);
  }
}
