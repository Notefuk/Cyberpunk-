import { useState } from 'react';
import { LOCAL_ART, localArtUrl } from './localArt';
import { homebrewArt } from './homebrewArt';

/** Imagen grande de algo homebrew, con su crédito. No muestra nada si es oficial o si falta el archivo. [Claude Code · 2026-12-12] */
export function HomebrewPicture({ id, name, className = 'max-h-56' }: { id: string | undefined; name: string; className?: string }) {
  const art = LOCAL_ART ? homebrewArt(id) : undefined;
  const [failed, setFailed] = useState('');
  if (!art || failed === art.file) return null;
  return (
    <figure className="space-y-1" data-testid="homebrew-picture">
      <img
        src={localArtUrl(art.folder, art.file)}
        alt={name}
        loading="lazy"
        className={`max-w-full object-contain rounded-xs mx-auto ${className}`}
        onError={() => setFailed(art.file)}
      />
      {art.note && <figcaption className="text-[10px] text-[#94a3b8] text-center">{art.note}</figcaption>}
    </figure>
  );
}
