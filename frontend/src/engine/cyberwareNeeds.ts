// [Claude Code · 2026-12-11] v5.51.0 (plan 36): compara lo que pide un ciberware con lo que el personaje tiene puesto.
import { CYBERWARE_REQUIREMENTS, NEEDS } from '../data/cyberwareRequirements';
import { HOMEBREW_CYBERWARE } from '../data/homebrew/corgo77Index';
import { cyberwareStatBonus } from './cyberwareEffects';

const HOMEBREW_BY_ID = new Map(HOMEBREW_CYBERWARE.map((c) => [c.id, c] as const));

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
  // v5.53.0 (plan 37): lo homebrew trae lo que pide en su índice, y sus piezas base también cuentan. [Claude Code · 2026-12-12]
  const req = CYBERWARE_REQUIREMENTS[id] ?? { needs: HOMEBREW_BY_ID.get(id)?.needs ?? [] };
  if (req.fbcOnly) return [{ ok: !!char.isFbc, text: 'Solo para un Full Body Conversion' }];
  const out: NeedNotice[] = req.needs.map((n) => {
    const { count } = n;
    const label = 'need' in n ? NEEDS[n.need].label : n.label;
    const worth = (x: string): number => ('need' in n
      ? NEEDS[n.need].from[x] ?? HOMEBREW_BY_ID.get(x)?.provides?.[n.need] ?? 0
      : n.ids.includes(x) ? 1 : 0);
    const asks = `Pide ${count > 1 ? `${count} ` : ''}${label}`;
    if (char.isFbc) return { ok: true, text: `${asks} (revisá tu FBC)` };
    const have = char.installedCyberwareIds.reduce((sum, x) => sum + worth(x), 0);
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
