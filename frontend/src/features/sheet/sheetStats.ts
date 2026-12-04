import { acpaBody, acpaStatMod } from '../../engine/acpa';
import { armorStatPenalty, getEffectiveBody, getEffectiveEmp } from '../../engine/characterEngine';
import type { CharacterSheet, StatKey } from '../../types/cyberpunk';

// Los STATS como los muestra la ficha. Salió de StreetLabView para que las dos versiones de la ficha den el mismo número. [Claude Code · 2026-12-04]

/** Lo que restan la armadura, la ACPA, las heridas sin tratar y la Humanidad perdida. */
export function sheetStatPenalty(char: CharacterSheet, stat: StatKey): number {
  let pen = 0;
  if (stat === 'REF' || stat === 'DEX' || stat === 'MOVE') {
    pen += armorStatPenalty(char, stat);
    // v5.27.0 [Claude Code · 2026-11-12]: el penalizador de la ACPA se suma al de la armadura (IR5 p.133).
    pen += Math.max(0, -acpaStatMod(char, stat));
  }
  char.activeInjuries?.forEach((inj) => {
    if (!inj.isTreated && inj.modifiers?.statPenalties?.[stat]) {
      pen += inj.modifiers.statPenalties[stat]!;
    }
  });
  // Core p. 80: la EMP efectiva baja con cada decena de Humanidad perdida.
  if (stat === 'EMP') {
    pen += Math.max(0, (char.stats?.EMP ?? 0) - getEffectiveEmp(char));
  }
  return pen;
}

export function sheetStatValue(char: CharacterSheet, stat: StatKey): number {
  // Con Full Body Conversion el chasis reemplaza BODY y fija un mínimo a REF/DEX/MOVE sin pisar los stats base.
  const isFbcActive = Boolean(char.fbcState?.isFullBodyConversion);
  const physical = stat === 'REF' || stat === 'DEX' || stat === 'MOVE';
  // v5.27.0 [Claude Code · 2026-11-12]: en ACPA, BODY del frame y bonos de REF/DEX/MOVE (IR5 p.134).
  const acpaBonus = physical ? Math.max(0, acpaStatMod(char, stat)) : 0;
  const base = stat === 'BODY'
    ? Math.max(getEffectiveBody(char), acpaBody(char))
    : isFbcActive && physical
      ? Math.max(char.stats?.[stat] ?? 6, char.fbcState?.statFloor ?? 0)
      : char.stats?.[stat] ?? 6;
  return base + acpaBonus;
}
