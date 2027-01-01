type Listener<T> = (payload: T) => void | Promise<void>;

/**
 * Bus de eventos mínimo y tipado. Los eventos de la app se declaran en `AppEvents`
 * para que `on`/`emit` avisen en el editor si el nombre o el payload no coinciden
 * (a diferencia del `global.bus` de Aethero, que acepta cualquier string).
 */
export interface AppEvents {
  message: { from: string; text: string };
  'plugin:loaded': { name: string };
  'plugin:error': { name: string; error: unknown };
}

export class EventBus {
  #listeners = new Map<keyof AppEvents, Set<Listener<any>>>();

  on<K extends keyof AppEvents>(event: K, listener: Listener<AppEvents[K]>): () => void {
    const set = this.#listeners.get(event) ?? new Set<Listener<any>>();
    set.add(listener);
    this.#listeners.set(event, set);
    return () => set.delete(listener);
  }

  async emit<K extends keyof AppEvents>(event: K, payload: AppEvents[K]): Promise<void> {
    const set = this.#listeners.get(event);
    if (!set) return;
    for (const listener of set) await listener(payload);
  }
}
