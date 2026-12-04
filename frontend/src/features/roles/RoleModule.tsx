// Módulo Rol de Combate, y su versión en Net y rol: las habilidades del rol del personaje, con qué hacen y cuándo se usan.
// Antes mostraba siempre los puntos del Solo. [Claude Code · 2026-12-03]
import { Minus, Plus } from 'lucide-react';
import { HelpTip } from '../../components/HelpTip';
import { ROLE_HELP, ROLES_WITH_RANK_TABLE, SOLO_HELP, type HelpEntry } from '../../data/roleHelp';
import type { RoleRankRoleName } from '../../data/creation/types';
import { isValidSoloAllocation, soloAwarenessPointCost } from '../../engine/characterEngine';
import { getInterfaceRank, getRoleRankInfo, medicalTechLevel, netActionsForInterface, surgeryLevel } from '../../engine/roleRules';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useCombatStore } from '../../store/useCombatStore';
import { useGmModeStore } from '../../store/gmModeStore';
import type { CharacterSheet, SoloCombatAwarenessAllocation } from '../../types/cyberpunk';
import { LawmanPanel } from './LawmanPanel';

const EMPTY_SOLO: SoloCombatAwarenessAllocation = { fumbleRecovery: false, damageDeflection: 0, initiativeReaction: 0, precisionAttack: 0, spotWeakness: 0, threatDetection: 0 };

function HelpBody({ entry }: { entry: HelpEntry }) {
  const rows: Array<[string, string | undefined]> = [
    ['Cuándo', entry.when],
    ['Tirada o costo', entry.how],
    ['Ojo', entry.limit],
    ['En la app', entry.app]
  ];
  return (
    <>
      <span className="block font-tech font-bold text-base text-white">{entry.name}</span>
      <span className="block mt-1">{entry.what}</span>
      {rows.map(([title, text]) => text && (
        <span key={title} className="block mt-2"><b className="text-white">{title}:</b> {text}</span>
      ))}
      <span className="block mt-2 text-xs text-[#94a3b8]">{entry.page}</span>
    </>
  );
}

const Tip = ({ entry, className }: { entry: HelpEntry; className?: string }) => (
  <HelpTip label={<span className="font-bold">{entry.name}</span>} className={className}><HelpBody entry={entry} /></HelpTip>
);

/** Nombre de la habilidad de rol, rango y cuándo se usa. */
function AbilityHeader({ entry, right }: { entry: HelpEntry; right?: string }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Tip entry={entry} className="font-tech text-base text-white" />
        {right && <span className="text-sm font-bold text-white tabular-nums">{right}</span>}
      </div>
      <p className="m-0 mt-1 text-sm text-[#94a3b8]">{entry.when}</p>
    </div>
  );
}

const stepButton = 'w-9 h-9 flex items-center justify-center rounded-xs border border-[#2c3246] bg-[#1a1d28] text-white hover:border-white disabled:opacity-30 disabled:hover:border-[#2c3246] disabled:cursor-not-allowed cursor-pointer';

/** Reparto de Combat Awareness (Core p.146). */
export function SoloPoints() {
  const char = useCharacterStore((s) => s.characters.find((c) => c.id === s.activeCharacterId));
  const update = useCharacterStore((s) => s.updateSoloAllocation);
  if (!char) return null;
  const alloc = { ...EMPTY_SOLO, ...char.soloAllocation };
  const rank = char.roleRank || 0;
  const free = rank - soloAwarenessPointCost(alloc);
  return (
    <div className="@container space-y-3">
      <AbilityHeader entry={ROLE_HELP.Solo.ability} right={`${Math.max(0, free)} de ${rank} puntos libres`} />
      <div className="grid grid-cols-1 @md:grid-cols-2 gap-2">
        {SOLO_HELP.map((entry) => {
          const value = alloc[entry.key];
          const set = (v: number | boolean) => update({ ...alloc, [entry.key]: v });
          const can = (v: number | boolean) => isValidSoloAllocation({ ...alloc, [entry.key]: v }, rank);
          return (
            <div key={entry.key} className={`flex items-center justify-between gap-2 p-2 rounded-xs border ${value ? 'border-[#10b981] bg-[#10b981]/10' : 'border-[#22283c] bg-[#141622]'}`}>
              <Tip entry={entry} className="min-w-0 py-1.5 text-sm text-white" />
              {typeof value === 'boolean' ? (
                <button
                  type="button"
                  aria-pressed={value}
                  disabled={!value && !can(true)}
                  onClick={() => set(!value)}
                  title={!value && !can(true) ? 'Necesitás 4 puntos libres' : undefined}
                  className={`h-9 px-3 rounded-xs border text-sm font-bold disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer ${value ? 'bg-[#10b981] border-[#10b981] text-black' : 'bg-[#1a1d28] border-[#2c3246] text-white hover:border-white'}`}
                >
                  {value ? 'Prendido' : 'Apagado'}
                </button>
              ) : (
                <div className="flex items-center gap-1 shrink-0">
                  <button type="button" aria-label={`Bajar ${entry.name}`} disabled={value <= 0} onClick={() => set(value - 1)} className={stepButton}><Minus className="w-4 h-4" /></button>
                  <span className={`w-8 text-center font-bold tabular-nums ${value ? 'text-[#10b981]' : 'text-[#94a3b8]'}`}>{value ? `${entry.key === 'damageDeflection' ? '−' : '+'}${value}` : 0}</span>
                  <button type="button" aria-label={`Subir ${entry.name}`} disabled={!can(value + 1)} onClick={() => set(value + 1)} title={can(value + 1) ? undefined : 'No te alcanzan los puntos libres, o ya está en el máximo'} className={stepButton}><Plus className="w-4 h-4" /></button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** El dato del personaje para cada habilidad, si lo hay. */
function itemValue(char: CharacterSheet, role: RoleRankRoleName, name: string): string | undefined {
  if (role === 'Tech') {
    const m = char.makerAllocation;
    const v = { 'Field Expertise': m?.field, 'Upgrade Expertise': m?.upgrade, 'Fabrication Expertise': m?.fabrication, 'Invention Expertise': m?.invention }[name];
    return `+${v ?? 0}`;
  }
  if (role === 'Medtech') {
    if (name === 'Surgery') return `nivel ${surgeryLevel(char.medicineAllocation)}`;
    if (name === 'Pharmaceuticals') return `Medical Tech ${medicalTechLevel(char.medicineAllocation)}`;
    if (name === 'Cryosystem Operation') return `${char.medicineAllocation?.cryosystem ?? 0} de 5`;
    return char.medicineAllocation?.knownPharmaceuticals?.includes(name) ? 'lo sabés hacer' : undefined;
  }
  if (role === 'Nomad' && name === 'Vehicle Familiarity') return `+${char.roleRank}`;
  return undefined;
}

/** Habilidades de un rol que no es Solo. Con `rank`, muestra también lo que el personaje tiene en ese rango. */
export function RoleAbilities({ role, rank }: { role: RoleRankRoleName; rank?: number }) {
  const char = useCharacterStore((s) => s.characters.find((c) => c.id === s.activeCharacterId));
  const era = useCombatStore((s) => s.era);
  const help = ROLE_HELP[role];
  const info = rank ? getRoleRankInfo(role, rank, era) : null;
  // El Exec acumula beneficios; en los demás, el último escalón reemplaza al anterior.
  const steps = !info || !ROLES_WITH_RANK_TABLE.includes(role) ? [] : role === 'Exec' ? info.unlocked : info.unlocked.slice(-1);
  const lines = [...steps.flatMap((s) => s.unlocksEs).filter((t) => !t.startsWith('Sin beneficio')), ...(info?.tweaks2077 ?? []).map((t) => `2077: ${t.textEs}`)];
  const right = !rank ? undefined : role === 'Netrunner' && char ? `Rango ${rank} · ${netActionsForInterface(getInterfaceRank(char))} NET Actions` : `Rango ${rank}`;
  return (
    <div className="@container space-y-3">
      <AbilityHeader entry={help.ability} right={right} />
      <div className="grid grid-cols-1 @md:grid-cols-2 gap-2">
        {help.items.map((entry) => {
          const value = rank && char ? itemValue(char, role, entry.name) : undefined;
          return (
            <div key={entry.name} className="flex items-center justify-between gap-2 p-2 rounded-xs border border-[#22283c] bg-[#141622]">
              <Tip entry={entry} className="min-w-0 py-1.5 text-sm text-white" />
              {value && <span className="text-sm font-bold text-[#10b981] text-right">{value}</span>}
            </div>
          );
        })}
      </div>
      {lines.length > 0 && (
        <details className="rounded-xs border border-[#22283c] p-2.5">
          <summary className="text-sm font-bold text-white cursor-pointer">Qué tenés en rango {rank}</summary>
          <ul className="m-0 mt-2 pl-4 list-disc space-y-1.5 text-sm text-[#cbd5e1]">
            {lines.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </details>
      )}
    </div>
  );
}

export function RoleModule() {
  const char = useCharacterStore((s) => s.characters.find((c) => c.id === s.activeCharacterId));
  const gmFreeEdit = useGmModeStore((s) => s.gmFreeEdit);
  if (!char) return null;
  const role = (char.role in ROLE_HELP ? char.role : null) as RoleRankRoleName | null;
  // Si cambió de rol y le quedaron puntos puestos, se tienen que poder sacar.
  const leftover = role !== 'Solo' && soloAwarenessPointCost({ ...EMPTY_SOLO, ...char.soloAllocation }) > 0;
  return (
    <div className="space-y-4">
      {role === 'Solo' && <SoloPoints />}
      {role && role !== 'Solo' && <RoleAbilities role={role} rank={char.roleRank} />}
      {!role && <p className="m-0 text-sm text-[#94a3b8]">El rol "{char.role}" no está en el libro básico, así que no hay reglas para mostrar.</p>}
      {(role === 'Lawman' || gmFreeEdit) && (
        <details open={role === 'Lawman'} className="rounded-xs border border-[#22283c] p-2.5">
          <summary className="text-sm font-bold text-white cursor-pointer">Pedir refuerzos (Backup)</summary>
          <div className="mt-2"><LawmanPanel /></div>
        </details>
      )}
      {(leftover || (gmFreeEdit && role !== 'Solo')) && (
        <details className="rounded-xs border border-[#22283c] p-2.5">
          <summary className="text-sm font-bold text-white cursor-pointer">Puntos de Solo (Combat Awareness)</summary>
          <div className="mt-2"><SoloPoints /></div>
        </details>
      )}
    </div>
  );
}
