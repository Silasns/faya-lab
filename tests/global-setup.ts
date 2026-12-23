import { execSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import type { TestProject } from 'vitest/node';

declare module 'vitest' {
  export interface ProvidedContext {
    baseUrl: string;
  }
}

const PASTA_BUILD = resolve('dist/faya-lab/browser');

const TIPOS: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
};

function ehArquivo(alvo: string): boolean {
  return alvo.startsWith(PASTA_BUILD) && existsSync(alvo) && statSync(alvo).isFile();
}

/**
 * Resolve a URL para um arquivo do build, como uma hospedagem estática faz:
 * `/eventos` e `/eventos/` abrem `eventos/index.html`. Retorna null se não existir (vira 404).
 */
function arquivoDaUrl(url: string): string | null {
  const caminho = decodeURIComponent(new URL(url, 'http://localhost').pathname);
  const candidatos = caminho.endsWith('/')
    ? [`${caminho}index.html`]
    : [caminho, `${caminho}/index.html`];
  for (const candidato of candidatos) {
    const alvo = normalize(join(PASTA_BUILD, candidato));
    if (ehArquivo(alvo)) return alvo;
  }
  return null;
}

function criarServidor(): Server {
  return createServer((req, res) => {
    const arquivo = req.url ? arquivoDaUrl(req.url) : null;
    if (arquivo) {
      res.writeHead(200, { 'Content-Type': TIPOS[extname(arquivo)] ?? 'application/octet-stream' });
      res.end(readFileSync(arquivo));
      return;
    }
    // Endereço inexistente: status 404 com a página de erro do site, se o build a gerou.
    const pagina404 = join(PASTA_BUILD, '404', 'index.html');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(ehArquivo(pagina404) ? readFileSync(pagina404) : 'Não encontrado');
  });
}

// Roda uma vez antes de todos os testes: faz o build e sobe o servidor.
// A função retornada roda no fim e desliga o servidor.
export default async function setup(project: TestProject) {
  execSync('npm run build', { stdio: 'inherit' });

  const servidor = criarServidor();
  await new Promise<void>((ok) => servidor.listen(0, '127.0.0.1', ok));
  const endereco = servidor.address();
  if (!endereco || typeof endereco === 'string') throw new Error('Servidor sem porta');
  project.provide('baseUrl', `http://127.0.0.1:${endereco.port}`);

  return async () => {
    servidor.closeAllConnections();
    await new Promise<void>((ok, erro) => servidor.close((e) => (e ? erro(e) : ok())));
  };
}
