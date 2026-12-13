// [Claude Code · 2026-12-11] v5.50.0 (plan 36): filtros, cantidades y grupos de la Tienda. Sin React.
import pack from '../data/core-rules.cprpack.json';
import { ACPA_FRAMES, ACPA_PREBUILTS } from '../data/acpaData';
import { CATALOG_GROUPS, CYBER_PARTS, type CatalogGroup } from '../data/catalogGroups';
import { isForSale } from '../data/folioOnlyCyberware';
import { BOOK_VEHICLE_ROWS, CORE_VEHICLE_ROWS, VEHICLE_CLASS_LABEL, type VehicleClass } from '../data/vehicleRows';
import { priceTier, type PriceTier } from './creatorShop';

/** Tipos que vienen de core-rules.cprpack.json. */
export type PackCategory = keyof typeof CATALOG_GROUPS;
/** v5.51.0: la Tienda suma vehículos y ACPA, que viven en sus propios archivos. */
export type CatalogCategory = PackCategory | 'vehicles' | 'acpa';

export const PACK_CATEGORIES: PackCategory[] = ['weapons', 'armor', 'cyberware', 'programs', 'ammunition', 'attachments', 'drugs', 'gear'];
export const CATALOG_CATEGORIES: CatalogCategory[] = [...PACK_CATEGORIES, 'vehicles', 'acpa'];

export type CatalogEra = '2045' | '2077';

// Los ítems del pack tienen campos distintos por tipo; la vista ya los trata así.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PackItem = Record<string, any> & { id: string; name: string; cost: number };

export interface CatalogEntry {
  item: PackItem;
  category: CatalogCategory;
  /** Subtipo (id de CATALOG_GROUPS). */
  group: string;
  /** Ciberware: parte del cuerpo. */
  part?: string;
  /** Ciberware: es la pieza base de su grupo. */
  isBase: boolean;
  /** `sourceBookTitle` del PDF. */
  pdf: string;
  /** null: no se vende (v5.52.0). */
  tier: PriceTier | null;
  era: CatalogEra;
  text: string;
}

export interface CatalogFilter {
  category: CatalogCategory | 'all';
  /** Subtipo, o parte del cuerpo con el prefijo `part:`. */
  group: string | null;
  /** PDFs marcados. Vacío = todos. */
  pdfs: string[];
  /** Categorías de precio marcadas (Core p.385). Vacío = todas. */
  tiers: PriceTier[];
  era: CatalogEra | 'all';
  /** Saldo del personaje, con "Lo que puedo pagar" marcado. */
  budget: number | null;
  query: string;
}

export const EMPTY_FILTER: CatalogFilter = { category: 'all', group: null, pdfs: [], tiers: [], era: 'all', budget: null, query: '' };

export const partKey = (part: string): string => `part:${part}`;

const VEHICLES: PackItem[] = [...CORE_VEHICLE_ROWS, ...BOOK_VEHICLE_ROWS].map((v) => ({ ...v }));
const ACPAS: PackItem[] = ACPA_PREBUILTS.map((a) => ({
  id: a.id, name: a.name, cost: a.printedCost, costTier: a.printedCostTier, frame: a.frame, description: a.description,
  notes: [...a.onboardWeapons, ...a.onboardCyberware].join(', '), printedLine: a.printedLine, company: a.manufacturer,
  sourceBookTitle: 'Interface RED Volume 5', sourcePage: a.sourcePage
}));

export function vehicleGroups(vehicles: PackItem[]): CatalogGroup[] {
  return (Object.keys(VEHICLE_CLASS_LABEL) as VehicleClass[]).map((c) => ({
    id: c, label: VEHICLE_CLASS_LABEL[c], ids: vehicles.filter((v) => v.vehicleClass === c).map((v) => v.id)
  }));
}

const GROUPS: Record<CatalogCategory, CatalogGroup[]> = {
  ...(CATALOG_GROUPS as Record<PackCategory, CatalogGroup[]>),
  vehicles: vehicleGroups(VEHICLES),
  acpa: ACPA_FRAMES.map((f) => ({ id: f.id as string, label: `Frame ${f.name}`, ids: ACPAS.filter((a) => a.frame === f.id).map((a) => a.id) }))
    .filter((g) => g.ids.length > 0)
};

const groupsOf = (catalog: Catalog, category: CatalogCategory): CatalogGroup[] => catalog.groups[category] ?? [];

const itemsOf = (category: CatalogCategory): PackItem[] =>
  category === 'vehicles' ? VEHICLES : category === 'acpa' ? ACPAS : (pack[category] as unknown as PackItem[]).filter(isForSale);

/** Minúsculas y sin acentos, para que "oido" encuentre "Oídos". */
const plain = (s: string): string => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const SEARCH_FIELDS = ['name', 'skill', 'notes', 'type', 'class', 'description', 'primaryEffect', 'secondaryEffect', 'company', 'baseType', 'summary', 'upgrades'];

/** v5.52.0 (plan 37): lo que tiene precio y se puede comprar. Las piezas Iconic y las que no tienen precio fijo, no. [Claude Code · 2026-12-12] */
export const canBuyItem = (item: { cost: number; notForSale?: boolean; iconic?: boolean }): boolean => !item.notForSale && !item.iconic;

/** Un catálogo entero. Hay dos y no se mezclan: el oficial y el homebrew (engine/homebrewCatalog.ts). */
export interface Catalog {
  entries: CatalogEntry[];
  categories: CatalogCategory[];
  groups: Partial<Record<CatalogCategory, CatalogGroup[]>>;
}

export function buildCatalog(
  categories: CatalogCategory[],
  itemsOf: (category: CatalogCategory) => PackItem[],
  groups: Catalog['groups']
): Catalog {
  return { categories, groups, entries: categories.flatMap((category) => buildEntries(category, itemsOf(category), groups[category] ?? [])) };
}

function buildEntries(category: CatalogCategory, items: PackItem[], groups: CatalogGroup[]): CatalogEntry[] {
  const byId = new Map<string, CatalogGroup>();
  for (const g of groups) for (const id of g.ids) byId.set(id, g);
  return items.map((item) => {
    const g = byId.get(item.id);
    const partLabel = CYBER_PARTS.find((p) => p.id === g?.part)?.label ?? '';
    return {
      item,
      category,
      group: g?.id ?? '',
      part: g?.part,
      isBase: !!g?.bases?.includes(item.id),
      pdf: String(item.sourceBookTitle ?? ''),
      tier: canBuyItem(item) ? priceTier(item) : null,
      era: item.era === '2077' ? '2077' : '2045',
      text: plain([...SEARCH_FIELDS.map((f) => item[f] ?? ''), g?.label ?? '', partLabel].join(' '))
    };
  });
}

export const OFFICIAL_CATALOG: Catalog = buildCatalog(CATALOG_CATEGORIES, itemsOf, GROUPS);
export const CATALOG: CatalogEntry[] = OFFICIAL_CATALOG.entries;

type Facet = 'category' | 'group' | 'pdfs' | 'tiers' | 'era';

/** `skip`: filtro que no se aplica, para contar cuántos ítems daría cada opción de ese filtro. */
export function matchesFilter(e: CatalogEntry, f: CatalogFilter, skip?: Facet): boolean {
  if (skip !== 'category') {
    if (f.category !== 'all' && e.category !== f.category) return false;
    if (skip !== 'group' && f.group && f.group !== e.group && f.group !== (e.part && partKey(e.part))) return false;
  }
  if (skip !== 'pdfs' && f.pdfs.length > 0 && !f.pdfs.includes(e.pdf)) return false;
  if (skip !== 'tiers' && f.tiers.length > 0 && !(e.tier && f.tiers.includes(e.tier))) return false;
  if (skip !== 'era' && f.era !== 'all' && e.era !== f.era) return false;
  if (f.budget !== null && (e.tier === null || e.item.cost > f.budget)) return false;
  const words = plain(f.query).split(/\s+/).filter(Boolean);
  return words.every((w) => e.text.includes(w));
}

export function filterCatalog(f: CatalogFilter, catalog: Catalog = OFFICIAL_CATALOG): CatalogEntry[] {
  return catalog.entries.filter((e) => matchesFilter(e, f));
}

export interface CatalogCounts {
  category: Record<string, number>;
  group: Record<string, number>;
  pdfs: Record<string, number>;
  tiers: Record<string, number>;
  era: Record<string, number>;
}

/** Cantidad de cada opción del panel según el resto de los filtros puestos. */
export function countCatalog(f: CatalogFilter, catalog: Catalog = OFFICIAL_CATALOG): CatalogCounts {
  const out: CatalogCounts = { category: { all: 0 }, group: {}, pdfs: {}, tiers: {}, era: { all: 0 } };
  const add = (rec: Record<string, number>, key: string) => { rec[key] = (rec[key] ?? 0) + 1; };
  for (const e of catalog.entries) {
    if (matchesFilter(e, f, 'category')) {
      add(out.category, 'all');
      add(out.category, e.category);
    }
    if (matchesFilter(e, f, 'group')) {
      add(out.group, e.group);
      if (e.part) add(out.group, partKey(e.part));
    }
    if (matchesFilter(e, f, 'pdfs')) add(out.pdfs, e.pdf);
    if (e.tier && matchesFilter(e, f, 'tiers')) add(out.tiers, e.tier);
    if (matchesFilter(e, f, 'era')) {
      add(out.era, 'all');
      add(out.era, e.era);
    }
  }
  return out;
}

export interface GroupNode {
  key: string;
  label: string;
  children: GroupNode[];
}

/** Subtipos de un tipo, como árbol para el panel. El ciberware va por parte del cuerpo y, adentro, por pieza. */
export function groupTree(category: CatalogCategory, catalog: Catalog = OFFICIAL_CATALOG): GroupNode[] {
  const leaf = (g: CatalogGroup): GroupNode => ({ key: g.id, label: g.label, children: [] });
  if (category !== 'cyberware') return groupsOf(catalog, category).map(leaf);
  return CYBER_PARTS.filter((p) => catalog === OFFICIAL_CATALOG || groupsOf(catalog, 'cyberware').some((g) => g.part === p.id)).map((p) => {
    const pieces = groupsOf(catalog, 'cyberware').filter((g) => g.part === p.id);
    return { key: partKey(p.id), label: p.label, children: pieces.length > 1 ? pieces.map(leaf) : [] };
  });
}

export function groupLabel(category: CatalogCategory, key: string, catalog: Catalog = OFFICIAL_CATALOG): string {
  if (key.startsWith('part:')) return CYBER_PARTS.find((p) => partKey(p.id) === key)?.label ?? key;
  return groupsOf(catalog, category).find((g) => g.id === key)?.label ?? key;
}

export interface CatalogSection {
  key: string;
  category: CatalogCategory;
  /** Subtipo al que lleva el título; null si la sección es un tipo entero. */
  group: string | null;
  label: string;
  /** "Base" u "Opciones", en las piezas de ciberware que tienen las dos. */
  role: 'Base' | 'Opciones' | null;
  items: PackItem[];
}

/**
 * Resultados en bloques. Con "Todo", un bloque por tipo. Con un tipo elegido, uno por subtipo;
 * en el ciberware, primero la pieza base y después sus opciones.
 */
export function catalogSections(
  entries: CatalogEntry[],
  category: CatalogCategory | 'all',
  labels: Record<CatalogCategory, string>,
  sort: (items: PackItem[], category: CatalogCategory) => PackItem[],
  catalog: Catalog = OFFICIAL_CATALOG
): CatalogSection[] {
  if (category === 'all') {
    return catalog.categories.map((c) => ({
      key: c, category: c, group: null, label: labels[c], role: null,
      items: sort(entries.filter((e) => e.category === c).map((e) => e.item), c)
    })).filter((s) => s.items.length > 0);
  }
  return groupsOf(catalog, category).flatMap((g): CatalogSection[] => {
    const mine = entries.filter((e) => e.category === category && e.group === g.id);
    const block = (role: CatalogSection['role'], list: CatalogEntry[]): CatalogSection => ({
      key: `${g.id}${role ?? ''}`, category, group: g.id, label: g.label, role, items: sort(list.map((e) => e.item), category)
    });
    const bases = mine.filter((e) => e.isBase);
    if (!g.bases?.length) return [block(null, mine)];
    return [block('Base', bases), block('Opciones', mine.filter((e) => !e.isBase))];
  }).filter((s) => s.items.length > 0);
}
