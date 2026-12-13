import type {
  CharacterSheet,
  RollEntry,
  WeaponItem,
  AimedShotTarget
} from '../types/cyberpunk';
import {
  calculateWeaponAttackBreakdown,
  getAutofireRulesSummary
} from './characterEngine';

export interface AimedShotOption {
  id: AimedShotTarget;
  label: string;
  shortBadge: string;
  penalty: number;
  forceRof1: boolean;
  benefitTitle: string;
  benefitDescription: string;
  onHitMechanicalRule: string;
}

export const AIMED_SHOT_OPTIONS: Record<AimedShotTarget, AimedShotOption> = {
  none: {
    id: 'none',
    label: 'Tiro Normal (Centro de Masa)',
    shortBadge: 'Centro de Masa',
    penalty: 0,
    forceRof1: false,
    benefitTitle: 'Disparo Estándar',
    benefitDescription: 'Ataque dirigido al torso o centro de masa general sin modificador de puntería. Aplica daño al SP de Cuerpo y cadencia de fuego (ROF) normal.',
    onHitMechanicalRule: 'Abla el SP de Cuerpo en 1 punto si el daño penetra.'
  },
  head: {
    id: 'head',
    label: '🎯 Apuntar a la Cabeza (Headshot)',
    shortBadge: 'Headshot',
    penalty: 8,
    forceRof1: true,
    benefitTitle: 'Daño Penetrante ×2 al HP',
    benefitDescription: 'Todo el daño que atraviese la Armadura de Cabeza (SP) se multiplica ×2 directamente a los Puntos de Vida (HP), además de ablandar 1 punto de SP.',
    onHitMechanicalRule: 'Impacta contra el SP de Cabeza. Daño penetrante × 2 directo a HP + abla 1 SP.'
  },
  leg: {
    id: 'leg',
    label: '🦵 Apuntar a la Pierna (Leg Shot)',
    shortBadge: 'Tiro a la Pierna',
    penalty: 8,
    forceRof1: true,
    benefitTitle: 'Pierna Rota Automática (-4 MOVE)',
    benefitDescription: 'Si al menos 1 punto de daño atraviesa el SP del cuerpo, el objetivo sufre automáticamente la Herida Crítica Pierna Rota (-4 MOVE, mín. 1) además del daño.',
    onHitMechanicalRule: 'Si penetra el SP de Cuerpo, aplica Herida Crítica Pierna Rota (-4 MOVE) sin requerir doble 6.'
  },
  held_item: {
    id: 'held_item',
    label: '✋ Apuntar a Objeto en Mano (Disarm)',
    shortBadge: 'Desarme',
    penalty: 8,
    forceRof1: true,
    benefitTitle: 'Desarme Instantáneo',
    benefitDescription: 'Si al menos 1 punto de daño atraviesa el SP del cuerpo, el objetivo suelta inmediatamente el arma u objeto que sostiene en esa mano (cae al suelo intacto).',
    onHitMechanicalRule: 'Si penetra el SP de Cuerpo, el enemigo suelta el arma u objeto sostenido inmediatamente.'
  }
};

export interface InitialAttackRollOptions {
  targetDv?: number | null;
  distanceLabel?: string;
  luckSpent?: number;
  isAutofire?: boolean;
  weaponInstanceId?: string;
  aimedShotTarget?: AimedShotTarget;
}

export function createInitialAttackRoll(
  character: CharacterSheet,
  weapon: WeaponItem,
  options: InitialAttackRollOptions = {},
  aimedShotTargetParam: AimedShotTarget = 'none',
  opts?: { ignoreCriticalFailure?: boolean }
): RollEntry {
  const {
    targetDv = null,
    distanceLabel = '',
    luckSpent = 0,
    isAutofire = false,
    weaponInstanceId
  } = options;

  const aimedShotTarget = options.aimedShotTarget || aimedShotTargetParam || 'none';
  const aimedConfig = AIMED_SHOT_OPTIONS[aimedShotTarget];
  const aimedPenalty = aimedConfig ? aimedConfig.penalty : 0;

  const effectiveIsAutofire = isAutofire && aimedShotTarget === 'none';
  const breakdown = calculateWeaponAttackBreakdown(character, weapon, effectiveIsAutofire);
  const autofireSummary = getAutofireRulesSummary(weapon);
  const autofireMaxMult = autofireSummary.maxMultiplier;

  // Lanza el primer 1d10
  const d10 = Math.floor(Math.random() * 10) + 1;
  const isCritSuccess = d10 === 10;
  // Core p.146 (Fumble Recovery): el 1 se ignora como fallo crítico (no hay dado de pifia) pero sigue valiendo 1.
  const fumbleIgnored = !!opts?.ignoreCriticalFailure && d10 === 1;
  const isCritFail = d10 === 1 && !fumbleIgnored;

  // Si d10 === 10 o d10 === 1: NO lanzar todavía critDie.
  // needsExplosionClick = true, critDie = null, cálculo provisional.
  const needsExplosionClick = isCritSuccess || isCritFail;
  const explosionType: 'crit_success' | 'crit_fail' | null = isCritSuccess
    ? 'crit_success'
    : isCritFail
    ? 'crit_fail'
    : null;

  const totalPenalty = breakdown.totalPenalty + aimedPenalty;
  const penaltyBreakdown = [...breakdown.penaltyBreakdown];
  if (aimedPenalty > 0 && aimedConfig) {
    penaltyBreakdown.push(`Ataque Apuntado (-${aimedPenalty}): ${aimedConfig.label}`);
  }
  if (fumbleIgnored) {
    penaltyBreakdown.push('Fumble Recovery: se ignora el fallo crítico, el 1 sigue valiendo 1 (Core p.146)');
  }

  const provisionalTotalAttack = breakdown.netBase - aimedPenalty + luckSpent + d10;

  let margin: number | undefined = undefined;
  let isHit: boolean | undefined = undefined;
  let autofireMultiplier: number | undefined = undefined;

  if (targetDv !== null && targetDv !== undefined) {
    margin = provisionalTotalAttack - targetDv;
    isHit = margin > 0;
    if (effectiveIsAutofire) {
      autofireMultiplier = isHit
        ? Math.min(Math.max(1, margin), autofireMaxMult || 1)
        : 0;
    }
  }

  return {
    id: `roll-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    timestamp: new Date().toISOString(),
    type: 'attack',
    weaponInstanceId,
    weaponName: weapon.name,
    damageFormula: weapon.damage,
    distanceLabel,
    d10,
    critDie: null,
    needsExplosionClick,
    explosionType,
    statName: breakdown.statKey,
    statVal: breakdown.statVal,
    skillName: breakdown.skillLabel,
    skillVal: breakdown.skillVal,
    luckSpent,
    penaltiesTotal: totalPenalty,
    penaltyBreakdown,
    totalAttack: provisionalTotalAttack,
    targetDv,
    margin,
    isHit,
    isCritSuccess,
    isCritFail,
    isAutofire: effectiveIsAutofire,
    autofireMaxMult,
    autofireMultiplier,
    damageRolled: false,
    aimedShotTarget,
    aimedShotLabel: aimedShotTarget !== 'none' && aimedConfig ? aimedConfig.label : undefined,
    aimedShotEffectSummary: aimedShotTarget !== 'none' && aimedConfig ? aimedConfig.benefitDescription : undefined
  };
}

export function resolveExplosionSecondDie(entry: RollEntry): RollEntry {
  const critDie = Math.floor(Math.random() * 10) + 1;
  let totalAttack = entry.totalAttack ?? 0;

  if (entry.explosionType === 'crit_success') {
    totalAttack += critDie;
  } else if (entry.explosionType === 'crit_fail') {
    totalAttack -= critDie;
  }

  let margin = entry.margin;
  let isHit = entry.isHit;
  let autofireMultiplier = entry.autofireMultiplier;

  if (entry.targetDv !== null && entry.targetDv !== undefined) {
    margin = totalAttack - entry.targetDv;
    isHit = margin > 0;
    if (entry.isAutofire) {
      if (isHit) {
        autofireMultiplier = Math.min(
          Math.max(1, totalAttack - entry.targetDv),
          entry.autofireMaxMult || 1
        );
      } else {
        autofireMultiplier = 0;
      }
    }
  }

  return {
    ...entry,
    critDie,
    totalAttack,
    margin,
    isHit,
    autofireMultiplier,
    needsExplosionClick: false
  };
}

export function createDamageRoll(
  weaponName: string,
  damageFormula: string,
  isAutofire?: boolean,
  autofireMultiplier?: number,
  weaponInstanceId?: string,
  aimedShotTarget: AimedShotTarget = 'none'
): RollEntry {
  let diceResults: number[] = [];
  let baseDamageTotal = 0;

  if (isAutofire && aimedShotTarget === 'none') {
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    diceResults = [d1, d2];
    const mult = autofireMultiplier && autofireMultiplier > 0 ? autofireMultiplier : 1;
    baseDamageTotal = (d1 + d2) * mult;
  } else {
    const match = (damageFormula || '').match(/^(\d+)d6/i);
    const diceCount = match ? parseInt(match[1], 10) : 1;
    for (let i = 0; i < diceCount; i++) {
      diceResults.push(Math.floor(Math.random() * 6) + 1);
    }
    // v5.52.0 (plan 37): "6d6 menos el más bajo" y "7d6 menos los 2 más bajos", de Corgo's 77. Los dados que se sacan
    // no suman ni cuentan para la Critical Injury. [Claude Code · 2026-12-12]
    const drop = /menos (?:el|los (\d+)) más bajos?/i.exec(damageFormula || '');
    if (drop) diceResults = [...diceResults].sort((a, b) => b - a).slice(0, Math.max(1, diceCount - Number(drop[1] ?? 1)));
    baseDamageTotal = diceResults.reduce((sum, val) => sum + val, 0);
  }

  const sixesCount = diceResults.filter(die => die === 6).length;
  const isCriticalInjuryTrigger = sixesCount >= 2;
  const critBonusDamage = isCriticalInjuryTrigger ? 5 : 0;
  const finalDamageTotal = baseDamageTotal + critBonusDamage;

  const aimedConfig = AIMED_SHOT_OPTIONS[aimedShotTarget];

  return {
    id: `roll-dmg-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
    timestamp: new Date().toISOString(),
    type: 'damage',
    weaponInstanceId,
    weaponName,
    damageFormula,
    isAutofire: !!isAutofire && aimedShotTarget === 'none',
    autofireMultiplier,
    diceResults,
    sixesCount,
    isCriticalInjuryTrigger,
    baseDamageTotal,
    critBonusDamage,
    finalDamageTotal,
    damageRolled: true,
    aimedShotTarget,
    aimedShotLabel: aimedShotTarget !== 'none' && aimedConfig ? aimedConfig.label : undefined,
    aimedShotEffectSummary: aimedShotTarget !== 'none' && aimedConfig ? aimedConfig.benefitDescription : undefined
  };
}

export type IncomingAttackType = 'standard' | 'ap' | 'melee' | 'martial_arts' | 'brawling' | 'direct';

export interface IncomingImpactInput {
  damage: number;
  location: 'shield' | 'body' | 'head';
  attackType: IncomingAttackType;
  isCritical: boolean;
  passExcess: boolean;
  headSp: number;
  bodySp: number;
  shieldSdp: number;
  hasCrackedSkull?: boolean;
  /** v5.43.0 [Claude Code · 2026-11-14]: Monomolecular Edge ignora la armadura de SP menor a 7, antes de dividir (CEMK DLC 02 p.3). */
  ignoreSpBelow7?: boolean;
  /** v5.43.0: Thermal-Bladed saca 1 SP más cuando ablaciona (CEMK DLC 02 p.3). */
  extraAblation?: number;
}

export interface IncomingImpactResult {
  effectiveSp: number;
  penetratingDamage: number;
  spAblation: number;
  hpLoss: number;
  shieldLoss: number;
  newShieldSdp: number;
  excessDamage: number;
  excessEffectiveSp: number;
  excessSpAblation: number;
  excessHpLoss: number;
}

// SP efectivo: las armas Melee y Martial Arts ignoran la mitad del SP (redondeo arriba), Brawling no (Core p. 176).
function getEffectiveSpForAttack(rawSp: number, attackType: IncomingAttackType): number {
  if (attackType === 'direct') return 0;
  if (attackType === 'melee' || attackType === 'martial_arts') return Math.ceil(rawSp / 2);
  return rawSp;
}

// Ablación solo si el daño atraviesa el SP: 1 punto, 2 con Armor-Piercing (Core pp. 186, 345; Errata p. 186).
function getSpAblation(penetrating: number, rawSp: number, attackType: IncomingAttackType): number {
  if (penetrating <= 0 || attackType === 'direct') return 0;
  return attackType === 'ap' ? Math.min(rawSp, 2) : Math.min(rawSp, 1);
}

// Calculadora de impactos recibidos: SP, ablación, cabeza x2 (x3 con Cracked Skull), +5 de crítico
// directo a HP aunque no atraviese el SP (Core pp. 186-188) y escudos/cobertura con su SDP.
export function calculateIncomingImpact(input: IncomingImpactInput): IncomingImpactResult {
  const { damage, location, attackType, isCritical, passExcess, shieldSdp, hasCrackedSkull } = input;
  // v5.43.0: Monomolecular Edge ignora entera la armadura de SP menor a 7 (no la ablaciona); Thermal-Bladed +1 de ablación.
  const ignored = (sp: number) => (input.ignoreSpBelow7 && sp < 7 ? 0 : sp);
  const headSp = ignored(input.headSp);
  const bodySp = ignored(input.bodySp);
  const ablate = (pen: number, sp: number) => {
    const base = getSpAblation(pen, sp, attackType);
    return base > 0 ? Math.min(sp, base + (input.extraAblation ?? 0)) : 0;
  };

  const rawSp = location === 'head' ? headSp : bodySp;
  const effectiveSp = getEffectiveSpForAttack(rawSp, attackType);
  const penetratingDamage = Math.max(0, damage - effectiveSp);
  const spAblation = ablate(penetratingDamage, rawSp);

  let hpLoss = 0;
  if (attackType === 'direct') {
    hpLoss = damage;
  } else if (penetratingDamage > 0) {
    hpLoss = penetratingDamage * (location === 'head' ? (hasCrackedSkull ? 3 : 2) : 1);
  }
  if (isCritical) {
    hpLoss += 5;
  }

  const shieldLoss = location === 'shield' ? Math.min(shieldSdp, damage) : 0;
  const newShieldSdp = location === 'shield' ? Math.max(0, shieldSdp - shieldLoss) : shieldSdp;
  const excessDamage = location === 'shield' && passExcess ? Math.max(0, damage - shieldSdp) : 0;

  const excessEffectiveSp = getEffectiveSpForAttack(bodySp, attackType);
  const excessPenetrating = Math.max(0, excessDamage - excessEffectiveSp);
  const excessSpAblation = ablate(excessPenetrating, bodySp);
  let excessHpLoss = 0;
  if (excessDamage > 0) {
    excessHpLoss = attackType === 'direct' ? excessDamage : excessPenetrating;
    if (isCritical) excessHpLoss += 5;
  }

  return {
    effectiveSp,
    penetratingDamage,
    spAblation,
    hpLoss,
    shieldLoss,
    newShieldSdp,
    excessDamage,
    excessEffectiveSp,
    excessSpAblation,
    excessHpLoss
  };
}

// v5.2.0 (plan 20) [Claude Code · 2026-10-28]: qué hacerle a la ficha con un impacto ya calculado,
// para usarlo igual en el HUD y cuando el GM daña a un PJ. El escudo (SDP) y Damage Deflection quedan afuera:
// `appliedHpLoss` ya viene con la deflexión aplicada.
export interface ImpactEffects {
  ablation: { location: 'head' | 'body'; amount: number } | null;
  hpLoss: number;
  /** Core p. 187: dos o más 6 = Herida Crítica aunque no atraviese el SP. fbcRefund: Going Metal p. 94. */
  critical: { location: 'head' | 'body'; fbcRefund: number } | null;
  /** Core p. 188: Mortally Wounded sufre una Herida Crítica por cada ataque que le hace daño (+1 al Death Save Penalty). */
  mortalCritical: { location: 'head' | 'body' } | null;
}

export function planImpactEffects(
  input: IncomingImpactInput,
  result: IncomingImpactResult,
  appliedHpLoss: number,
  wasMortallyWounded: boolean
): ImpactEffects {
  const location: 'head' | 'body' = input.location === 'head' ? 'head' : 'body';
  let ablation: ImpactEffects['ablation'] = null;
  let hpLoss = 0;
  if (input.location === 'shield') {
    if (result.excessDamage > 0 && input.passExcess) {
      if (result.excessSpAblation > 0) ablation = { location: 'body', amount: result.excessSpAblation };
      hpLoss = Math.max(0, appliedHpLoss);
    }
  } else {
    if (result.spAblation > 0) ablation = { location, amount: result.spAblation };
    hpLoss = Math.max(0, appliedHpLoss);
  }
  const critical = input.isCritical && (input.location !== 'shield' || result.excessDamage > 0)
    ? { location, fbcRefund: input.location !== 'shield' && result.hpLoss > 0 ? Math.min(5, result.hpLoss) : 0 }
    : null;
  const mortalCritical = wasMortallyWounded && input.attackType !== 'direct' && appliedHpLoss > 0 ? { location } : null;
  return { ablation, hpLoss, critical, mortalCritical };
}

// ============================================================================
// Checks de Skill e Interface contra DV (Core p. 130, CEMK p. 5)
// ============================================================================

export interface CheckD10Roll {
  natural: number;
  extra: number;
  value: number;
}

/** 1d10 de un Check: 10 explota (+1d10, sin volver a explotar) y 1 resta 1d10 (CEMK p. 5). */
export function rollCheckD10(rng: () => number = Math.random): CheckD10Roll {
  const roll = () => Math.floor(rng() * 10) + 1;
  const natural = roll();
  if (natural === 10) {
    const extra = roll();
    return { natural, extra, value: 10 + extra };
  }
  if (natural === 1) {
    const extra = roll();
    return { natural, extra, value: 1 - extra };
  }
  return { natural, extra: 0, value: natural };
}

/** Contra un DV hay que superarlo, no igualarlo: "beat (not meet)" (CEMK p. 5). En enfrentadas el empate gana el defensor. */
export function beatsDv(total: number, dv: number): boolean {
  return total > dv;
}
