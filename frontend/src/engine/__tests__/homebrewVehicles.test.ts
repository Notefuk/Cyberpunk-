// [Claude Code · 2026-12-12] v5.54.0 (plan 37): vehículos de Corgo's 77 (pp.92-120), sus mejoras y las reglas para leer.
import { describe, expect, it } from 'vitest';
import pack from '../../data/homebrew/corgo77.json';
import { CORGO_RULES } from '../../data/homebrew/corgo77Rules';
import { CORGO77_VEHICLES, CORGO77_VEHICLE_ROWS } from '../../data/homebrew/corgo77VehicleRows';
import { BOOK_VEHICLE_ROWS } from '../../data/vehicleRows';
import type { CharacterSheet } from '../../types/cyberpunk';
import { canBuyItem } from '../catalogFilter';
import { durabilityItems } from '../durabilityItems';
import { bcVehicleToOwned, nomadCanTake } from '../vehicleCatalog';

const byId = (id: string) => CORGO77_VEHICLES.find((v) => v.id === id)!;
const regular = CORGO77_VEHICLES.filter((v) => !v.iconic);
const regularRows = CORGO77_VEHICLE_ROWS.filter((r) => !r.iconic);

describe('vehículos homebrew', () => {
  it('son 124: 14 aéreos, 104 terrestres y 6 acuáticos, aparte de los oficiales', () => {
    const count = (c: string) => regular.filter((v) => v.vehicleClass === c).length;
    expect([count('air'), count('land'), count('sea')]).toEqual([14, 104, 6]);
    expect(regularRows.every((r) => r.homebrew && r.id.startsWith('c77-veh-') && r.sourcePage >= 92 && r.sourcePage <= 120)).toBe(true);
    expect(BOOK_VEHICLE_ROWS.some((r) => r.homebrew || r.id.startsWith('c77-'))).toBe(false);
  });

  it('datos de tres páginas del PDF', () => {
    expect(byId('c77-veh-rayfield-caliburn')).toMatchObject({ cost: 122000, nomadAccess: 9, sourcePage: 114 });
    expect(byId('c77-veh-quadra-type-66-javelina')).toMatchObject({ cost: 66000, nomadAccess: 9, sdp: 70, sp: 13, seats: 2, combatSpeed: '50 MOVE', narrativeSpeed: '250 MPH/402 KPH', sourcePage: 110 });
    expect(byId('c77-veh-arasaka-kujira-supercarrier')).toMatchObject({ cost: 17227000, nomadAccess: null, sdp: 500, sp: 19, seats: 1820, sourcePage: 118 });
  });

  it('van al garaje con su SP, sus armas montadas y sus reglas', () => {
    const o = bcVehicleToOwned(byId('c77-veh-militech-basilisk-military'), 'Comprado', 1);
    expect(o).toMatchObject({ armorSp: 22, category: 'land', seats: 2 });
    expect(o.mountedWeapons).toEqual(['Onboard Rocket Pod', 'Vehicle Heavy Weapon Mount (con Remote Weapon System y Mil-40L 20mm Recoilless Autocannon)']);
    expect(o.notes).toContain("Corgo's 77 Collection V3 p.104");
    // El PDF no escribe el SP de este, pero trae Armored Chassis (Core p.163).
    expect(bcVehicleToOwned(byId('c77-veh-quadra-type-66-reaver'), 'Comprado', 1).armorSp).toBe(13);
  });

  it('Nomad Access y los que no tienen precio', () => {
    expect(nomadCanTake(byId('c77-veh-archer-quartz-ec-l-r275'), 1)).toBe(true);
    expect(nomadCanTake(byId('c77-veh-militech-mayhem'), 10)).toBe(false);
    expect(regularRows.filter((r) => !canBuyItem(r)).map((r) => r.name)).toEqual(['Barghest Combat-Zep', 'Porsche 911 Turbo (930)']);
  });

  it('el mantenimiento conoce su precio (Interface RED Vol. 5 pp.5-7)', () => {
    const sheet = { vehicles: [bcVehicleToOwned(byId('c77-veh-rayfield-caliburn'), 'Comprado', 1)] } as unknown as CharacterSheet;
    expect(durabilityItems(sheet)[0]).toMatchObject({ name: 'Rayfield Caliburn', cost: 122000, group: 'Vehículos' });
  });
});

describe('mejoras y reglas', () => {
  it('las mejoras por rango de Moto o de Tech no se compran y dicen cómo se consiguen', () => {
    const veh = pack.gear.filter((g) => g.id.startsWith('c77-gear-veh-'));
    expect(veh).toHaveLength(40);
    expect(veh.filter((g) => canBuyItem(g))).toHaveLength(13);
    for (const g of veh.filter((x) => !canBuyItem(x))) expect((g as { priceNote?: string }).priceNote, g.id).toMatch(/Nomad con Moto|inventa un Tech/);
  });

  it('las reglas citan página y cada tabla tiene todas sus columnas', () => {
    expect(new Set(CORGO_RULES.map((r) => r.id)).size).toBe(CORGO_RULES.length);
    for (const r of CORGO_RULES) {
      expect(r.pages, r.id).toMatch(/\d/);
      for (const row of r.table?.rows ?? []) expect(row, r.id).toHaveLength(r.table!.head.length);
    }
  });
});
