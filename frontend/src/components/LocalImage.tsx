import { useState, type ReactNode } from 'react';
import { LOCAL_ART, localArtUrl } from './localArt';

/** Las que no se pudieron leer: no se vuelven a pedir. */
const missing = new Set<string>();

interface Props {
  /** Carpeta que sirve plugins/localCyberwareIcons.ts, por ejemplo `local-gear-images`. */
  folder: string;
  file: string | undefined;
  /** Texto al pasar el mouse cuando la imagen es de otra cosa parecida. */
  note?: string;
  className?: string;
  fallback?: ReactNode;
}

/** Imagen que no está en el repo (ver localArt.ts). Si falta, muestra `fallback`. [Claude Code · 2026-12-04] */
export function LocalImage({ folder, file, note, className = '', fallback = null }: Props) {
  const src = LOCAL_ART && file ? localArtUrl(folder, file) : '';
  const [, setFailed] = useState('');
  if (!src || missing.has(src)) return <>{fallback}</>;
  return (
    <span
      title={note}
      className={`shrink-0 inline-flex items-center justify-center rounded-sm border overflow-hidden ${className}`}
      style={{ background: '#465468', borderColor: '#64748b' }}
    >
      <img
        src={src}
        alt=""
        loading="lazy"
        className={`w-full h-full object-contain ${file?.includes('RED-') ? '' : 'p-0.5 brightness-125'}`}
        onError={() => { missing.add(src); setFailed(src); }}
      />
    </span>
  );
}
