import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Configuracoes } from './modelos/configuracoes';
import { Evento } from './modelos/evento';
import { ConteudoHome } from './modelos/home';
import { Menu } from './modelos/menu';
import { ConfiguracoesRepository } from './repositorios/configuracoes.repository';
import { EventosRepository } from './repositorios/eventos.repository';
import { HomeRepository } from './repositorios/home.repository';
import { MenuRepository } from './repositorios/menu.repository';

// A rota carrega o conteúdo antes de mostrar a tela. Assim o HTML pré-renderizado já sai completo.
// As telas recebem os dados como `input()` com o mesmo nome da chave em `resolve`.
export const resolverConfiguracoes: ResolveFn<Configuracoes> = () =>
  inject(ConfiguracoesRepository).obter();
export const resolverMenu: ResolveFn<Menu> = () => inject(MenuRepository).obter();
export const resolverHome: ResolveFn<ConteudoHome> = () => inject(HomeRepository).obter();
export const resolverEventos: ResolveFn<Evento[]> = () => inject(EventosRepository).listar();
