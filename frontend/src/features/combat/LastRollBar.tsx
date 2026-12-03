import type { RollEntry } from '../../types/cyberpunk';

/** En pantallas angostas, la última tirada queda siempre a la vista abajo. Tocarla lleva al panel Tiradas. [Claude Code · 2026-12-03] */
export function LastRollBar({ entry }: { entry?: RollEntry }) {
  if (!entry) return null;
  const isDamage = entry.type === 'damage';
  const total = isDamage ? entry.finalDamageTotal : entry.totalAttack;
  if (total === undefined) return null;
  const pending = entry.needsExplosionClick;
  let outcome = isDamage ? 'de daño' : '';
  if (pending) outcome = entry.explosionType === 'crit_fail' ? 'Salió 1: tirá otra vez' : 'Salió 10: tirá otra vez';
  else if (entry.isHit !== undefined && entry.targetDv != null) outcome = entry.isHit ? `Pega, DV ${entry.targetDv}` : `Falla, DV ${entry.targetDv}`;
  const tone = pending ? 'text-[#f59e0b]' : entry.isHit === false ? 'text-[#ef4444]' : entry.isHit ? 'text-[#10b981]' : 'text-white';

  return (
    <button
      type="button"
      onClick={() => document.getElementById('hud-tiradas')?.scrollIntoView({ block: 'start', behavior: 'smooth' })}
      className="lg:hidden fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 px-4 py-2 bg-[#121319] border-t border-[#2b334a] text-left"
      aria-live="polite"
    >
      <span className={`font-tech font-bold text-4xl leading-none ${tone}`}>{total}</span>
      <span className="min-w-0">
        <span className="block text-sm text-white truncate">{entry.weaponName}</span>
        <span className={`block text-sm ${tone}`}>{outcome}</span>
      </span>
      <span className="ml-auto text-sm text-[#94a3b8]">Ver</span>
    </button>
  );
}
