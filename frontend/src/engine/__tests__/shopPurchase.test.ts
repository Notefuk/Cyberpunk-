// [Claude Code · 2026-12-11] v5.49.3 (plan 36): lo que se compra en la Tienda llega a la ficha.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import pack from '../../data/core-rules.cprpack.json';
import { useCharacterStore } from '../../store/useCharacterStore';
import { CEMK_FOLIO_PREMADE_CHARACTERS } from '../../data/cemkFolioPremadesData';
import { ammoUnitsPerPurchase } from '../ammoUnits';
import type { CharacterSheet, InventoryItem } from '../../types/cyberpunk';

class MemoryStorage {
  private data = new Map<string, string>();
  get length() { return this.data.size; }
  key(i: number) { return [...this.data.keys()][i] ?? null; }
  clear() { this.data.clear(); }
  getItem(k: string) { return this.data.has(k) ? this.data.get(k)! : null; }
  setItem(k: string, v: string) { this.data.set(k, v); }
  removeItem(k: string) { this.data.delete(k); }
}

const STOCK: InventoryItem['category'][] = ['programs', 'ammunition', 'attachments', 'drugs', 'gear'];
const first = (cat: InventoryItem['category']) => (pack[cat] as Array<{ id: string; name: string; cost: number }>)[0];
const active = () => useCharacterStore.getState().getActiveCharacter();

beforeEach(() => {
  vi.stubGlobal('localStorage', new MemoryStorage());
  const sheet: CharacterSheet = { ...structuredClone(CEMK_FOLIO_PREMADE_CHARACTERS[0]), id: 'shop-test', eurodollars: 5000, inventory: [], transactions: [] };
  useCharacterStore.setState({ characters: [sheet], activeCharacterId: 'shop-test' });
});

describe('comprar en la Tienda', () => {
  it.each(STOCK)('%s: cobra, entra al inventario y queda el movimiento', (category) => {
    const item = first(category);
    const res = useCharacterStore.getState().purchaseOrAcquireItem({ item, category, spendMoney: true });
    expect(res.success).toBe(true);
    const c = active();
    expect(c.eurodollars).toBe(5000 - item.cost);
    expect(c.inventory).toHaveLength(1);
    expect(c.inventory![0]).toMatchObject({ catalogId: item.id, category, quantity: category === 'ammunition' ? 10 : 1 });
    expect(c.transactions![0]).toMatchObject({ amount: -item.cost, balanceAfter: 5000 - item.cost });
  });

  it('en modo Loot no cobra', () => {
    useCharacterStore.getState().purchaseOrAcquireItem({ item: first('gear'), category: 'gear', spendMoney: false });
    expect(active().eurodollars).toBe(5000);
    expect(active().inventory).toHaveLength(1);
  });

  it('sin fondos no cambia nada', () => {
    useCharacterStore.setState((s) => ({ characters: s.characters.map((c) => ({ ...c, eurodollars: 1 })) }));
    const res = useCharacterStore.getState().purchaseOrAcquireItem({ item: first('gear'), category: 'gear', spendMoney: true });
    expect(res.success).toBe(false);
    expect(active().eurodollars).toBe(1);
    expect(active().inventory).toHaveLength(0);
  });
});

describe('unidades por compra de munición', () => {
  const units = (id: string) => ammoUnitsPerPurchase(pack.ammunition.find((a) => a.id === id)!);
  it('balas de a 10; granadas y explosivos de a 1 (Core p.344)', () => {
    expect(units('basic-ammo')).toBe(10);
    expect(units('smoke-grenade')).toBe(1);
    expect(units('emp-ammo')).toBe(1);
    expect(units('ir5-c9-charge')).toBe(1);
  });
  it('las cajas de Black Chrome+ p.3 traen 50 y 100', () => {
    expect(units('junk-ammunition')).toBe(50);
    expect(units('small-game-ammunition')).toBe(100);
  });
});
