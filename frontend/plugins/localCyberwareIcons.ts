// Imágenes de ciberware, armas, armaduras y equipo (Cyberpunk 2077 y los libros), de CD Projekt y R. Talsorian. Viven en D:, fuera del repo.
// El servidor de desarrollo las lee de ahí, y los builds (beta y prod) copian las que la app usa (decisión de Giuliano, 2026-12-04).
// Si la carpeta no está en la PC, la app usa los dibujos propios. [Claude Code · 2026-12-04]
import { createReadStream, existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

const BASE = 'D:/Documentos/CP RED TEST ANTIGRAVITY';
const ROUTES = { '/local-cyberware-icons': 'cyberware-icons-2077', '/local-weapon-images': 'weapon-images', '/local-gear-images': 'gear-images', '/local-night-city': 'night-city-ui-foundry/local' };
/** Dibujos de Corgo's 77 Collection V3, uno por ítem: se copian todos. Si falta la carpeta, el resto sigue igual. [Claude Code · 2026-12-12] */
const HOMEBREW = { route: '/local-corgo77', dir: 'corgo77-images' };

export function localCyberwareIcons(): Plugin {
  let copy = false;
  return {
    name: 'cpr-local-cyberware-icons',
    config(_config, { command }) {
      copy = command === 'build';
      const on = Object.values(ROUTES).every((dir) => existsSync(join(BASE, dir)));
      if (copy && !on) console.warn(`Sin las imágenes de ${BASE}: este build sale con los dibujos propios.`);
      copy &&= on;
      if (copy && !existsSync(join(BASE, HOMEBREW.dir))) console.warn(`Sin ${HOMEBREW.dir}: lo homebrew sale sin sus imágenes.`);
      return { define: { 'import.meta.env.VITE_LOCAL_ART': JSON.stringify(on) } };
    },
    generateBundle(_options, bundle) {
      if (!copy) return;
      if (existsSync(join(BASE, HOMEBREW.dir))) {
        for (const file of readdirSync(join(BASE, HOMEBREW.dir)).filter((f) => f.endsWith('.webp'))) {
          this.emitFile({ type: 'asset', fileName: `${HOMEBREW.route.slice(1)}/${file}`, source: readFileSync(join(BASE, HOMEBREW.dir, file)) });
        }
      }
      const code = Object.values(bundle).map((f) => (f.type === 'chunk' ? f.code : '')).join(' ');
      for (const [route, dir] of Object.entries(ROUTES)) {
        for (const file of readdirSync(join(BASE, dir)).filter((f) => f.endsWith('.png'))) {
          const name = file.slice(0, -4);
          if (['"', "'", '`'].some((q) => code.includes(q + name + q))) this.emitFile({ type: 'asset', fileName: `${route.slice(1)}/${file}`, source: readFileSync(join(BASE, dir, file)) });
        }
      }
    },
    configureServer(server) {
      for (const [route, dir] of [...Object.entries(ROUTES), [HOMEBREW.route, HOMEBREW.dir]]) {
        server.middlewares.use(route, (req, res) => {
          const name = /^\/([A-Za-z0-9-]+\.(?:png|webp))(?:\?.*)?$/.exec(req.url ?? '')?.[1];
          const file = name && join(BASE, dir, name);
          if (!file || !existsSync(file)) {
            res.statusCode = 404;
            res.end();
            return;
          }
          res.setHeader('Content-Type', name.endsWith('.webp') ? 'image/webp' : 'image/png');
          createReadStream(file).pipe(res);
        });
      }
    }
  };
}
