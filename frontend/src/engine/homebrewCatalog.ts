// [Claude Code · 2026-12-12] v5.52.0 (plan 37): la tienda homebrew (Corgo's 77 Collection V3, no oficial).
// Se importa recién al tocar "Homebrew", para no sumarle peso a la app. Lo oficial no la usa nunca.
// v5.54.0: suma los vehículos, que viven en su propio archivo porque también los usa el garaje.
import pack from '../data/homebrew/corgo77.json';
import { CORGO77_GROUPS } from '../data/homebrew/corgo77Groups';
import { CORGO77_VEHICLE_ROWS } from '../data/homebrew/corgo77VehicleRows';
import { PACK_CATEGORIES, buildCatalog, vehicleGroups, type Catalog, type CatalogCategory, type PackItem } from './catalogFilter';

const items: Record<string, PackItem[]> = {
  ...(pack as unknown as Record<string, PackItem[]>),
  vehicles: CORGO77_VEHICLE_ROWS.map((v) => ({ ...v }))
};

/** v5.55.0: lo que se vende y lo Iconic son dos catálogos, cada uno con los subtipos que usa. */
function catalogOf(iconic: boolean): Catalog {
  const own = (c: CatalogCategory) => (items[c] ?? []).filter((i) => !!i.iconic === iconic);
  const categories = ([...PACK_CATEGORIES, 'vehicles'] as CatalogCategory[]).filter((c) => own(c).length > 0);
  const all: Catalog['groups'] = { ...CORGO77_GROUPS, vehicles: vehicleGroups(items.vehicles) };
  const groups = Object.fromEntries(categories.map((c) => {
    const ids = new Set(own(c).map((i) => i.id));
    return [c, (all[c] ?? []).map((g) => ({ ...g, ids: g.ids.filter((i) => ids.has(i)), bases: g.bases?.filter((i) => ids.has(i)) })).filter((g) => g.ids.length > 0)];
  })) as Catalog['groups'];
  return buildCatalog(categories, own, groups);
}

export const HOMEBREW_CATALOG = catalogOf(false);
export const ICONICS_CATALOG = catalogOf(true);
