import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { Projeto } from '../../conteudo/modelos/projeto';
import { Botao } from '../../shared/ui/botao/botao';
import { CardProjeto } from '../../shared/ui/card-projeto/card-projeto';

/**
 * Página Projetos: todos os trabalhos da FAYA, na ordem do conteúdo, em um grid desencontrado
 * (cards em retrato e paisagem) sobre fundo Preto Grafite. Sem filtros.
 */
@Component({
  selector: 'app-projetos',
  imports: [RouterLink, Botao, CardProjeto],
  templateUrl: './projetos.html',
})
export class Projetos {
  // Vêm da rota (ver `resolve` em app.routes.ts) e do layout.
  readonly configuracoes = input.required<Configuracoes>();
  readonly projetos = input.required<Projeto[]>();
}
