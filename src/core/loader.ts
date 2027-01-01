import { readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Plugin } from './types.js';
import type { EventBus } from './bus.js';

function isPlugin(value: unknown): value is Plugin {
  return (
    !!value &&
    typeof value === 'object' &&
    typeof (value as Plugin).run === 'function' &&
    typeof (value as Plugin).category === 'string' &&
    typeof (value as Plugin).description === 'string'
  );
}

/**
 * Carga cada `*.plugin.ts` (o `.js`, ya compilado) de `dir` como un módulo ES
 * y valida que su `export default` cumpla la interfaz `Plugin`. Un plugin roto
 * no tira abajo a los demás: se reporta por el bus (`plugin:error`) y se sigue.
 */
export async function loadPlugins(dir: string, bus: EventBus): Promise<Plugin[]> {
  const files = (await readdir(dir)).filter((f) => f.endsWith('.plugin.ts') || f.endsWith('.plugin.js'));
  const plugins: Plugin[] = [];

  for (const file of files) {
    const url = pathToFileURL(join(dir, file)).href;
    try {
      const mod = await import(url);
      const candidate = mod.default;
      if (!isPlugin(candidate)) {
        throw new Error(`"${file}" no exporta un Plugin válido (revisar el "default export")`);
      }
      plugins.push(candidate);
      await bus.emit('plugin:loaded', { name: candidate.command ?? file });
    } catch (error) {
      await bus.emit('plugin:error', { name: file, error });
    }
  }

  return plugins;
}
