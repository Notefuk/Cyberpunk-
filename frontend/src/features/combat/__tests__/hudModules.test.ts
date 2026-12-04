// [Claude Code · 2026-12-03] Lista única de módulos del HUD de combate.
import { describe, expect, it } from 'vitest';
import { DEFAULT_HUD_LAYOUT as D, HUD_MODULE_GROUPS, HUD_MODULE_IDS, closeModule, movePinned, parseLayout, pressModule, toggleHidden, togglePin } from '../hudModules';

describe('módulos del HUD', () => {
  it('la lista muestra todos los módulos una sola vez', () => {
    expect(HUD_MODULE_GROUPS.flatMap((g) => g.ids).sort()).toEqual([...HUD_MODULE_IDS].sort());
  });

  it('abrir otro reemplaza al que no está fijado; tocarlo de nuevo lo cierra', () => {
    const a = pressModule(D, 'armor');
    expect(a.open).toBe('armor');
    const b = pressModule(a, 'cyberware');
    expect(b).toEqual({ ...D, open: 'cyberware' });
    expect(pressModule(b, 'cyberware').open).toBeNull();
  });

  it('tocar uno fijado no lo cierra', () => {
    expect(pressModule(D, 'inHand')).toBe(D);
  });

  it('fijar, soltar y cerrar', () => {
    const pinned = togglePin(pressModule(D, 'armor'), 'armor');
    expect(pinned.pinned).toContain('armor');
    expect(pinned.open).toBeNull();
    expect(togglePin(pinned, 'armor')).toEqual({ ...D, open: 'armor' });
    expect(closeModule(pinned, 'armor')).toEqual(D);
  });

  it('Tiradas se cierra y se vuelve a abrir fijada', () => {
    const closed = togglePin(D, 'telemetry');
    expect(closed).toEqual({ ...D, pinned: ['rangefinder', 'inHand'] });
    expect(pressModule(closed, 'telemetry').pinned).toContain('telemetry');
  });

  it('ocultar saca el módulo del medio y de la lista', () => {
    const h = toggleHidden(D, 'rangefinder');
    expect(h).toEqual({ pinned: ['inHand', 'telemetry'], open: null, hidden: ['rangefinder'] });
    expect(toggleHidden(h, 'rangefinder').hidden).toEqual([]);
  });

  it('ordena los fijados', () => {
    expect(movePinned(D, 'inHand', 'rangefinder').pinned).toEqual(['inHand', 'rangefinder', 'telemetry']);
    expect(movePinned(D, 'armor', 'rangefinder')).toBe(D);
  });

  it('lee lo guardado y descarta lo que no sirve', () => {
    expect(parseLayout(null)).toEqual(D);
    expect(parseLayout('{roto')).toEqual(D);
    expect(parseLayout(JSON.stringify({ pinned: ['inHand', 'nada', 'rangefinder'], open: 'armor', hidden: ['luck'] }))).toEqual({
      pinned: ['inHand', 'rangefinder'],
      open: 'armor',
      hidden: ['luck']
    });
  });
});
