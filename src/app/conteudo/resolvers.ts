import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Apoiador } from './modelos/apoiador';
import { Configuracoes } from './modelos/configuracoes';
import { Depoimento } from './modelos/depoimento';
import { Evento } from './modelos/evento';
import { ConteudoHome } from './modelos/home';
import { Menu } from './modelos/menu';
import { ApoiadoresRepository } from './repositorios/apoiadores.repository';
import { ConfiguracoesRepository } from './repositorios/configuracoes.repository';
import { DepoimentosRepository } from './repositorios/depoimentos.repository';
import { EventosRepository } from './repositorios/eventos.repository';
import { HomeRepository } from './repositorios/home.repository';
import { MenuRepository } from './repositorios/menu.repository';

// A rota carrega o conteúdo antes de mostrar a tela. Assim o HTML pré-renderizado já sai completo.
// As telas recebem os dados como `input()` com o mesmo nome da chave em `resolve`.
export const resolverConfiguracoes: ResolveFn<Configuracoes> = () =>
  inject(ConfiguracoesRepository).obter();
export const resolverMenu: ResolveFn<Menu> = () => inject(MenuRepository).obter();
export const resolverHome: ResolveFn<ConteudoHome> = () => inject(HomeRepository).obter();
export const resolverApoiadores: ResolveFn<Apoiador[]> = () =>
  inject(ApoiadoresRepository).listar();
export const resolverDepoimentos: ResolveFn<Depoimento[]> = () =>
  inject(DepoimentosRepository).listar();
export const resolverEventos: ResolveFn<Evento[]> = () => inject(EventosRepository).listar();

/** Carrega o evento do endereço (/eventos/<slug>). Endereço sem evento vai para a página de erro. */
export const resolverEvento: ResolveFn<Evento | RedirectCommand> = async (rota) => {
  const eventos = inject(EventosRepository);
  const router = inject(Router);
  const evento = await eventos.buscarPorSlug(rota.paramMap.get('slug') ?? '');
  return evento ?? new RedirectCommand(router.parseUrl('/404'));
};

/** Título da aba: "FAYA LAB · Nome do evento". */
export const tituloDoEvento: ResolveFn<string> = async (rota) => {
  const eventos = inject(EventosRepository);
  const evento = await eventos.buscarPorSlug(rota.paramMap.get('slug') ?? '');
  return `FAYA LAB · ${evento?.nome ?? 'Evento não encontrado'}`;
};
