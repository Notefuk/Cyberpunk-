import React, { useEffect, useRef } from 'react';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useCombatStore } from '../../store/useCombatStore';
import { useCloudState } from '../../sync/cloudState';
import { useActiveTable, chooseEra, chooseFlashOfLuck } from '../../sync/tableSync';
import { calculateMaxHp, calculateSeriouslyWoundedThreshold, getEffectiveBody } from '../../engine/characterEngine';
import { Brain, Coins, Heart, Settings, Shield, Skull, Sparkles, type LucideIcon } from 'lucide-react';
import { Popover } from '../../components/Popover';
import { useUiLayoutStore } from '../../store/uiLayoutStore';
import type { AppThemeId } from '../../types/cyberpunk';

interface TopHudBarProps {
  /** Pestañas: comparten renglón con el encabezado en pantallas anchas. */
  children?: React.ReactNode;
  onOpenStreetLab?: () => void;
}

export const TopHudBar: React.FC<TopHudBarProps> = ({ onOpenStreetLab, children }) => {
  const characters = useCharacterStore((state) => state.characters);
  const activeCharacterId = useCharacterStore((state) => state.activeCharacterId);
  const setActiveCharacter = useCharacterStore((state) => state.setActiveCharacter);
  const getActiveCharacter = useCharacterStore((state) => state.getActiveCharacter);
  // [Claude Code · 2026-10-24] Plan 18: fichas de jugadores que ve el GM (nube).
  const playerOwners = useCloudState((state) => state.playerOwners);

  const era = useCombatStore((state) => state.era);
  // v5.1.0 (plan 19): con mesa activa, la era la fija el GM para toda la mesa. [Claude Code · 2026-10-27]
  const { table: activeTable, isGm: isTableGm } = useActiveTable();
  const eraLocked = !!activeTable && !isTableGm;
  const setEra = (e: '2045' | '2077') => { chooseEra(e); };
  const flashOfLuckEnabled = useCombatStore((state) => state.flashOfLuckEnabled);
  const eraTitle = eraLocked ? `La era la fija el GM de "${activeTable!.name}"` : activeTable ? `Cambia la era de toda la mesa "${activeTable.name}"` : undefined;
  const appTheme = useCharacterStore((state) => state.appTheme);
  const setAppTheme = useCharacterStore((state) => state.setAppTheme);

  const nightCity = useUiLayoutStore((state) => state.sheetStyle) === 'nightcity';

  const activeChar = getActiveCharacter();
  const maxHp = calculateMaxHp(activeChar ? getEffectiveBody(activeChar) : 6, activeChar?.stats?.WILL ?? 6);
  const seriousWoundThresh = calculateSeriouslyWoundedThreshold(maxHp);
  const isSeriouslyWounded = (activeChar?.currentHp ?? 0) < seriousWoundThresh;

  // [Claude Code · 2026-10-24] v5.0.0 (decisión 12): en el celular el encabezado no queda fijo; solo en md+.
  // [Claude Code · 2026-12-03] Retoque visual: encabezado y pestañas van en un renglón. En el celular, el contenedor usa
  // display: contents, así las pestañas siguen fijas arriba y el encabezado no.
  const headerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const sync = () => document.documentElement.style.setProperty('--hud-h', `${Math.round(el.getBoundingClientRect().height)}px`);
    sync();
    window.addEventListener('resize', sync);
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(sync);
    ro?.observe(el);
    return () => {
      window.removeEventListener('resize', sync);
      ro?.disconnect();
    };
  }, []);

  const injuries = activeChar?.activeInjuries?.length ?? 0;
  // Cada dato con su dibujo y color de siempre. En style, así plugins/themeColors.ts no los cambia. [Claude Code · 2026-12-03]
  const stats: Array<{ icon: LucideIcon; iconColor: string; color: string; label: string; title: string; value: string; alert?: boolean; phone?: boolean }> = [
    { icon: Heart, iconColor: '#ef4444', color: '#ffffff', label: 'HP', title: isSeriouslyWounded ? 'Puntos de Vida: herida grave, −2 a todo' : 'Puntos de Vida', value: `${activeChar?.currentHp ?? 0}/${maxHp}`, alert: isSeriouslyWounded, phone: true },
    { icon: Shield, iconColor: '#38bdf8', color: '#38bdf8', label: 'SP', title: 'Blindaje: cabeza / torso', value: `${activeChar?.headArmor?.currentSp ?? 0}/${activeChar?.bodyArmor?.currentSp ?? 0}`, phone: true },
    { icon: Sparkles, iconColor: '#f59e0b', color: '#f59e0b', label: 'LUCK', title: 'Suerte disponible', value: `${activeChar?.currentLuck ?? 0}/${activeChar?.stats?.LUCK ?? 0}` },
    { icon: Brain, iconColor: '#a855f7', color: '#c084fc', label: 'HUM', title: 'Humanidad actual', value: `${activeChar?.currentHumanity ?? 0}` },
    { icon: Coins, iconColor: '#10b981', color: '#10b981', label: '€$', title: 'Eurodólares disponibles', value: (activeChar?.eurodollars ?? 0).toLocaleString('es-AR') }
  ];
  // En Night City, rojo para HP, celeste para lo propio y amarillo para suerte y plata. [Claude Code · 2026-12-04]
  if (nightCity) stats.forEach((s, i) => { s.iconColor = ['#ff5d52', '#5ef6ff', '#ffd34d', '#5ef6ff', '#ffd34d'][i]; s.color = ['#ffe3df', '#5ef6ff', '#ffd34d', '#5ef6ff', '#ffd34d'][i]; });
  const themes: Array<{ id: AppThemeId; label: string; color: string }> = [
    { id: 'edgerunners_2077', label: 'CEMK', color: '#f5e400' },
    { id: 'neo_red', label: 'Neo-Red', color: '#dc2626' },
    { id: 'danger_gal_pink', label: 'Danger Gal', color: '#ff2a85' }
  ];
  const optionClass = (on: boolean) =>
    `flex items-center gap-2 px-3 min-h-9 text-sm rounded-xs border disabled:cursor-not-allowed disabled:opacity-60 ${on ? 'border-white text-white font-bold' : 'border-[#2b334a] text-[#94a3b8] hover:text-white'}`;

  return (
    <div
      ref={headerRef}
      className="contents md:block md:sticky md:top-0 z-50 md:border-b md:border-[#1f222e] md:bg-[#101217]"
    >
      <div className="contents md:flex md:flex-wrap md:items-center md:justify-between md:gap-x-4 max-w-7xl mx-auto md:px-6">
        <header className="flex items-center gap-3 px-4 py-2 md:p-0 md:order-2 md:ml-auto bg-[#101217] md:bg-transparent">
          <select
            value={activeCharacterId}
            onChange={(e) => setActiveCharacter(e.target.value)}
            className="bg-[#0f1016] border border-[#262c3e] text-white font-tech font-bold text-sm rounded-xs px-2 h-9 w-36 sm:w-44 min-w-0 cursor-pointer"
            aria-label="Personaje activo"
            title={`${activeChar?.handle ?? ''}: ${activeChar?.role ?? ''}, rango ${activeChar?.roleRank ?? ''}`}
          >
            {characters.map((c) => (
              <option key={c.id} value={c.id} className="bg-[#121318] text-white">
                {c.handle} ({c.role} {c.roleRank}){playerOwners[c.id] !== undefined ? ` · jugador: ${playerOwners[c.id] || '?'}` : ''}
              </option>
            ))}
          </select>

          <dl className="flex items-center gap-3 m-0" data-testid="hud-stats">
            {stats.map((s) => (
              <div key={s.label} title={s.title} className={s.phone ? '' : 'hidden lg:block'}>
                <dt className="flex items-center gap-1 text-[11px] text-[#94a3b8] leading-none"><s.icon aria-hidden className="w-3 h-3" style={{ color: s.iconColor }} />{s.label}</dt>
                <dd className={`m-0 font-tech font-bold text-base leading-tight whitespace-nowrap ${s.alert ? 'animate-pulse' : ''}`} style={{ color: s.alert ? '#ef4444' : s.color }}>{s.value}</dd>
              </div>
            ))}
            {injuries > 0 && (
              <div title="Heridas críticas activas">
                <dt className="flex items-center gap-1 text-[11px] text-[#ef4444] leading-none"><Skull aria-hidden className="w-3 h-3" />Heridas</dt>
                <dd className="m-0 font-tech font-bold text-base leading-tight text-[#ef4444]">{injuries}</dd>
              </div>
            )}
          </dl>

          <Popover
            wrapperClass="ml-auto"
            ariaLabel="Ajustes"
            title="Ajustes: colores, era y reglas opcionales"
            label={<Settings className="w-5 h-5" />}
            buttonClass="w-9 h-9 flex items-center justify-center rounded-xs border border-[#2c3246] text-[#94a3b8] hover:text-white"
            panelClass="w-72 space-y-4"
          >
            {(close) => (
              <>
                <section>
                  <h2 className="m-0 mb-2 text-sm font-bold text-white">Colores</h2>
                  <div className="flex flex-wrap gap-2">
                    {themes.map((t) => (
                      <button key={t.id} type="button" aria-pressed={appTheme === t.id} onClick={() => setAppTheme(t.id)} className={optionClass(appTheme === t.id)}>
                        <span className="w-3 h-3 rounded-full" style={{ background: t.color }} />
                        {t.label}
                      </button>
                    ))}
                  </div>
                </section>
                <section title={eraTitle}>
                  <h2 className="m-0 mb-2 text-sm font-bold text-white">Era</h2>
                  <div className="flex gap-2">
                    {(['2045', '2077'] as const).map((e) => (
                      <button key={e} type="button" disabled={eraLocked} aria-pressed={era === e} onClick={() => setEra(e)} className={optionClass(era === e)}>
                        {e === '2045' ? '2045 RED' : '2077 CEMK'}
                      </button>
                    ))}
                  </div>
                  {eraTitle && <p className="m-0 mt-1 text-xs text-[#94a3b8]">{eraTitle}</p>}
                </section>
                {/* v5.41.0 (plan 33): Flash of Luck (Going Quiet p.3), regla opcional que prende el GM. [Claude Code · 2026-11-14] */}
                <section>
                  <h2 className="m-0 mb-2 text-sm font-bold text-white">Regla opcional</h2>
                  <button
                    type="button"
                    onClick={() => chooseFlashOfLuck(!flashOfLuckEnabled)}
                    disabled={eraLocked}
                    aria-pressed={flashOfLuckEnabled}
                    data-testid="flash-of-luck-toggle"
                    title={eraLocked ? `Flash of Luck: la prende el GM de "${activeTable!.name}"` : 'Flash of Luck (Going Quiet p.3): regla opcional para gastar Luck en algo que el PJ hizo antes'}
                    className={optionClass(flashOfLuckEnabled)}
                  >
                    Flash of Luck: {flashOfLuckEnabled ? 'prendida' : 'apagada'}
                  </button>
                </section>
                {onOpenStreetLab && (
                  <button type="button" onClick={() => { onOpenStreetLab(); close(); }} className={`${optionClass(false)} w-full`}>
                    Editar o crear personajes
                  </button>
                )}
              </>
            )}
          </Popover>
        </header>
        {children}
      </div>
    </div>
  );
};
