// Página /comparar: la versión clásica y la Night City lado a lado. Solo con el servidor de desarrollo. [Claude Code · 2026-12-04]
// Cada panel abre la app con ?estilo=… y un guardado en memoria: lee las fichas, pero no escribe nada ni entra a la nube.
import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';

const memoryStorage = (style: string) => `(() => {
  const get = Storage.prototype.getItem, mem = new Map();
  Storage.prototype.getItem = function (k) {
    if (mem.has(k)) return mem.get(k);
    if (k === 'cpr_ui_layout_v1') return JSON.stringify({ state: { editPanels: false, sheetStyle: '${style}' }, version: 0 });
    if (k === 'cpr_cloud_mode_v1') return null;
    return get.call(this, k);
  };
  Storage.prototype.setItem = (k, v) => { mem.set(k, String(v)); };
  Storage.prototype.removeItem = (k) => { mem.set(k, null); };
  Storage.prototype.clear = () => {};
})()`;

export function comparar(): Plugin {
  return {
    name: 'cpr-comparar',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/comparar', (_req, res) => {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.end(readFileSync(new URL('./comparar.html', import.meta.url)));
      });
    },
    transformIndexHtml(_html, ctx) {
      const style = /[?&]estilo=(classic|nightcity)\b/.exec(ctx.originalUrl ?? '')?.[1];
      return style ? [{ tag: 'script', children: memoryStorage(style), injectTo: 'head-prepend' }] : [];
    }
  };
}
