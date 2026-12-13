// [Claude Code · 2026-12-12] v5.52.0 (plan 37): la tienda homebrew (Corgo's 77) y que lo oficial siga sin ella.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import official from '../../data/core-rules.cprpack.json';
import pack from '../../data/homebrew/corgo77.json';
import { getWeaponRangeProfile, WEAPON_RANGE_PROFILES } from '../../data/rangeTables';
import { WEAPON_ATTACHMENTS_CATALOG } from '../../data/weaponAttachmentsAndTechData';
import { useCharacterStore } from '../../store/useCharacterStore';
import type { WeaponItem } from '../../types/cyberpunk';
import { ammoUnitsPerPurchase } from '../ammoUnits';
import { CATALOG, EMPTY_FILTER, PACK_CATEGORIES, canBuyItem, countCatalog, filterCatalog } from '../catalogFilter';
import { createDamageRoll } from '../combatEngine';
import { HOMEBREW_CATALOG } from '../homebrewCatalog';

const weapons = pack.weapons as unknown as WeaponItem[];
const weapon = (id: string) => weapons.find((w) => w.id === id)!;
const { entries } = HOMEBREW_CATALOG;

describe('las dos tiendas no se mezclan', () => {
  it('la oficial sigue en 865 ítems, sin nada homebrew', () => {
    expect(CATALOG).toHaveLength(865);
    expect(CATALOG.filter((e) => e.item.homebrew || e.item.id.startsWith('c77-'))).toEqual([]);
    expect(filterCatalog({ ...EMPTY_FILTER, query: 'yukimura' }).some((e) => e.item.homebrew)).toBe(false);
  });

  it('cada ítem homebrew tiene id propio, página, sello y subtipo', () => {
    const ids = entries.map((e) => e.item.id);
    const taken = new Set(PACK_CATEGORIES.flatMap((c) => (official[c] as { id: string }[]).map((i) => i.id)));
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.filter((id) => !id.startsWith('c77-') || taken.has(id))).toEqual([]);
    expect(entries.filter((e) => !e.item.homebrew || !e.item.sourcePage || !e.group || e.item.sourceBook !== 'homebrew_corgo77')).toEqual([]);
  });

  it('cuenta y filtra dentro de lo homebrew', () => {
    const counts = countCatalog(EMPTY_FILTER, HOMEBREW_CATALOG);
    expect(counts.category).toMatchObject({ weapons: 157, attachments: 144, ammunition: 14, armor: 13, gear: 80, drugs: 15, cyberware: 137, programs: 1, vehicles: 124 });
    expect(filterCatalog({ ...EMPTY_FILTER, category: 'weapons', group: 'sniper-rifle' }, HOMEBREW_CATALOG)).toHaveLength(16);
    // "Lo que puedo pagar" no muestra lo que no tiene precio.
    expect(filterCatalog({ ...EMPTY_FILTER, budget: 100 }, HOMEBREW_CATALOG).every((e) => canBuyItem(e.item) && e.item.cost <= 100)).toBe(true);
  });
});

describe('armas homebrew', () => {
  it('cada arma a distancia usa una tabla de rango que existe y accesorios que la app conoce', () => {
    const known = new Set(WEAPON_ATTACHMENTS_CATALOG.map((a) => a.id));
    for (const w of weapons) {
      if (w.type === 'Ranged') expect(WEAPON_RANGE_PROFILES[w.rangeTable ?? ''], w.id).toBeDefined();
      expect((w.preinstalledAttachments ?? []).filter((a) => !known.has(a)), w.id).toEqual([]);
      expect(w.damage, w.id).toMatch(/^\d+d6( menos (el más bajo|los \d más bajos))?$/);
    }
  });

  it('el automático sale de la ficha del arma', () => {
    const p = getWeaponRangeProfile(weapon('c77-arasaka-hjke-11-yukimura'));
    expect(p?.autofireMaxMultiplier).toBe(3);
    expect(p?.autofireDvs?.['0-6m']).toBe(17); // Machine Pistol, IR5 p.113
  });

  it('las escopetas que solo tiran Shells pegan a DV 13 hasta 6 m', () => {
    const p = getWeaponRangeProfile(weapon('c77-arasaka-jke-8-musashi'));
    expect(p?.dvs['0-6m']).toBe(13);
    expect(p?.dvs['7-12m']).toBeNull();
  });

  it('"menos el más bajo" saca esos dados del daño y de la Critical Injury', () => {
    const faces = (list: number[]) => {
      const spy = vi.spyOn(Math, 'random');
      for (const f of list) spy.mockReturnValueOnce((f - 1) / 6 + 0.01);
      return spy;
    };
    let spy = faces([1, 2, 3, 4, 5, 5]);
    expect(createDamageRoll('x', '6d6 menos el más bajo')).toMatchObject({ diceResults: [5, 5, 4, 3, 2], finalDamageTotal: 19 });
    spy.mockRestore();
    spy = faces([1, 2, 3, 6, 6, 4, 5]);
    expect(createDamageRoll('x', '7d6 menos los 2 más bajos')).toMatchObject({ diceResults: [6, 6, 5, 4, 3], finalDamageTotal: 29, isCriticalInjuryTrigger: true });
    spy.mockRestore();
    spy = faces([1, 1, 1]);
    expect(createDamageRoll('x', '3d6').diceResults).toHaveLength(3);
    spy.mockRestore();
  });
});

describe('comprar en la tienda homebrew', () => {
  beforeEach(() => {
    useCharacterStore.setState((s) => ({
      characters: s.characters.map((c) => (c.id === s.activeCharacterId ? { ...c, eurodollars: 5000, equippedWeapons: [], inventory: [] } : c))
    }));
  });
  const char = () => useCharacterStore.getState().getActiveCharacter();
  const buy = (item: unknown, category: 'weapons' | 'attachments' | 'ammunition', spendMoney = true) =>
    useCharacterStore.getState().purchaseOrAcquireItem({ item, category, spendMoney });

  it('un arma, un accesorio y munición descuentan los €$ y quedan en la ficha', () => {
    expect(buy(weapon('c77-arasaka-hjke-11-yukimura'), 'weapons').success).toBe(true);
    expect(buy(pack.attachments.find((a) => a.id === 'c77-att-zenith'), 'attachments').success).toBe(true);
    expect(buy(pack.ammunition.find((a) => a.id === 'c77-ammo-hvap-ammunition'), 'ammunition').success).toBe(true);
    expect(char().eurodollars).toBe(5000 - 500 - 100 - 500);
    expect(char().equippedWeapons[0]).toMatchObject({ id: 'c77-arasaka-hjke-11-yukimura', currentMag: 30, homebrew: true });
    expect((char().inventory ?? []).map((i) => i.quantity)).toEqual([1, 10]);
  });

  it('lo que no tiene precio no se compra, pero entra con Loot', () => {
    const item = pack.attachments.find((a) => a.id === 'c77-att-upsized-power');
    expect(buy(item, 'attachments').success).toBe(false);
    expect(char().eurodollars).toBe(5000);
    expect(buy(item, 'attachments', false).success).toBe(true);
    expect(char().inventory?.[0].catalogId).toBe('c77-att-upsized-power');
  });

  it('las granadas y los kits vienen de a 1; las balas, de a 10', () => {
    const units = Object.fromEntries(pack.ammunition.map((a) => [a.name, ammoUnitsPerPurchase(a)]));
    expect(units).toMatchObject({ 'Laser Grenade': 1, 'Homing Adapter Kit': 1, 'Drone Lure': 1, 'Subsonic Ammunition': 10 });
  });
});
