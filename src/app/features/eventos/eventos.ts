import { Component, ElementRef, computed, effect, inject, input, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  FiltrosEventos,
  SEM_FILTROS,
  cidadeValida,
  filtrarEventos,
  opcoesFiltros,
  paraParametros,
  temFiltro,
} from '../../conteudo/filtros-eventos';
import { Configuracoes } from '../../conteudo/modelos/configuracoes';
import { Evento } from '../../conteudo/modelos/evento';
import { Botao } from '../../shared/ui/botao/botao';
import { CardEvento } from '../../shared/ui/card-evento/card-evento';

/** Tempo, em ms, entre a última tecla e a atualização do endereço, para não encher o histórico. */
const ESPERA_DA_BUSCA = 250;

/**
 * Eventos realizados: todos os eventos, do mais recente ao mais antigo, com busca pelo nome e
 * filtros de estado, cidade e modalidade. Busca e filtros ficam no endereço da página
 * (`?busca=...&estado=...`), para voltar ou compartilhar sem perder a seleção.
 */
@Component({
  selector: 'app-eventos',
  imports: [RouterLink, Botao, CardEvento],
  templateUrl: './eventos.html',
})
export class Eventos {
  // Vêm da rota (ver `resolve` em app.routes.ts) e do endereço (`?busca=...`).
  readonly configuracoes = input.required<Configuracoes>();
  readonly eventos = input.required<Evento[]>();
  readonly busca = input<string>();
  readonly estado = input<string>();
  readonly cidade = input<string>();
  readonly modalidade = input<string>();

  private readonly router = inject(Router);
  private readonly campoBusca = viewChild<ElementRef<HTMLInputElement>>('campoBusca');
  private espera?: ReturnType<typeof setTimeout>;
  /** Último texto de busca que o campo e o endereço combinaram entre si. */
  private ultimaBusca = '';

  /** Os filtros em vigor, já limpos: uma cidade de outro estado é descartada. */
  protected readonly filtros = computed<FiltrosEventos>(() => {
    const estado = this.estado() ?? '';
    return {
      busca: this.busca() ?? '',
      estado,
      cidade: cidadeValida(this.eventos(), estado, this.cidade() ?? ''),
      modalidade: this.modalidade() ?? '',
    };
  });
  protected readonly opcoes = computed(() => opcoesFiltros(this.eventos(), this.filtros().estado));
  protected readonly encontrados = computed(() => filtrarEventos(this.eventos(), this.filtros()));
  protected readonly comFiltro = computed(() => temFiltro(this.filtros()));
  protected readonly contagem = computed(() => {
    const { um, varios } = this.configuracoes().textos.eventos.resultados;
    const total = this.encontrados().length;
    return total === 1 ? um : varios.replace('{n}', String(total));
  });

  constructor() {
    // O campo de busca é "solto" (não é preso ao endereço) para não brigar com quem digita.
    // Mas segue o endereço quando ele muda por fora (voltar, abrir um link): só ignora o que
    // o próprio campo acabou de mandar para o endereço.
    effect(() => {
      const busca = this.busca() ?? '';
      const campo = this.campoBusca()?.nativeElement;
      if (!campo || busca === this.ultimaBusca) return;
      this.ultimaBusca = busca;
      campo.value = busca;
    });
  }

  protected buscar(texto: string): void {
    clearTimeout(this.espera);
    this.espera = setTimeout(() => {
      this.ultimaBusca = texto.trim();
      this.atualizar({ ...this.filtros(), busca: texto }, true);
    }, ESPERA_DA_BUSCA);
  }

  protected escolherEstado(estado: string): void {
    const filtros = this.filtros();
    this.atualizar({
      ...filtros,
      estado,
      cidade: cidadeValida(this.eventos(), estado, filtros.cidade),
    });
  }

  protected escolherCidade(cidade: string): void {
    this.atualizar({ ...this.filtros(), cidade });
  }

  protected escolherModalidade(modalidade: string): void {
    this.atualizar({ ...this.filtros(), modalidade });
  }

  protected limpar(): void {
    clearTimeout(this.espera);
    const campo = this.campoBusca()?.nativeElement;
    if (campo) campo.value = '';
    this.ultimaBusca = '';
    this.atualizar(SEM_FILTROS);
  }

  /** Guarda a seleção no endereço. Digitar troca o endereço atual; escolher um filtro cria um novo. */
  private atualizar(filtros: FiltrosEventos, substituir = false): void {
    void this.router.navigate([], {
      queryParams: paraParametros(filtros),
      queryParamsHandling: 'merge',
      replaceUrl: substituir,
    });
  }
}
