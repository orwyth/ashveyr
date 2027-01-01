import type { Plugin } from '../core/types.js';

export default {
  command: 'ping',
  category: 'utilidad',
  description: 'Responde pong y guarda la hora del último ping en la DB.',
  async run(ctx, msg) {
    await ctx.db.set('last-ping', { from: msg.from, at: new Date().toISOString() });
    console.log(`[ping] ${msg.from} -> pong`);
  },
} satisfies Plugin;
