/**
 * Arte de Cyberpunk 2077 y de los libros. No está en el repo: lo sirve plugins/localCyberwareIcons.ts en desarrollo y lo copia
 * a los builds, con OK de Giuliano. Sin esa carpeta, la app usa los dibujos propios. [Claude Code · 2026-12-04]
 */
export const LOCAL_ART = !!import.meta.env.VITE_LOCAL_ART;

/** Dirección completa, así sirve igual en una etiqueta img, en el CSS y en una web publicada en una subcarpeta. */
export const localArtUrl = (folder: string, file: string) => 
  new URL(`${folder}/${file}.${folder === 'local-corgo77' ? 'webp' : 'png'}`, document.baseURI).href;
