import { Component, computed, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { ConteudoHome } from '../../conteudo/modelos/home';
import { urlWhatsapp } from '../../conteudo/whatsapp';
import { Revelar } from '../../shared/ui/animacao/revelar';
import { TituloPalavras } from '../../shared/ui/animacao/titulo-palavras';
import { Botao } from '../../shared/ui/botao/botao';

@Component({
  selector: 'app-home',
  imports: [NgOptimizedImage, Botao, TituloPalavras, Revelar],
  templateUrl: './home.html',
})
export class Home {
  // Vêm da rota (ver `resolve` em app.routes.ts): a tela não sabe de onde o conteúdo vem.
  // `configuracoes` chega do layout, que também carrega o menu.
  readonly configuracoes = input.required<Configuracoes>();
  readonly conteudo = input.required<ConteudoHome>();

  protected readonly whatsapp = computed(() => urlWhatsapp(this.configuracoes().contato));
  protected readonly redes = computed(() => this.configuracoes().redes.filter((r) => r.url));
  protected readonly ano = new Date().getFullYear();
}
