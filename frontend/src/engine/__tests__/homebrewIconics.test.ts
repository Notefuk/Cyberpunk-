// [Claude Code · 2026-12-12] v5.55.0 (plan 37): las Iconics de Corgo's 77 (pp.122-152): se ven, no se compran y entran con Loot.
import { beforeEach, describe, expect, it } from 'vitest';
import pack from '../../data/homebrew/corgo77.json';
import { CORGO77_VEHICLES } from '../../data/homebrew/corgo77VehicleRows';
import { getWeaponRangeProfile } from '../../data/rangeTables';
import { useCharacterStore } from '../../store/useCharacterStore';
import type { CharacterSheet, WeaponItem } from '../../types/cyberpunk';
import { EMPTY_FILTER, canBuyItem, countCatalog, filterCatalog, groupTree } from '../catalogFilter';
import { durabilityItems } from '../durabilityItems';
import { HOMEBREW_CATALOG, ICONICS_CATALOG } from '../homebrewCatalog';
import { bcVehicleToOwned, nomadCanTake } from '../vehicleCatalog';

const weapon = (id: string) => (pack.weapons as unknown as WeaponItem[]).find((w) => w.id === id)!;
const { entries } = ICONICS_CATALOG;

describe('apartado Iconics', () => {
  it('tiene 152 piezas y no se mezcla con lo que se vende', () => {
    expect(countCatalog(EMPTY_FILTER, ICONICS_CATALOG).category).toEqual({ all: 152, weapons: 111, armor: 1, cyberware: 20, attachments: 4, drugs: 3, gear: 3, vehicles: 10 });
    expect(entries.every((e) => e.item.iconic && e.item.homebrew && e.group)).toBe(true);
    expect(HOMEBREW_CATALOG.entries.some((e) => e.item.iconic)).toBe(false);
  });

  it('ninguna tiene precio, y todas dicen cómo se consiguen y su página', () => {
    for (const { item } of entries) {
      expect(canBuyItem(item), item.id).toBe(false);
      expect(item.cost, item.id).toBe(0);
      expect(item.priceNote, item.id).toMatch(/plano se fabrica: DV\d\d, [\d.]+ €\$ de materiales y \d+ (semana|mes)|ni se fabrica|no se consigue aparte/);
      expect(item.sourcePage >= 122 && item.sourcePage <= 152, item.id).toBe(true);
    }
  });

  it('el panel no muestra subtipos vacíos', () => {
    for (const catalog of [HOMEBREW_CATALOG, ICONICS_CATALOG]) {
      for (const c of catalog.categories) {
        for (const g of groupTree(c, catalog)) expect(filterCatalog({ ...EMPTY_FILTER, category: c, group: g.key }, catalog).length, `${c} ${g.key}`).toBeGreaterThan(0);
      }
    }
  });
});

describe('datos del PDF', () => {
  it('armas', () => {
    expect(weapon('c77-johnnys-malorian-3516')).toMatchObject({ damage: '5d6', rof: 1, standardMag: 10, quality: 'excellent', sourcePage: 137 });
    expect(weapon('c77-hypercritical-tiny-mikes-rifle')).toMatchObject({ damage: '7d6 menos los 2 más bajos', standardMag: 6, skill: 'Heavy Weapons' });
    expect(weapon('c77-barghest-catahoula')).toMatchObject({ standardMag: 36, quality: 'excellent', sourcePage: 147 });
    expect(getWeaponRangeProfile(weapon('c77-hansen-armory-hercules-3ax'))?.autofireMaxMultiplier).toBe(5);
    expect(getWeaponRangeProfile(weapon('c77-dezerter'))?.dvs['7-12m']).toBeNull(); // solo tira Shells
  });

  it('vehículos: sin Motorpool, sin precio de mantenimiento y al garaje con su SP', () => {
    const iconic = CORGO77_VEHICLES.filter((v) => v.iconic);
    expect(iconic).toHaveLength(10);
    expect(iconic.some((v) => nomadCanTake(v, 10))).toBe(false);
    const mordred = iconic.find((v) => v.name.includes('Mordred'))!;
    const owned = bcVehicleToOwned(mordred, 'Iconic', 1);
    expect(owned).toMatchObject({ maxSdp: 50, armorSp: 16, seats: 2, combatSpeed: '60 MOVE' });
    expect(owned.mountedWeapons).toHaveLength(2);
    expect(durabilityItems({ vehicles: [owned] } as unknown as CharacterSheet)[0].cost).toBe(0);
  });
});

describe('sumar una Iconic a la ficha', () => {
  const char = () => useCharacterStore.getState().getActiveCharacter();
  beforeEach(() => {
    useCharacterStore.setState((s) => ({
      characters: s.characters.map((c) => (c.id === s.activeCharacterId ? { ...c, eurodollars: 99999, equippedWeapons: [], inventory: [] } : c))
    }));
  });

  it('no se compra ni con plata de sobra; con Loot entra gratis', () => {
    const item = weapon('c77-skippy');
    const add = (spendMoney: boolean) => useCharacterStore.getState().purchaseOrAcquireItem({ item, category: 'weapons', spendMoney });
    expect(add(true).success).toBe(false);
    expect(char().equippedWeapons).toHaveLength(0);
    expect(add(false).success).toBe(true);
    expect(char().eurodollars).toBe(99999);
    expect(char().equippedWeapons[0]).toMatchObject({ id: 'c77-skippy', homebrew: true, currentMag: 30 });
  });

  it('el GM la puede dar', () => {
    const { item } = entries.find((e) => e.item.name === 'Relic Biochip (2.0)')!;
    expect(useCharacterStore.getState().gmGiveItemTo(char().id, { catalogId: item.id, name: item.name, category: 'cyberware', cost: 0, details: item.description }, 1)).toBe(true);
    expect(char().inventory?.[0]).toMatchObject({ catalogId: 'c77-cw-relic-biochip-2-0', quantity: 1, details: item.description });
  });
});
