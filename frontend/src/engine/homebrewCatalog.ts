// [Claude Code · 2026-12-12] v5.52.0 (plan 37): la tienda homebrew (Corgo's 77 Collection V3, no oficial).
// Se importa recién al tocar "Homebrew", para no sumarle peso a la app. Lo oficial no la usa nunca.
// v5.54.0: suma los vehículos, que viven en su propio archivo porque también los usa el garaje.
import pack from '../data/homebrew/corgo77.json';
import { CORGO77_GROUPS } from '../data/homebrew/corgo77Groups';
import { CORGO77_VEHICLE_ROWS } from '../data/homebrew/corgo77VehicleRows';
import { PACK_CATEGORIES, buildCatalog, vehicleGroups, type CatalogCategory, type PackItem } from './catalogFilter';

const items: Record<string, PackItem[]> = {
  ...(pack as unknown as Record<string, PackItem[]>),
  vehicles: CORGO77_VEHICLE_ROWS.map((v) => ({ ...v }))
};

export const HOMEBREW_CATALOG = buildCatalog(
  ([...PACK_CATEGORIES, 'vehicles'] as CatalogCategory[]).filter((c) => (items[c] ?? []).length > 0),
  (c) => items[c] ?? [],
  { ...CORGO77_GROUPS, vehicles: vehicleGroups(items.vehicles) }
);
