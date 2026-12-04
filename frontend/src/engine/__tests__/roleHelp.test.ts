import { describe, expect, it } from 'vitest';
import { ROLE_HELP, SOLO_HELP } from '../../data/roleHelp';
import { ROLE_RANKS } from '../../data/creation';
import type { RoleRankRoleName } from '../../data/creation/types';
import { isValidSoloAllocation } from '../characterEngine';

// Ayuda de las habilidades de rol. [Claude Code · 2026-12-03]
describe('ayuda de roles', () => {
  const roles = Object.keys(ROLE_RANKS.roles) as RoleRankRoleName[];
  it('cubre los 10 roles, con el nombre de habilidad del libro', () => {
    expect(roles).toHaveLength(10);
    for (const r of roles) expect(ROLE_HELP[r].ability.name).toBe(ROLE_RANKS.roles[r].ability);
  });
  it('cada entrada dice qué hace, cuándo y en qué página', () => {
    for (const r of roles) for (const e of [ROLE_HELP[r].ability, ...ROLE_HELP[r].items]) {
      expect(e.what && e.when, `${r} ${e.name}`).toBeTruthy();
      expect(e.page, `${r} ${e.name}`).toMatch(/^Core pp?\.\d+/);
    }
  });
  it('Combat Awareness: están las seis opciones y sus costos (Core p.146)', () => {
    const empty = { fumbleRecovery: false, damageDeflection: 0, initiativeReaction: 0, precisionAttack: 0, spotWeakness: 0, threatDetection: 0 };
    expect(SOLO_HELP.map((e) => e.key).sort()).toEqual(Object.keys(empty).sort());
    expect(isValidSoloAllocation({ ...empty, precisionAttack: 1 }, 3)).toBe(true);
    expect(isValidSoloAllocation({ ...empty, precisionAttack: 1 }, 2)).toBe(false);
    expect(isValidSoloAllocation({ ...empty, fumbleRecovery: true }, 3)).toBe(false);
  });
});
