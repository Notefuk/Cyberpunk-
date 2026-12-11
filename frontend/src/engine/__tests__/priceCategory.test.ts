// [Claude Code · 2026-12-11] v5.51.1: categoría de precio según el libro, y mismo precio en la lista y en el carrito del creador.
import { describe, expect, it } from 'vitest';
import pack from '../../data/core-rules.cprpack.json';
import { buildAcpa } from '../acpa';
import { effectiveUnitCost, needsFixer, priceTier, purchaseUnitCost } from '../creatorShop';

describe('categoría de precio (Core p.385; Interface RED Vol. 5 p.51)', () => {
  it('un precio intermedio queda en la categoría que ya alcanzó', () => {
    expect(priceTier({ cost: 250 })).toBe('Premium');
    expect(priceTier({ cost: 600 })).toBe('Expensive');
    expect(priceTier({ cost: 4500 })).toBe('Very Expensive');
    expect(priceTier({ cost: 8200 })).toBe('Luxury');
    expect(priceTier({ cost: 10000 })).toBe('Super Luxury');
    expect(needsFixer({ cost: 250 })).toBe(false);
  });

  it('si el libro imprime la categoría, vale esa (Speedheal: 200eb, Expensive)', () => {
    const speedheal = pack.drugs.find((d) => d.name === 'Speedheal')!;
    expect(priceTier(speedheal)).toBe('Expensive');
  });

  it('una pieza Onboard de 1.500eb es Very Expensive, no Luxury (Interface RED Vol. 5 p.51)', () => {
    const tunings = { acceleration: 'A', hydraulics: 'A', maneuverability: 'A', weight: 'A' } as const;
    const base = buildAcpa({ frame: 'sigma', shell: 'salvaged', tunings, onboardWeapons: [], onboardCyberware: [] });
    const withGun = buildAcpa({ frame: 'sigma', shell: 'salvaged', tunings, onboardWeapons: [{ name: 'x', cost: 1500 }], onboardCyberware: [] });
    expect(withGun.costTier).toBe(base.costTier);
  });
});

describe('precio en el creador, sin Fixer (CEMK p.26)', () => {
  it('la lista y el carrito cobran lo mismo en todo el catálogo', () => {
    const cats = ['weapons', 'armor', 'cyberware', 'programs', 'ammunition', 'attachments', 'drugs', 'gear'] as const;
    const diff = cats.flatMap((c) => (pack[c] as Array<{ id: string; cost: number; costTier?: string }>)
      .filter((i) => effectiveUnitCost(i.cost, true, i.costTier) !== purchaseUnitCost({ catalogId: i.id, category: c, cost: i.cost }, true))
      .map((i) => `${i.id} lista ${effectiveUnitCost(i.cost, true, i.costTier)} carrito ${purchaseUnitCost({ catalogId: i.id, category: c, cost: i.cost }, true)}`));
    expect(diff).toEqual([]);
  });
});
