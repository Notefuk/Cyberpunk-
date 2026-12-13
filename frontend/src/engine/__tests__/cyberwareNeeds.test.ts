// [Claude Code · 2026-12-11] v5.51.0 (plan 36): avisos de requisitos de ciberware en la Tienda.
import { describe, expect, it } from 'vitest';
import pack from '../../data/core-rules.cprpack.json';
import { CYBERWARE_REQUIREMENTS, NEEDS } from '../../data/cyberwareRequirements';
import { cyberwareNotices } from '../cyberwareNeeds';

const char = (ids: string[], BODY = 5) => ({ installedCyberwareIds: ids, stats: { BODY } });
const allOk = (id: string, ids: string[], body?: number) => cyberwareNotices(id, char(ids, body)).every((n) => n.ok);

describe('requisitos de ciberware', () => {
  it('cada requisito y cada pieza base existen en el pack', () => {
    const ids = new Set(pack.cyberware.map((c) => c.id));
    const used = [...Object.keys(CYBERWARE_REQUIREMENTS), ...Object.values(NEEDS).flatMap((n) => Object.keys(n.from))];
    expect(used.filter((id) => !ids.has(id))).toEqual([]);
  });

  it('una pieza base no pide nada', () => {
    for (const id of ['cybereye', 'cyberarm', 'cyberleg', 'cyberaudio-suite', 'neuralware-processor', 'cw-cemk-neuroport']) {
      expect(cyberwareNotices(id, char([]))).toEqual([]);
    }
  });

  it('opción de ojo: una, y par cuando el libro lo pide (Core pp.358-367)', () => {
    expect(cyberwareNotices('micro-optics', char([]))).toEqual([{ ok: false, text: 'Pide Cybereye: te falta' }]);
    expect(allOk('micro-optics', ['cybereye'])).toBe(true);
    expect(cyberwareNotices('anti-dazzle', char(['cybereye']))).toEqual([{ ok: false, text: 'Pide 2 Cybereye: tenés 1' }]);
    expect(allOk('anti-dazzle', ['cybereye', 'cybereye'])).toBe(true);
    expect(allOk('anti-dazzle', ['kiroshi-monovision'])).toBe(true);
  });

  it('el Neuroport vale como Neural Link, dos Chipware Sockets, Chyron y Biomonitor (CEMK p.36)', () => {
    for (const id of ['kerenzikov', 'skill-chip', 'gq-translation-chip', 'appetite-controller', 'cw-cemk-self-ice']) {
      expect(allOk(id, ['cw-cemk-neuroport']), id).toBe(true);
    }
    expect(allOk('cw-cemk-self-ice', ['neuralware-processor'])).toBe(false);
  });

  it('Linear Frames: BODY y Grafted Muscle (Core pp.358-367)', () => {
    expect(allOk('linear-frame-sigma', ['grafted-muscle-bone-lace'], 6)).toBe(true);
    expect(allOk('linear-frame-beta', ['grafted-muscle-bone-lace'], 8)).toBe(false);
    expect(allOk('linear-frame-beta', ['grafted-muscle-bone-lace', 'grafted-muscle-bone-lace'], 8)).toBe(true);
  });

  it('con un FBC activo no dice que falta nada', () => {
    expect(cyberwareNotices('micro-optics', { ...char([]), isFbc: true }).every((n) => n.ok)).toBe(true);
    expect(cyberwareNotices('ir5-fbc-chameleon-coating', char([]))[0].ok).toBe(false);
  });
});
