import { useState, type ReactNode } from 'react';
import { Eye, EyeOff, Pin } from 'lucide-react';
import { ModuleIcon } from './moduleIcons';
import { HUD_MODULE_GROUPS, HUD_MODULE_LABELS, HUD_MODULE_SHORT, isVisible, type HudLayout, type HudModuleId } from './hudModules';

export interface ModuleValue {
  text: string;
  tone?: 'bad' | 'warn';
  title?: string;
}

interface ModuleListProps {
  layout: HudLayout;
  values: Record<HudModuleId, ModuleValue>;
  editing: boolean;
  onPress: (id: HudModuleId) => void;
  onToggleHidden: (id: HudModuleId) => void;
  children?: ReactNode;
}

const TONE = { bad: 'text-[#ef4444] font-bold', warn: 'text-[#f59e0b] font-bold' };

/** Lista de módulos con su dato. En pantallas anchas va al costado; en el resto, barra deslizable. [Claude Code · 2026-12-03] */
export function ModuleList({ layout, values, editing, onPress, onToggleHidden, children }: ModuleListProps) {
  // Solo en pantallas angostas: la barra se desliza, o muestra todo en varios renglones.
  const [showAll, setShowAll] = useState(false);
  return (
    <nav
      aria-label="Módulos de combate"
      className={`sticky top-[53px] md:top-[var(--hud-h,57px)] xl:top-[calc(var(--hud-h,57px)+12px)] z-30 xl:z-auto min-w-0 max-xl:-mx-4 max-xl:px-4 max-xl:py-2 max-xl:bg-[#0a0b0e] max-xl:border-b border-[#232736] flex xl:block gap-1.5 ${showAll || editing ? 'flex-wrap' : 'max-xl:overflow-x-auto'} [scrollbar-width:none] xl:max-h-[calc(100vh-var(--hud-h,57px)-24px)] xl:overflow-y-auto`}
    >
      <button
        type="button"
        onClick={() => setShowAll((v) => !v)}
        aria-expanded={showAll}
        className="xl:hidden shrink-0 max-xl:sticky max-xl:left-0 z-10 px-3 text-sm font-bold text-white bg-[#1a1d28] border border-[#262c3e] rounded-xs cursor-pointer"
      >
        {showAll ? 'Menos' : 'Todos'}
      </button>
      {HUD_MODULE_GROUPS.map((g) => (
        <section key={g.title} className="contents xl:block xl:mb-3">
          <h3 className="max-xl:hidden m-0 px-3 pb-1 text-xs font-bold text-[#94a3b8]">{g.title}</h3>
          {g.ids
            .filter((id) => editing || !layout.hidden.includes(id))
            .map((id) => {
              const on = isVisible(layout, id);
              const v = values[id];
              const hidden = layout.hidden.includes(id);
              return (
                <div key={id} className="flex items-stretch shrink-0">
                  <button
                    type="button"
                    onClick={() => { onPress(id); setShowAll(false); }}
                    disabled={hidden}
                    aria-pressed={on}
                    title={v.title}
                    className={`flex-1 min-w-0 flex items-center gap-x-2 px-2 py-1 text-left text-sm whitespace-nowrap rounded-xs cursor-pointer border disabled:opacity-40 disabled:cursor-default ${
                      on ? 'bg-[#1a1d28] border-[#38bdf8] text-white' : 'border-[#262c3e] xl:border-transparent text-[#cbd5e1] hover:bg-[#161924] hover:text-white'
                    }`}
                  >
                    <ModuleIcon id={id} />
                    <span className="flex-1 min-w-0 flex max-xl:flex-col xl:items-center gap-x-2">
                    <span className="flex items-center gap-1.5">
                      <span className="max-xl:hidden">{HUD_MODULE_LABELS[id]}</span>
                      <span className="xl:hidden">{HUD_MODULE_SHORT[id] ?? HUD_MODULE_LABELS[id]}</span>
                      {layout.pinned.includes(id) && <Pin className="max-xl:hidden w-3 h-3 text-[#94a3b8]" aria-label="Fijado" />}
                    </span>
                    <span className={`xl:ml-auto max-xl:text-xs truncate tabular-nums ${v.tone ? TONE[v.tone] : 'text-[#94a3b8]'}`}>{v.text}</span>
                    </span>
                  </button>
                  {editing && (
                    <button
                      type="button"
                      onClick={() => onToggleHidden(id)}
                      aria-label={`${hidden ? 'Mostrar' : 'Ocultar'} ${HUD_MODULE_LABELS[id]} en la lista`}
                      className="p-2 text-[#94a3b8] hover:text-white cursor-pointer"
                    >
                      {hidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  )}
                </div>
              );
            })}
        </section>
      ))}
      {children}
    </nav>
  );
}
