import { Component, computed, input, isDevMode } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { apoiadoresGerais, deveRolar } from '../../conteudo/apoiadores';
import { depoimentosVisiveis, identificacao } from '../../conteudo/depoimentos';
import { ultimosEventos } from '../../conteudo/eventos';
import { destinoNoMenu } from '../../conteudo/menu';
import { Apoiador } from '../../conteudo/modelos/apoiador';
import { Depoimento } from '../../conteudo/modelos/depoimento';
import { Evento } from '../../conteudo/modelos/evento';
import { Menu } from '../../conteudo/modelos/menu';
import { Projeto } from '../../conteudo/modelos/projeto';
import { projetosEmDestaque } from '../../conteudo/projetos';
import { ConteudoHome } from '../../conteudo/modelos/home';
import { urlWhatsapp } from '../../conteudo/whatsapp';
import { Revelar } from '../../shared/ui/animacao/revelar';
import { TituloPalavras } from '../../shared/ui/animacao/titulo-palavras';
import { Botao } from '../../shared/ui/botao/botao';
import { CardEvento } from '../../shared/ui/card-evento/card-evento';
import { CardProjeto } from '../../shared/ui/card-projeto/card-projeto';
import { FaixaApoiadores } from '../../shared/ui/faixa-apoiadores/faixa-apoiadores';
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
    FaixaApoiadores,
    CardProjeto,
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
  readonly depoimentos = input.required<Depoimento[]>();
  readonly apoiadores = input.required<Apoiador[]>();
  readonly projetos = input.required<Projeto[]>();

  /** Os 5 eventos mais recentes. Sem nenhum evento, a seção some. */
  protected readonly ultimos = computed(() => ultimosEventos(this.eventos()));
  /** Os 3 projetos marcados como destaque, escolhidos à mão. Sem nenhum, a seção some. */
  protected readonly destaques = computed(() => projetosEmDestaque(this.projetos()));

  /** Os apoiadores gerais da FAYA. Sem nenhum, a faixa some. */
  protected readonly apoiadoresDaHome = computed(() => apoiadoresGerais(this.apoiadores()));
  /** Poucos logos ficam parados; com logos suficientes a faixa corre devagar. */
  protected readonly rolarApoiadores = computed(() => deveRolar(this.apoiadoresDaHome().length));

  /** Depoimentos de exemplo só aparecem no desenvolvimento; sem nenhum, a seção some. */
  protected readonly depoimentosDaHome = computed(() =>
    depoimentosVisiveis(this.depoimentos(), isDevMode()),
  );
  protected readonly identificacao = identificacao;

  /** "Conheça a FAYA LAB" só aparece quando a página Sobre está no menu (ou seja, já existe). */
  protected readonly mostrarSobre = computed(() => destinoNoMenu(this.menu(), '/sobre'));
  protected readonly whatsapp = computed(() => urlWhatsapp(this.configuracoes().contato));

  /** Link do WhatsApp com a mensagem pronta de um serviço. */
  protected linkServico(mensagem: string): string {
    return urlWhatsapp(this.configuracoes().contato, mensagem);
  }
}
