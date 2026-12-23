import { Evento } from './modelos/evento';

/** Quantos eventos o carrossel "Últimos eventos" da home mostra. */
export const QUANTIDADE_ULTIMOS_EVENTOS = 5;

/** Do mais recente ao mais antigo (a data vem como AAAA-MM-DD, então a ordem do texto basta). */
export function ordenarMaisRecentes(eventos: readonly Evento[]): Evento[] {
  return [...eventos].sort((a, b) => b.data.localeCompare(a.data));
}

/** Os eventos mais recentes. Com menos eventos que o limite, devolve os que houver. */
export function ultimosEventos(
  eventos: readonly Evento[],
  quantidade = QUANTIDADE_ULTIMOS_EVENTOS,
): Evento[] {
  return ordenarMaisRecentes(eventos).slice(0, quantidade);
}

/** "2026-12-06" vira "06/12/2026". Usa UTC para o dia não mudar conforme o fuso de quem vê. */
export function formatarData(data: string): string {
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(
    new Date(`${data}T00:00:00Z`),
  );
}

/** "Salvador/BA" */
export function cidadeUf(evento: Pick<Evento, 'cidade' | 'estado'>): string {
  return `${evento.cidade}/${evento.estado}`;
}
