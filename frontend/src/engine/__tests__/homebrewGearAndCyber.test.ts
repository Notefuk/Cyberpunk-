// [Claude Code · 2026-12-12] v5.53.0 (plan 37): armaduras, ciberware y FBC de Corgo's 77 en la ficha.
import { beforeEach, describe, expect, it } from 'vitest';
import official from '../../data/core-rules.cprpack.json';
import pack from '../../data/homebrew/corgo77.json';
import { CORGO77_FBC_BODIES } from '../../data/homebrew/corgo77Fbc';
import { HOMEBREW_ARMOR, HOMEBREW_CYBERWARE } from '../../data/homebrew/corgo77Index';
import { FBC_13_BODIES } from '../../data/goingMetalFbcData';
import { armorIdFromName } from '../../features/compendium/GearImage';
import { ZONE_CONFIGS, itemMatchesZone, parseHumanityLoss, type AnatomicalZoneKey, type CyberwareItemData } from '../../features/cyberware/ripperdocZones';
import { isKnownCyberwareId, runMigrations } from '../../store/persistence';
import { useCharacterStore } from '../../store/useCharacterStore';
import type { ArmorItem } from '../../types/cyberpunk';
import { calculateTherapyMaxHumanity } from '../characterEngine';
import { cyberwareNotices } from '../cyberwareNeeds';
import { durabilityItems } from '../durabilityItems';
import { fbcPackageTherapyReduction, findFbcBody } from '../fbcTherapy';

const cyber = (id: string) => pack.cyberware.find((c) => c.id === id)!;
const char = () => useCharacterStore.getState().getActiveCharacter();

beforeEach(() => {
  useCharacterStore.setState((s) => ({
    characters: s.characters.map((c) => (c.id === s.activeCharacterId
      ? { ...c, eurodollars: 20000, installedCyberwareIds: [], currentHumanity: 60, stats: { ...c.stats, EMP: 6 }, inventory: [], fbcState: undefined }
      : c))
  }));
});

describe('índice del ciberware homebrew', () => {
  it('coincide con la tienda y cada pieza va en una sola zona del cuerpo', () => {
    expect(HOMEBREW_CYBERWARE.map((c) => c.id)).toEqual(pack.cyberware.map((c) => c.id));
    expect(HOMEBREW_ARMOR.map((a) => a.id)).toEqual(pack.armor.map((a) => a.id));
    const zones = Object.keys(ZONE_CONFIGS) as AnatomicalZoneKey[];
    for (const c of HOMEBREW_CYBERWARE) {
      expect(zones.filter((z) => itemMatchesZone(c as unknown as CyberwareItemData, z)), c.id).toHaveLength(1);
    }
  });

  it('un Enhancement no cuesta Humanity; el resto tira los dados del PDF', () => {
    for (const c of pack.cyberware) expect(c.humanityLoss, c.id).toMatch(/^(0 \(N\/A\)|\d+ \([\dd/+ ]+\))$/);
    expect(pack.cyberware.filter((c) => 'enhancement' in c && c.humanityLoss !== '0 (N/A)')).toEqual([]);
    expect(parseHumanityLoss('7 (4d6/2)', 'average').amount).toBe(7);
    expect(parseHumanityLoss('21 (6d6)', 'average').amount).toBe(21);
    expect(parseHumanityLoss('21 (6d6)', 'roll').rolls).toHaveLength(6);
    expect(parseHumanityLoss('10 (2d6/2 + 2d6)', 'roll').rolls).toHaveLength(4);
    expect(parseHumanityLoss('2 (1d6/2)', 'average').amount).toBe(2);
    expect(parseHumanityLoss('14 (4d6)', 'average').amount).toBe(14);
  });
});

describe('instalar, guardar e importar', () => {
  it('comprar un implante descuenta €$ y Humanity, y sacarlo la devuelve hasta el tope', () => {
    const item = cyber('c77-cw-hausstock-w-arms');
    expect(useCharacterStore.getState().purchaseOrAcquireItem({ item, category: 'cyberware', spendMoney: true }).success).toBe(true);
    expect(char().eurodollars).toBe(15000);
    expect(char().currentHumanity).toBe(39);
    // Borgware: baja 4 el máximo con terapia (Core p.230).
    useCharacterStore.getState().adjustHumanity(100);
    expect(char().currentHumanity).toBe(56);
  });

  it('la ficha guarda el implante al migrar e importar, sin darlo por desconocido', () => {
    expect(HOMEBREW_CYBERWARE.every((c) => isKnownCyberwareId(c.id))).toBe(true);
    expect(isKnownCyberwareId('c77-cw-no-existe')).toBe(false);
    const ids = ['neuralware-processor', 'c77-cw-kerenzikov', 'c77-cw-kerenzikov-boost-system'];
    const { state } = runMigrations({ characters: [{ ...char(), installedCyberwareIds: [...ids, 'ya-no-existe'] }], activeCharacterId: char().id }, 0);
    expect(state.characters[0].installedCyberwareIds).toEqual(ids);
    expect(calculateTherapyMaxHumanity(6, [cyber('c77-cw-kerenzikov'), cyber('c77-cw-kerenzikov-boost-system')])).toBe(58);
  });

  it('el mantenimiento conoce su nombre y su costo', () => {
    useCharacterStore.getState().equipArmorFromCatalog(pack.armor.find((a) => a.name === 'Neo-Kabuto') as unknown as ArmorItem, 'head');
    const items = durabilityItems({ ...char(), installedCyberwareIds: ['c77-cw-mantis-blade'] });
    expect(items.find((i) => i.kind === 'cyberware')).toMatchObject({ name: 'Mantis Blade', cost: 500 });
    expect(items.find((i) => i.name.includes('Neo-Kabuto'))?.cost).toBe(5000);
  });
});

describe('qué pide cada implante', () => {
  const notice = (id: string, installed: string[]) => cyberwareNotices(id, { installedCyberwareIds: installed, stats: { BODY: 6 } });

  it('avisa la pieza que falta, sea oficial u homebrew', () => {
    expect(notice('c77-cw-gorilla-arm', [])).toEqual([{ ok: false, text: 'Pide Cyberarm: te falta' }]);
    expect(notice('c77-cw-gorilla-arm', ['cyberarm'])[0].ok).toBe(true);
    expect(notice('c77-cw-gorilla-arm', ['c77-cw-jinguji-superarm'])[0].ok).toBe(true);
    expect(notice('c77-cw-biodyne-berserker-os', ['c77-cw-berserk'])[0].ok).toBe(true);
    expect(notice('c77-cw-masking-ink', ['light-tattoo', 'light-tattoo'])[0]).toEqual({ ok: false, text: 'Pide 3 Light Tattoo: tenés 2' });
    expect(notice('c77-cw-second-heart', [])).toEqual([]);
  });

  it('una pieza base homebrew sirve para una opción oficial', () => {
    expect(notice('popup-shield', ['c77-cw-jinguji-superarm'])[0].ok).toBe(true);
    expect(notice('popup-shield', ['c77-cw-second-heart'])[0].ok).toBe(false);
  });
});

describe('armadura homebrew', () => {
  it('pone su SP y su penalidad por STAT, y la ficha la reconoce por el nombre', () => {
    const heavy = pack.armor.find((a) => a.name === 'Heavy Flak Armor') as unknown as ArmorItem;
    useCharacterStore.getState().equipArmorFromCatalog(heavy, 'body');
    expect(char().bodyArmor).toMatchObject({ maxSp: 16, penalty: -4, penaltyDex: -5, penaltyMove: -5 });
    expect(armorIdFromName(char().bodyArmor.name)).toBe('c77-armor-heavy-flak-armor');
    expect(armorIdFromName('Flak (Body)')).toBe('flak');
    expect(armorIdFromName("'Nightstalker' Ballistic Mask (Head)")).toBe('c77-armor-nightstalker-ballistic-mask');
    for (const a of official.armor) expect(armorIdFromName(`${a.name} (Body)`).startsWith('c77-'), a.id).toBe(false);
  });
});

describe('Full Body Conversions homebrew', () => {
  it('son 7, aparte de los 13 de Going Metal, y el motor los encuentra', () => {
    expect(CORGO77_FBC_BODIES).toHaveLength(7);
    expect(FBC_13_BODIES.filter((b) => b.homebrew)).toEqual([]);
    expect(findFbcBody('c77-fbc-kawakami')?.name).toBe('Arasaka ZSR-07 Kawakami');
  });

  it('cada pieza con HL baja el máximo de Humanity: 2, o 4 si es borgware', () => {
    expect(fbcPackageTherapyReduction(findFbcBody('c77-fbc-newman')!)).toBe(6);
    // 19 piezas, y 5 cuentan como borgware: C-Link Socket, Integrated Netstation, CyberConductor y los 2 Self-ICE con Firewall Port.
    const sage = findFbcBody('c77-fbc-sage')!;
    expect(fbcPackageTherapyReduction(sage)).toBe(2 * 19 + 2 * 5);
  });
});

describe('lo que sigue solo con contenido oficial', () => {
  it('el creador, los Night Markets y el armador de ACPA no cargan nada homebrew', () => {
    const files = import.meta.glob(['../../features/creator/**/*.{ts,tsx}', '../characterCreation.ts', '../../data/nightMarketTables.ts', '../../data/blackChromeMarkets.ts', '../../data/acpaData.ts', '../../features/sheet/Acpa*.tsx'],
      { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
    expect(Object.keys(files).length).toBeGreaterThan(8);
    expect(Object.entries(files).filter(([, text]) => /homebrew|c77-/i.test(text)).map(([name]) => name)).toEqual([]);
  });
});
