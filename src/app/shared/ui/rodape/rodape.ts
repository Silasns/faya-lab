import { Component, computed, input } from '@angular/core';
import { Configuracoes } from '../../../conteudo/modelos/configuracoes';
import { Menu } from '../../../conteudo/modelos/menu';
import { comEndereco } from '../../../conteudo/links';
import { urlWhatsapp } from '../../../conteudo/whatsapp';
import { LinkMenu } from '../link-menu/link-menu';

/**
 * Rodapé de todas as páginas: fundo preto, logo claro, os mesmos links do menu, redes sociais,
 * links legais e direitos reservados com o ano atual.
 * Rede ou link legal sem endereço cadastrado não aparece.
 */
@Component({
  selector: 'app-rodape',
  imports: [LinkMenu],
  templateUrl: './rodape.html',
})
export class Rodape {
  // Vêm da rota do layout (ver `resolve` em app.routes.ts).
  readonly configuracoes = input.required<Configuracoes>();
  readonly menu = input.required<Menu>();

  protected readonly whatsapp = computed(() => urlWhatsapp(this.configuracoes().contato));
  private readonly visiveis = computed(() => this.menu().itens.filter((item) => item.visivel));
  protected readonly links = computed(() => this.visiveis().filter((item) => !item.destaque));
  protected readonly destaque = computed(() => this.visiveis().find((item) => item.destaque));
  protected readonly redes = computed(() => comEndereco(this.configuracoes().redes));
  protected readonly linksLegais = computed(() => comEndereco(this.configuracoes().linksLegais));
  protected readonly ano = new Date().getFullYear();
}
