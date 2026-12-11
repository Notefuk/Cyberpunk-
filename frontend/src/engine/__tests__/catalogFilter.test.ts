// [Claude Code · 2026-12-11] v5.50.0 (plan 36): clasificación y filtros de la Tienda.
import { describe, expect, it } from 'vitest';
import pack from '../../data/core-rules.cprpack.json';
import { CATALOG_GROUPS } from '../../data/catalogGroups';
import { FOLIO_ONLY_CYBERWARE, isForSale } from '../../data/folioOnlyCyberware';
import { CATALOG_PDFS } from '../../data/catalogSources';
import {
  CATALOG, CATALOG_CATEGORIES, EMPTY_FILTER, PACK_CATEGORIES, catalogSections, countCatalog, filterCatalog, groupTree, partKey,
  type CatalogCategory, type CatalogFilter
} from '../catalogFilter';

const find = (f: Partial<CatalogFilter>) => filterCatalog({ ...EMPTY_FILTER, ...f });
const LABELS = Object.fromEntries(CATALOG_CATEGORIES.map((c) => [c, c])) as Record<CatalogCategory, string>;
const asIs = <T,>(x: T[]) => x;

describe('clasificación del catálogo', () => {
  it.each(PACK_CATEGORIES)('%s: cada ítem está en un solo subtipo', (cat) => {
    const placed = CATALOG_GROUPS[cat].flatMap((g) => g.ids as string[]);
    expect(new Set(placed).size).toBe(placed.length);
    expect([...placed].sort()).toEqual(pack[cat].map((i) => i.id).filter((id) => isForSale({ id })).sort());
  });

  it('cada ítem tiene un PDF del panel, y cada PDF del panel tiene ítems', () => {
    const known = new Set(CATALOG_PDFS.map((p) => p.title));
    expect(CATALOG.filter((e) => !known.has(e.pdf)).map((e) => e.item.id)).toEqual([]);
    for (const p of CATALOG_PDFS) expect(CATALOG.some((e) => e.pdf === p.title), p.title).toBe(true);
    expect(CATALOG_PDFS).toHaveLength(18);
  });

  it('las piezas base están en su propio grupo', () => {
    for (const g of CATALOG_GROUPS.cyberware) {
      for (const b of (g as { bases?: string[] }).bases ?? []) expect(g.ids as string[]).toContain(b);
    }
  });
});

describe('ciberware de las fichas de los Folios (v5.51.1)', () => {
  it('sigue en el pack, pero no se vende', () => {
    const ids = new Set(pack.cyberware.map((c) => c.id));
    expect([...FOLIO_ONLY_CYBERWARE].filter((id) => !ids.has(id))).toEqual([]);
    expect(CATALOG.filter((e) => FOLIO_ONLY_CYBERWARE.has(e.item.id))).toEqual([]);
  });
});

describe('filtros', () => {
  it('sin filtros da todo el catálogo', () => {
    expect(find({})).toHaveLength(CATALOG.length);
  });

  it('por PDF: uno, varios y con tipo', () => {
    expect(find({ pdfs: ['Cyberpunk: Edgerunners Mission Kit'] })).toHaveLength(27);
    expect(find({ pdfs: ['Black Chrome+', "Hornet's Pharmacy"] })).toHaveLength(24);
    expect(find({ pdfs: ['Interface RED Volume 5'], category: 'weapons' })).toHaveLength(79);
  });

  it('por parte del cuerpo y por pieza', () => {
    const arms = find({ category: 'cyberware', group: partKey('arms') });
    const fingers = find({ category: 'cyberware', group: 'fingers' });
    expect(arms.every((e) => e.part === 'arms')).toBe(true);
    expect(fingers.length).toBeLessThan(arms.length);
    expect(fingers.some((e) => e.item.id === 'lockpick-cyberfinger')).toBe(true);
  });

  it('la búsqueda ignora acentos, pide todas las palabras y mira el subtipo', () => {
    expect(find({ query: 'oidos' }).every((e) => e.part === 'ears')).toBe(true);
    expect(find({ query: 'sniper rifle smart', category: 'weapons' }).length).toBeGreaterThan(0);
    expect(find({ query: 'zzzz' })).toHaveLength(0);
  });

  it('las cantidades dicen lo que da cada opción', () => {
    const f: CatalogFilter = { ...EMPTY_FILTER, category: 'cyberware', group: partKey('eyes'), pdfs: ['Cyberpunk RED Core Rulebook'] };
    const n = countCatalog(f);
    expect(n.category.weapons).toBe(find({ ...f, category: 'weapons', group: null }).length);
    expect(n.group[partKey('ears')]).toBe(find({ ...f, group: partKey('ears') }).length);
    expect(n.pdfs['Black Chrome Tech & Style Guide']).toBe(find({ ...f, pdfs: ['Black Chrome Tech & Style Guide'] }).length);
  });
});

describe('bloques de resultados', () => {
  it('con Todo, uno por tipo', () => {
    expect(catalogSections(CATALOG, 'all', LABELS, asIs).map((s) => s.key)).toEqual(CATALOG_CATEGORIES);
  });

  it('en ciberware, la base va antes que sus opciones', () => {
    const s = catalogSections(find({ category: 'cyberware', group: partKey('eyes') }), 'cyberware', LABELS, asIs);
    expect(s.map((x) => x.role)).toEqual(['Base', 'Opciones']);
    expect(s[0].items.map((i) => i.id)).toContain('cybereye');
    expect(s[1].items.map((i) => i.id)).toContain('anti-dazzle');
  });

  it('no pierde ítems al agrupar', () => {
    for (const c of CATALOG_CATEGORIES) {
      const s = catalogSections(find({ category: c }), c, LABELS, asIs);
      expect(s.reduce((n, x) => n + x.items.length, 0)).toBe(CATALOG.filter((e) => e.category === c).length);
    }
  });

  it('el árbol de ciberware muestra las piezas solo si la parte tiene más de una', () => {
    const tree = groupTree('cyberware');
    expect(tree.find((t) => t.key === partKey('eyes'))!.children).toHaveLength(0);
    expect(tree.find((t) => t.key === partKey('arms'))!.children.map((c) => c.key)).toEqual(['cyberarm', 'hands', 'fingers']);
  });
});

describe('precio, era, vehículos y ACPA (v5.51.0)', () => {
  it('suma los 48 vehículos y las 10 ACPA, todos con grupo', () => {
    expect(find({ category: 'vehicles' })).toHaveLength(48);
    expect(find({ category: 'acpa' })).toHaveLength(10);
    expect(CATALOG.filter((e) => !e.group)).toEqual([]);
    expect(find({ category: 'vehicles', group: 'sea' }).some((e) => e.item.id === 'ei-veh-dinghy')).toBe(true);
    expect(find({ category: 'vehicles', pdfs: ['Interface RED Volume 4'] }).map((e) => e.item.id)).toEqual(['ir-veh-zonda-metrocar']);
  });

  it('precio: categorías del Core p.385 y lo que puedo pagar', () => {
    expect(find({ tiers: ['Premium'], category: 'cyberware' }).every((e) => e.item.cost >= 100 && e.item.cost < 500)).toBe(true);
    expect(find({ budget: 100 }).every((e) => e.item.cost <= 100)).toBe(true);
    expect(find({ budget: 0 }).every((e) => e.item.cost === 0)).toBe(true);
  });

  it('era', () => {
    expect(find({ era: '2045' }).length + find({ era: '2077' }).length).toBe(CATALOG.length);
    expect(find({ era: '2077' })).toHaveLength(27);
  });
});
