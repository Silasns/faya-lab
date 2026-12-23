/** Rede social ou link legal sem endereço cadastrado não aparece no site. */
export function comEndereco<T extends { url: string }>(lista: readonly T[]): T[] {
  return lista.filter((item) => item.url.trim() !== '');
}
