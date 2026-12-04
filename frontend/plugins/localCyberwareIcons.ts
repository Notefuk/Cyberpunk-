// Imágenes de ciberware, armas, armaduras y equipo (Cyberpunk 2077 y los libros), solo para probar en local. Son de CD Projekt y R. Talsorian: viven en D:, fuera del repo, y este
// plugin corre únicamente con el servidor de desarrollo, así que nunca entran en un build. [Claude Code · 2026-12-03]
import { createReadStream, existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

const BASE = 'D:/Documentos/CP RED TEST ANTIGRAVITY';
const ROUTES = { '/local-cyberware-icons': 'cyberware-icons-2077', '/local-weapon-images': 'weapon-images', '/local-gear-images': 'gear-images', '/local-night-city': 'night-city-ui-foundry/local' };

export function localCyberwareIcons(): Plugin {
  return {
    name: 'cpr-local-cyberware-icons',
    apply: 'serve',
    configureServer(server) {
      for (const [route, dir] of Object.entries(ROUTES)) {
        server.middlewares.use(route, (req, res) => {
          const name = /^\/([A-Za-z0-9-]+\.png)(?:\?.*)?$/.exec(req.url ?? '')?.[1];
          const file = name && join(BASE, dir, name);
          if (!file || !existsSync(file)) {
            res.statusCode = 404;
            res.end();
            return;
          }
          res.setHeader('Content-Type', 'image/png');
          createReadStream(file).pipe(res);
        });
      }
    }
  };
}
