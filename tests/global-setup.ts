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

/** Resolve a URL para um arquivo do build. Retorna null se não existir (vira 404). */
function arquivoDaUrl(url: string): string | null {
  const caminho = decodeURIComponent(new URL(url, 'http://localhost').pathname);
  const alvo = normalize(
    join(PASTA_BUILD, caminho.endsWith('/') ? `${caminho}index.html` : caminho),
  );
  if (!alvo.startsWith(PASTA_BUILD)) return null;
  if (existsSync(alvo) && statSync(alvo).isFile()) return alvo;
  return null;
}

function criarServidor(): Server {
  return createServer((req, res) => {
    const arquivo = req.url ? arquivoDaUrl(req.url) : null;
    if (!arquivo) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Não encontrado');
      return;
    }
    res.writeHead(200, { 'Content-Type': TIPOS[extname(arquivo)] ?? 'application/octet-stream' });
    res.end(readFileSync(arquivo));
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
