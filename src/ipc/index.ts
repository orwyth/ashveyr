/**
 * Punto de integración con baileys-ipc-rewrite (Orwyth/baileys-ipc-rewrite). El
 * paquete ya existe y ya está en TS; acá solo va el wiring específico de Ashveyr.
 *
 * Reemplazar este stub por el import real del paquete cuando se decida cómo se
 * consume (dependencia de workspace local, git, o publicado en un registry privado).
 */
export interface IpcHandle {
  send(event: string, payload: unknown): Promise<void>;
  on(event: string, handler: (payload: unknown) => void): void;
}

export async function connectIpc(): Promise<IpcHandle> {
  throw new Error('connectIpc: pendiente de conectar baileys-ipc-rewrite (ver comentario de este archivo)');
}
