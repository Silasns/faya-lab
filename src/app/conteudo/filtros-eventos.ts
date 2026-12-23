import { ordenarMaisRecentes } from './eventos';
import { Evento } from './modelos/evento';

/** Busca e filtros da lista de eventos. Campo vazio significa "sem filtro". */
export interface FiltrosEventos {
  busca: string;
  estado: string;
  cidade: string;
  modalidade: string;
}

export const SEM_FILTROS: FiltrosEventos = { busca: '', estado: '', cidade: '', modalidade: '' };

export interface OpcoesFiltros {
  estados: string[];
  cidades: string[];
  modalidades: string[];
}

/** Minúsculas e sem acento: "Judô", "judo" e "JUDÔ" viram "judo". */
export function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

function unicos(valores: string[]): string[] {
  return [...new Set(valores)].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

/** As opções vêm dos eventos cadastrados. Com um estado escolhido, as cidades são só as dele. */
export function opcoesFiltros(eventos: readonly Evento[], estado = ''): OpcoesFiltros {
  const daqui = estado ? eventos.filter((e) => e.estado === estado) : eventos;
  return {
    estados: unicos(eventos.map((e) => e.estado)),
    cidades: unicos(daqui.map((e) => e.cidade)),
    modalidades: unicos(eventos.map((e) => e.modalidade)),
  };
}

/** Uma cidade que não pertence ao estado escolhido é descartada (devolve vazio). */
export function cidadeValida(eventos: readonly Evento[], estado: string, cidade: string): string {
  return opcoesFiltros(eventos, estado).cidades.includes(cidade) ? cidade : '';
}

/** Aplica a busca (pelo nome) e os filtros, que se combinam. Do mais recente ao mais antigo. */
export function filtrarEventos(eventos: readonly Evento[], filtros: FiltrosEventos): Evento[] {
  const busca = normalizar(filtros.busca);
  return ordenarMaisRecentes(eventos).filter(
    (e) =>
      (!busca || normalizar(e.nome).includes(busca)) &&
      (!filtros.estado || e.estado === filtros.estado) &&
      (!filtros.cidade || e.cidade === filtros.cidade) &&
      (!filtros.modalidade || e.modalidade === filtros.modalidade),
  );
}

export function temFiltro(filtros: FiltrosEventos): boolean {
  return Object.values(filtros).some((valor) => valor.trim() !== '');
}

/** Os parâmetros do endereço: só os campos preenchidos (o resto sai do endereço). */
export function paraParametros(filtros: FiltrosEventos): Record<string, string | null> {
  return {
    busca: filtros.busca.trim() || null,
    estado: filtros.estado || null,
    cidade: filtros.cidade || null,
    modalidade: filtros.modalidade || null,
  };
}
