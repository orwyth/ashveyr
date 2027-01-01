import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { EventBus } from './core/bus.js';
import { Database } from './db/index.js';
import { loadPlugins } from './core/loader.js';

const here = dirname(fileURLToPath(import.meta.url));

async function main() {
  const bus = new EventBus();
  const db = new Database(join(here, '..', 'data', 'store.json'));

  bus.on('plugin:loaded', ({ name }) => console.log(`[core] plugin cargado: ${name}`));
  bus.on('plugin:error', ({ name, error }) => console.error(`[core] error cargando ${name}:`, error));

  const plugins = await loadPlugins(join(here, 'plugins'), bus);
  console.log(`[core] ${plugins.length} plugin(s) listos.`);

  // TODO (fase 1, gate): conectar baileys-ipc-rewrite acá y pasar un ctx.sock real
  // a cada plugin. Por ahora esto valida bus + loader + db sin conexión real a WhatsApp;
  // la conexión real se prueba desde Termux, donde se puede escanear/vincular.
  void db;
}

main().catch((error) => {
  console.error('[core] fallo al arrancar:', error);
  process.exitCode = 1;
});
