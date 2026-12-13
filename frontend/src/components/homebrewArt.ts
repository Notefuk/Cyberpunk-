import { ART_CREDITS, CYBER_ART, GEAR_ART, SAME_PIECE, SHARED_ART, WEAPON_ART } from '../data/homebrew/corgo77Art';
import { isHomebrewId } from '../data/homebrew/homebrewIds';

export interface HomebrewArt {
  /** Carpeta que sirve plugins/localCyberwareIcons.ts. */
  folder: string;
  file: string;
  /** Crédito del dibujo, o aviso de que es de otra pieza. */
  note?: string;
}

/** Imagen de una pieza, un vehículo o un enemigo de Corgo's 77. Para lo oficial no devuelve nada. [Claude Code · 2026-12-12] */
export function homebrewArt(id: string | undefined): HomebrewArt | undefined {
  if (!id || !isHomebrewId(id)) return undefined;
  const shared = SHARED_ART[id];
  const credit = ART_CREDITS[shared ?? id];
  const borrowed: [string, string | undefined][] = [
    ['local-cyberware-icons', CYBER_ART[id]],
    ['local-gear-images', GEAR_ART[id]],
    ['local-weapon-images', WEAPON_ART[id]]
  ];
  const found = borrowed.find(([, file]) => file);
  const approx = (shared || found) && !SAME_PIECE.has(id) ? 'Imagen aproximada: el PDF no dibuja esta pieza' : '';
  const note = [approx, credit && !found ? `Arte: ${credit}` : ''].filter(Boolean).join('. ') || undefined;
  return found ? { folder: found[0], file: found[1]!, note } : { folder: 'local-corgo77', file: shared ?? id, note };
}
