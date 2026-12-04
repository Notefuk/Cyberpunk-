// Íconos de ciberware de Cyberpunk 2077, solo para probar en local. Son de CD Projekt: viven en D:, fuera del repo, y este
// plugin corre únicamente con el servidor de desarrollo, así que nunca entran en un build. [Claude Code · 2026-12-03]
import { createReadStream, existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

const DIR = 'D:/Documentos/CP RED TEST ANTIGRAVITY/cyberware-icons-2077';

export function localCyberwareIcons(): Plugin {
  return {
    name: 'cpr-local-cyberware-icons',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/local-cyberware-icons', (req, res) => {
        const name = /^\/([A-Za-z0-9-]+\.png)(?:\?.*)?$/.exec(req.url ?? '')?.[1];
        const file = name && join(DIR, name);
        if (!file || !existsSync(file)) {
          res.statusCode = 404;
          res.end();
          return;
        }
        res.setHeader('Content-Type', 'image/png');
        createReadStream(file).pipe(res);
      });
    }
  };
}
