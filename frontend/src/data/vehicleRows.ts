// [Claude Code · 2026-12-11] v5.51.0 (plan 36): los vehículos de los libros en una sola lista, para la Tienda y el garaje.
// Salió de VehicleCatalogList.tsx (v5.13.0 y v5.17.0); los datos no cambiaron.
import { BLACK_CHROME_VEHICLES, type BlackChromeVehicle } from './blackChromeVehicles';
import { CORE_VEHICLES } from './creation';
import { INTERFACE_RED_VEHICLES } from './interfaceRedVehicles';

export type VehicleClass = 'air' | 'land' | 'sea';

export interface VehicleRow {
  id: string;
  book: 'core' | 'bc' | 'ir' | 'homebrew';
  name: string;
  company: string;
  vehicleClass: VehicleClass;
  baseType: string;
  nomadAccess: string;
  sdp: number;
  seats: string;
  speed: string;
  cost: number;
  costTier: string;
  upgrades: string[];
  notes: string[];
  /** Libro y página, para leer. */
  page: string;
  /** PDF de origen, con el título de data/catalogSources.ts. */
  sourceBookTitle: string;
  sourcePage: number;
  booth: string[];
  summary: string;
  bc?: BlackChromeVehicle;
  /** v5.54.0 (plan 37): solo los homebrew. [Claude Code · 2026-12-12] */
  homebrew?: boolean;
  sourceBook?: string;
  era?: string;
  sp?: number;
  notForSale?: boolean;
  priceNote?: string;
  iconic?: boolean;
}

export const VEHICLE_CLASS_LABEL: Record<VehicleClass, string> = { land: 'Terrestre', air: 'Aéreo', sea: 'Acuático' };

export function countUpgrades(list: string[]): string[] {
  const counts = new Map<string, number>();
  for (const u of list) counts.set(u, (counts.get(u) ?? 0) + 1);
  return [...counts.entries()].map(([u, n]) => (n > 1 ? `${u} x${n}` : u));
}

export const bookVehicleRow = (v: BlackChromeVehicle): VehicleRow => ({
  id: v.id,
  book: v.sourceTitle ? 'ir' : 'bc',
  name: v.name,
  company: v.company,
  vehicleClass: v.vehicleClass,
  baseType: v.baseType,
  nomadAccess: v.nomadAccess === null ? 'N/A' : String(v.nomadAccess),
  sdp: v.sdp,
  seats: String(v.seats),
  speed: `${v.combatSpeed} (${v.narrativeSpeed})`,
  cost: v.cost,
  costTier: v.priceCategory,
  upgrades: countUpgrades(v.upgrades),
  notes: v.notes,
  page: `${v.sourceTitle ?? 'Black Chrome'} p.${v.sourcePage}`,
  sourceBookTitle: v.sourceTitle?.replace('Interface RED Vol. ', 'Interface RED Volume ') ?? 'Black Chrome Tech & Style Guide',
  sourcePage: v.sourcePage,
  booth: v.booth,
  summary: v.summaryEs,
  bc: v,
});

export const BOOK_VEHICLE_ROWS: VehicleRow[] = [...BLACK_CHROME_VEHICLES, ...INTERFACE_RED_VEHICLES].map(bookVehicleRow);

export const CORE_VEHICLE_ROWS: VehicleRow[] = CORE_VEHICLES.vehicles.map((v) => ({
  id: `core-${v.name}`,
  book: 'core',
  name: v.name,
  company: 'Genérico',
  vehicleClass: v.category === 'air' ? 'air' : v.category === 'sea' ? 'sea' : 'land',
  baseType: v.name,
  nomadAccess: `Motorpool ${v.familyMotorpoolRank}`,
  sdp: v.sdp,
  seats: v.seats,
  speed: `${v.combatSpeed} (${v.narrativeSpeed})`,
  cost: v.costEb,
  costTier: v.costTier,
  upgrades: [],
  notes: v.costNote ? [v.costNote] : [],
  page: `Core p.${v.page}`,
  sourceBookTitle: 'Cyberpunk RED Core Rulebook',
  sourcePage: Number(v.page),
  booth: [],
  summary: v.description,
}));
