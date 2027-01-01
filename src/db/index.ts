import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';

/**
 * DB v1: deliberadamente simple. Sin sharding, sin funciones guardadas, sin motor
 * intercambiable todavía — eso llega recién en la fase 3 del plan ("Nueva base de
 * datos"), como un motor propio sobre node:sqlite. Hoy es solo un mapa en memoria
 * que se vuelca a un único archivo JSON, para no bloquear las fases 1 y 2.
 */
export class Database {
  #path: string;
  #data: Record<string, unknown> = {};
  #loaded = false;

  constructor(path: string) {
    this.#path = path;
  }

  async #ensureLoaded(): Promise<void> {
    if (this.#loaded) return;
    try {
      const raw = await readFile(this.#path, 'utf8');
      this.#data = JSON.parse(raw);
    } catch {
      this.#data = {};
    }
    this.#loaded = true;
  }

  async get<T = unknown>(key: string): Promise<T | undefined> {
    await this.#ensureLoaded();
    return this.#data[key] as T | undefined;
  }

  async set(key: string, value: unknown): Promise<void> {
    await this.#ensureLoaded();
    this.#data[key] = value;
    await this.#flush();
  }

  async has(key: string): Promise<boolean> {
    await this.#ensureLoaded();
    return key in this.#data;
  }

  async delete(key: string): Promise<void> {
    await this.#ensureLoaded();
    delete this.#data[key];
    await this.#flush();
  }

  async #flush(): Promise<void> {
    await mkdir(dirname(this.#path), { recursive: true });
    await writeFile(this.#path, JSON.stringify(this.#data, null, 2), 'utf8');
  }
}
