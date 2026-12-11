// [Claude Code · 2026-12-11] v5.50.0 (plan 36): filtros, cantidades y grupos de la Tienda. Sin React.
import pack from '../data/core-rules.cprpack.json';
import { CATALOG_GROUPS, CYBER_PARTS, type CatalogGroup } from '../data/catalogGroups';

export type CatalogCategory = keyof typeof CATALOG_GROUPS;

export const CATALOG_CATEGORIES: CatalogCategory[] = ['weapons', 'armor', 'cyberware', 'programs', 'ammunition', 'attachments', 'drugs', 'gear'];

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
  text: string;
}

export interface CatalogFilter {
  category: CatalogCategory | 'all';
  /** Subtipo, o parte del cuerpo con el prefijo `part:`. */
  group: string | null;
  /** PDFs marcados. Vacío = todos. */
  pdfs: string[];
  query: string;
}

export const EMPTY_FILTER: CatalogFilter = { category: 'all', group: null, pdfs: [], query: '' };

export const partKey = (part: string): string => `part:${part}`;

const groupsOf = (category: CatalogCategory): CatalogGroup[] => CATALOG_GROUPS[category];

/** Minúsculas y sin acentos, para que "oido" encuentre "Oídos". */
const plain = (s: string): string => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const SEARCH_FIELDS = ['name', 'skill', 'notes', 'type', 'class', 'description', 'primaryEffect', 'secondaryEffect'];

export const CATALOG: CatalogEntry[] = CATALOG_CATEGORIES.flatMap((category) => {
  const byId = new Map<string, CatalogGroup>();
  for (const g of groupsOf(category)) for (const id of g.ids) byId.set(id, g);
  return (pack[category] as unknown as PackItem[]).map((item) => {
    const g = byId.get(item.id);
    const partLabel = CYBER_PARTS.find((p) => p.id === g?.part)?.label ?? '';
    return {
      item,
      category,
      group: g?.id ?? '',
      part: g?.part,
      isBase: !!g?.bases?.includes(item.id),
      pdf: String(item.sourceBookTitle ?? ''),
      text: plain([...SEARCH_FIELDS.map((f) => item[f] ?? ''), g?.label ?? '', partLabel].join(' '))
    };
  });
});

type Facet = 'category' | 'group' | 'pdfs';

/** `skip`: filtro que no se aplica, para contar cuántos ítems daría cada opción de ese filtro. */
export function matchesFilter(e: CatalogEntry, f: CatalogFilter, skip?: Facet): boolean {
  if (skip !== 'category') {
    if (f.category !== 'all' && e.category !== f.category) return false;
    if (skip !== 'group' && f.group && f.group !== e.group && f.group !== (e.part && partKey(e.part))) return false;
  }
  if (skip !== 'pdfs' && f.pdfs.length > 0 && !f.pdfs.includes(e.pdf)) return false;
  const words = plain(f.query).split(/\s+/).filter(Boolean);
  return words.every((w) => e.text.includes(w));
}

export function filterCatalog(f: CatalogFilter): CatalogEntry[] {
  return CATALOG.filter((e) => matchesFilter(e, f));
}

export interface CatalogCounts {
  category: Record<string, number>;
  group: Record<string, number>;
  pdfs: Record<string, number>;
}

/** Cantidad de cada opción del panel según el resto de los filtros puestos. */
export function countCatalog(f: CatalogFilter): CatalogCounts {
  const out: CatalogCounts = { category: { all: 0 }, group: {}, pdfs: {} };
  const add = (rec: Record<string, number>, key: string) => { rec[key] = (rec[key] ?? 0) + 1; };
  for (const e of CATALOG) {
    if (matchesFilter(e, f, 'category')) {
      add(out.category, 'all');
      add(out.category, e.category);
    }
    if (matchesFilter(e, f, 'group')) {
      add(out.group, e.group);
      if (e.part) add(out.group, partKey(e.part));
    }
    if (matchesFilter(e, f, 'pdfs')) add(out.pdfs, e.pdf);
  }
  return out;
}

export interface GroupNode {
  key: string;
  label: string;
  children: GroupNode[];
}

/** Subtipos de un tipo, como árbol para el panel. El ciberware va por parte del cuerpo y, adentro, por pieza. */
export function groupTree(category: CatalogCategory): GroupNode[] {
  const leaf = (g: CatalogGroup): GroupNode => ({ key: g.id, label: g.label, children: [] });
  if (category !== 'cyberware') return groupsOf(category).map(leaf);
  return CYBER_PARTS.map((p) => {
    const pieces = groupsOf('cyberware').filter((g) => g.part === p.id);
    return { key: partKey(p.id), label: p.label, children: pieces.length > 1 ? pieces.map(leaf) : [] };
  });
}

export function groupLabel(category: CatalogCategory, key: string): string {
  if (key.startsWith('part:')) return CYBER_PARTS.find((p) => partKey(p.id) === key)?.label ?? key;
  return groupsOf(category).find((g) => g.id === key)?.label ?? key;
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
  sort: (items: PackItem[], category: CatalogCategory) => PackItem[]
): CatalogSection[] {
  if (category === 'all') {
    return CATALOG_CATEGORIES.map((c) => ({
      key: c, category: c, group: null, label: labels[c], role: null,
      items: sort(entries.filter((e) => e.category === c).map((e) => e.item), c)
    })).filter((s) => s.items.length > 0);
  }
  return groupsOf(category).flatMap((g): CatalogSection[] => {
    const mine = entries.filter((e) => e.category === category && e.group === g.id);
    const block = (role: CatalogSection['role'], list: CatalogEntry[]): CatalogSection => ({
      key: `${g.id}${role ?? ''}`, category, group: g.id, label: g.label, role, items: sort(list.map((e) => e.item), category)
    });
    const bases = mine.filter((e) => e.isBase);
    if (!g.bases?.length) return [block(null, mine)];
    return [block('Base', bases), block('Opciones', mine.filter((e) => !e.isBase))];
  }).filter((s) => s.items.length > 0);
}
