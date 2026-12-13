// Imágenes de Corgo's 77. [Claude Code · 2026-12-12] v5.56.0
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import corgo from '../../data/homebrew/corgo77.json';
import vehicles from '../../data/homebrew/corgo77Vehicles.json';
import { CORGO77_FBC_BODIES } from '../../data/homebrew/corgo77Fbc';
import { ENEMIES_CATALOG } from '../../data/enemiesCatalog';
import { ART_CREDITS, CYBER_ART, GEAR_ART, SAME_PIECE, SHARED_ART, WEAPON_ART } from '../../data/homebrew/corgo77Art';
import { homebrewArt } from '../../components/homebrewArt';

const listed = (x: unknown): string[] =>
  Array.isArray(x) ? x.flatMap((i) => (typeof i?.id === 'string' ? [i.id] : [])) : x && typeof x === 'object' ? Object.values(x).flatMap(listed) : [];
const ids = new Set([
  ...listed(corgo), ...listed(vehicles), ...CORGO77_FBC_BODIES.map((b) => b.id), ...ENEMIES_CATALOG.filter((e) => e.homebrew).map((e) => e.id)
]);
const DIR: Record<string, string> = { 'local-corgo77': 'corgo77-images', 'local-cyberware-icons': 'cyberware-icons-2077', 'local-gear-images': 'gear-images', 'local-weapon-images': 'weapon-images' };
const BASE = 'D:/Documentos/CP RED TEST ANTIGRAVITY';

describe("Imágenes de Corgo's 77", () => {
  it('los mapas solo nombran piezas que existen, y una sola vez', () => {
    const keys = [SHARED_ART, CYBER_ART, GEAR_ART, WEAPON_ART].flatMap(Object.keys);
    expect(new Set(keys).size).toBe(keys.length);
    expect([...keys, ...SAME_PIECE, ...Object.keys(ART_CREDITS)].filter((id) => !ids.has(id))).toEqual([]);
    expect(Object.values(SHARED_ART).filter((file) => !ids.has(file) || keys.includes(file))).toEqual([]);
  });

  it('avisa si es aproximada, da el crédito y no toca lo oficial', () => {
    expect(homebrewArt('c77-ara-sake-mama-yuri')).toEqual({ folder: 'local-corgo77', file: 'c77-arasaka-tamayura', note: 'Imagen aproximada: el PDF no dibuja esta pieza' });
    expect(homebrewArt('c77-att-smart-scope')?.note).toBe('Arte: Ben Andrews');
    expect(homebrewArt('c77-cw-berserk')).toEqual({ folder: 'local-cyberware-icons', file: 'BerserkC1', note: undefined });
    expect(homebrewArt('medium-pistol')).toBeUndefined();
  });

  it.skipIf(!existsSync(`${BASE}/corgo77-images`))('toda pieza tiene su archivo en D:', () => {
    expect(ids.size).toBeGreaterThan(870);
    expect([...ids].filter((id) => {
      const art = homebrewArt(id)!;
      return !existsSync(`${BASE}/${DIR[art.folder]}/${art.file}.${art.folder === 'local-corgo77' ? 'webp' : 'png'}`);
    })).toEqual([]);
  });
});
