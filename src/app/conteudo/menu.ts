import { Menu } from './modelos/menu';

/** Há um item visível no menu que leva a esse destino? (Ex.: a página Sobre já está no menu?) */
export function destinoNoMenu(menu: Menu, destino: string): boolean {
  return menu.itens.some((item) => item.visivel && item.destino === destino);
}
