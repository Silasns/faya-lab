import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { Apoiador } from './modelos/apoiador';
import { Configuracoes } from './modelos/configuracoes';
import { Depoimento } from './modelos/depoimento';
import { Evento } from './modelos/evento';
import { ConteudoHome } from './modelos/home';
import { Menu } from './modelos/menu';
import { Projeto } from './modelos/projeto';
import { ApoiadoresRepository } from './repositorios/apoiadores.repository';
import { ConfiguracoesRepository } from './repositorios/configuracoes.repository';
import { DepoimentosRepository } from './repositorios/depoimentos.repository';
import { EventosRepository } from './repositorios/eventos.repository';
import { HomeRepository } from './repositorios/home.repository';
import { MenuRepository } from './repositorios/menu.repository';
import { ProjetosRepository } from './repositorios/projetos.repository';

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

export const resolverProjetos: ResolveFn<Projeto[]> = () => inject(ProjetosRepository).listar();

/** Carrega o projeto do endereço (/projetos/<slug>). Endereço sem projeto vai para a página de erro. */
export const resolverProjeto: ResolveFn<Projeto | RedirectCommand> = async (rota) => {
  const projetos = inject(ProjetosRepository);
  const router = inject(Router);
  const projeto = await projetos.buscarPorSlug(rota.paramMap.get('slug') ?? '');
  return projeto ?? new RedirectCommand(router.parseUrl('/404'));
};

/** Título da aba: "FAYA LAB · Título do projeto". */
export const tituloDoProjeto: ResolveFn<string> = async (rota) => {
  const projetos = inject(ProjetosRepository);
  const projeto = await projetos.buscarPorSlug(rota.paramMap.get('slug') ?? '');
  return `FAYA LAB · ${projeto?.titulo ?? 'Projeto não encontrado'}`;
};
