// [Claude Code · 2026-11-06] v5.13.0 (plan 26): vehículos de Black Chrome al garaje y regla Nomad Access.
import type { OwnedVehicle } from '../types/cyberpunk';
import type { BlackChromeVehicle } from '../data/blackChromeVehicles';
import { isHomebrewId } from '../data/homebrew/homebrewIds';

/** Mejoras del Core que son armas montadas (Core pp.163-165). */
export const MOUNTED_WEAPON_UPGRADES = [
  'Onboard Machine Gun',
  'Onboard Rocket Pod',
  'Onboard Flamethrower',
  'Onboard Melee Weapon',
  'Vehicle Heavy Weapon Mount',
];

/** Armored Chassis blinda el vehículo a SP13 (Core p.163). */
export const ARMORED_CHASSIS_SP = 13;

/**
 * Nomad Access (BC p.9): al sumar un vehículo de serie al Family Motorpool por subir Moto,
 * el Nomad puede tomar uno con Nomad Access igual o menor a su Rango de Moto. Llega con sus mejoras.
 */
export function nomadCanTake(v: Pick<BlackChromeVehicle, 'nomadAccess'>, motoRank: number): boolean {
  return v.nomadAccess !== null && motoRank > 0 && v.nomadAccess <= motoRank;
}

/**
 * v5.14.1 [Claude Code · 2026-11-10]: cada vez que sube Moto, el Nomad suma UN vehículo de serie o UNA mejora
 * al Family Motorpool (Core p.162; BC p.9). La app cuenta un vehículo gratis por rango de Moto
 * (Core y Black Chrome juntos); las mejoras no se registran, así que si el jugador usó un rango en una mejora,
 * le queda un vehículo menos.
 */
const MOTORPOOL_NOTE = /Family Motorpool|Flota Nómada Gratuita/i;

export function motorpoolVehiclesTaken(vehicles: Pick<OwnedVehicle, 'notes'>[] | undefined): number {
  return (vehicles ?? []).filter((v) => MOTORPOOL_NOTE.test(v.notes ?? '')).length;
}

export function motorpoolSlotsLeft(vehicles: Pick<OwnedVehicle, 'notes'>[] | undefined, motoRank: number): number {
  return Math.max(0, motoRank - motorpoolVehiclesTaken(vehicles));
}

/** Copia un vehículo de Black Chrome (o de los Interface RED, v5.17.0) al garaje, con sus mejoras de serie. */
export function bcVehicleToOwned(v: BlackChromeVehicle, origin: string, now: number = Date.now()): OwnedVehicle {
  const notes = [`Origen: ${v.sourceTitle ?? 'Black Chrome'} p.${v.sourcePage} (${origin})`, `${v.baseType}`, ...v.notes, ...(v.sourceTitle && v.summaryEs && isHomebrewId(v.id) ? [v.summaryEs] : [])].join(' • ');
  return {
    instanceId: `veh-inst-${v.id}-${now}`,
    catalogId: v.id,
    name: v.name,
    category: v.vehicleClass,
    maxSdp: v.sdp,
    currentSdp: v.sdp,
    armorSp: v.sp ?? (v.upgrades.includes('Armored Chassis') ? ARMORED_CHASSIS_SP : 0),
    seats: v.seats,
    combatSpeed: v.combatSpeed,
    narrativeSpeed: v.narrativeSpeed,
    upgrades: [...v.upgrades],
    // Los homebrew dicen también qué arma va en el montaje: "Vehicle Heavy Weapon Mount (con …)".
    mountedWeapons: v.upgrades.filter((u) => MOUNTED_WEAPON_UPGRADES.some((m) => u.startsWith(m))),
    notes,
  };
}
