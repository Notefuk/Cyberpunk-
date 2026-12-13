// [Claude Code · 2026-12-12] v5.54.0 (plan 37): los 124 vehículos de Corgo's 77 (pp.92-120) y, desde v5.55.0, los 10 Iconic (pp.149-152), homebrew. Los bajan la tienda homebrew y el garaje, recién al pedirlos.
import type { BlackChromeVehicle } from '../blackChromeVehicles';
import { bookVehicleRow, type VehicleRow } from '../vehicleRows';
import vehicles from './corgo77Vehicles.json';

export const CORGO77_VEHICLES = vehicles as unknown as BlackChromeVehicle[];

export const CORGO77_VEHICLE_ROWS: VehicleRow[] = CORGO77_VEHICLES.map((v) => ({
  ...bookVehicleRow(v),
  book: 'homebrew',
  homebrew: true,
  sourceBook: 'homebrew_corgo77',
  era: '2077',
  sp: v.sp,
  notForSale: v.notForSale,
  priceNote: v.priceNote,
  iconic: v.iconic
}));
