// Tipos centrales: el contexto de plugin y la interfaz de plugin.
// Ver el plan ("Nueva interfaz de plugins") para el porqué de cada decisión.

import type { Database } from '../db/index.js';
import type { EventBus } from './bus.js';

export type Capability = 'owner' | 'admin' | string;

export interface IncomingMessage {
  /** JID del remitente (usuario o grupo). */
  from: string;
  /** Texto del mensaje, ya extraído (texto plano, caption, etc.). */
  text: string;
  /** Mensaje crudo de Baileys, por si un plugin necesita algo que el núcleo no expone todavía. */
  raw: unknown;
}

export interface PluginContext {
  sock: unknown; // el socket de Baileys; se tipa en serio cuando se conecte baileys-ipc-rewrite
  bus: EventBus;
  db: Database;
}

export interface Plugin {
  command?: string;
  aliases?: string[];
  category: string;
  description: string;
  requires?: Capability[];
  run(ctx: PluginContext, msg: IncomingMessage): Promise<void>;
}
