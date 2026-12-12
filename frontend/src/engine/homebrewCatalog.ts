// [Claude Code · 2026-12-12] v5.52.0 (plan 37): la tienda homebrew (Corgo's 77 Collection V3, no oficial).
// Se importa recién al tocar "Homebrew", para no sumarle peso a la app. Lo oficial no la usa nunca.
import pack from '../data/homebrew/corgo77.json';
import { CORGO77_GROUPS } from '../data/homebrew/corgo77Groups';
import { PACK_CATEGORIES, buildCatalog, type PackItem } from './catalogFilter';

const items = pack as unknown as Record<string, PackItem[]>;

export const HOMEBREW_CATALOG = buildCatalog(
  PACK_CATEGORIES.filter((c) => (items[c] ?? []).length > 0),
  (c) => items[c] ?? [],
  CORGO77_GROUPS
);
