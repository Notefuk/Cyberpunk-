// [Claude Code · 2026-12-11] v5.51.0 (plan 36): compara lo que pide un ciberware con lo que el personaje tiene puesto.
import { CYBERWARE_REQUIREMENTS, NEEDS } from '../data/cyberwareRequirements';
import { cyberwareStatBonus } from './cyberwareEffects';

export interface NeedNotice {
  ok: boolean;
  text: string;
}

export interface NeedsCharacter {
  installedCyberwareIds: readonly string[];
  stats: { BODY?: number };
  /** Con un Full Body Conversion activo, sus piezas no están en la lista de ciberware: no se dice si falta algo. */
  isFbc?: boolean;
}

/** Avisos para la Tienda. Lista vacía: no pide nada. No cuenta slots libres. */
export function cyberwareNotices(id: string, char: NeedsCharacter): NeedNotice[] {
  const req = CYBERWARE_REQUIREMENTS[id];
  if (!req) return [];
  if (req.fbcOnly) return [{ ok: !!char.isFbc, text: 'Solo para un Full Body Conversion' }];
  const out: NeedNotice[] = req.needs.map(({ need, count }) => {
    const { label, from } = NEEDS[need];
    const asks = `Pide ${count > 1 ? `${count} ` : ''}${label}`;
    if (char.isFbc) return { ok: true, text: `${asks} (revisá tu FBC)` };
    const have = char.installedCyberwareIds.reduce((n, x) => n + (from[x] ?? 0), 0);
    return { ok: have >= count, text: have === 0 ? `${asks}: te falta` : `${asks}: tenés ${have}` };
  });
  if (req.body) {
    const body = cyberwareStatBonus(char.installedCyberwareIds, 'BODY', char.stats.BODY ?? 0);
    out.push(char.isFbc
      ? { ok: true, text: `Pide BODY ${req.body} (revisá tu FBC)` }
      : { ok: body >= req.body, text: `Pide BODY ${req.body}: tenés ${body}` });
  }
  if (req.note) out.push({ ok: true, text: req.note });
  return out;
}
