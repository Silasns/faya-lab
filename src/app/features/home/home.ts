import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { ultimosEventos } from '../../conteudo/eventos';
import { Evento } from '../../conteudo/modelos/evento';
import { Menu } from '../../conteudo/modelos/menu';
import { ConteudoHome } from '../../conteudo/modelos/home';
import { urlWhatsapp } from '../../conteudo/whatsapp';
import { Revelar } from '../../shared/ui/animacao/revelar';
import { TituloPalavras } from '../../shared/ui/animacao/titulo-palavras';
import { Botao } from '../../shared/ui/botao/botao';
import { CardEvento } from '../../shared/ui/card-evento/card-evento';
import { Carrossel } from '../../shared/ui/carrossel/carrossel';
import { Grafismo } from '../../shared/ui/grafismo/grafismo';

@Component({
  selector: 'app-home',
  imports: [
    NgOptimizedImage,
    RouterLink,
    Botao,
    TituloPalavras,
    Revelar,
    Carrossel,
    CardEvento,
    Grafismo,
  ],
  templateUrl: './home.html',
})
export class Home {
  // Vêm da rota (ver `resolve` em app.routes.ts): a tela não sabe de onde o conteúdo vem.
  // `configuracoes` chega do layout, que também carrega o menu.
  readonly configuracoes = input.required<Configuracoes>();
  readonly menu = input.required<Menu>();
  readonly conteudo = input.required<ConteudoHome>();
  readonly eventos = input.required<Evento[]>();

  /** Os 5 eventos mais recentes. Sem nenhum evento, a seção some. */
  protected readonly ultimos = computed(() => ultimosEventos(this.eventos()));
  protected readonly whatsapp = computed(() => urlWhatsapp(this.configuracoes().contato));

  /** Link do WhatsApp com a mensagem pronta de um serviço. */
  protected linkServico(mensagem: string): string {
    return urlWhatsapp(this.configuracoes().contato, mensagem);
  }
}
