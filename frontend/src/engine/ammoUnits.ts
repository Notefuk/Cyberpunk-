// [Claude Code · 2026-12-11] v5.49.3 (plan 36): cuántas unidades trae cada compra de munición.
// Las balas, flechas, Slugs y cartuchos se venden de a 10; las granadas y cohetes, de a 1 (Core p.344).

/** Ítems que no siguen la regla de 10 por compra. */
const UNITS: Record<string, number> = {
  'emp-ammo': 1, // solo granadas y cohetes (Core p.345)
  'junk-ammunition': 50, // Black Chrome+ p.3
  'small-game-ammunition': 100, // Black Chrome+ p.3
  'ir5-c9-charge': 1, // Interface RED Vol. 5 p.121
  'ir5-c9-kill-switch': 1, // Interface RED Vol. 5 p.122
  'ir5-mini-c9-charge': 1, // Interface RED Vol. 5 p.122
  'ir5-arrowhypo-ammunition': 1, // Interface RED Vol. 5 p.126
  'ir5-airburst-ammunition': 1 // Interface RED Vol. 5 p.126
};

export function ammoUnitsPerPurchase(item: { id?: string; name?: string; units?: number }): number {
  if (item.units) return item.units; // homebrew: lo trae el ítem (v5.52.0, plan 37) [Claude Code · 2026-12-12]
  const fixed = item.id ? UNITS[item.id] : undefined;
  if (fixed) return fixed;
  return /grenade/i.test(item.name ?? '') ? 1 : 10;
}
