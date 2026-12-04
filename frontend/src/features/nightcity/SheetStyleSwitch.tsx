import { useUiLayoutStore, type SheetStyle } from '../../store/uiLayoutStore';

const OPTIONS: Array<[SheetStyle, string]> = [['classic', 'Clásica'], ['nightcity', 'Night City']];

/** Pasa toda la app de una versión visual a la otra. Se recuerda en este navegador. [Claude Code · 2026-12-04] */
export function SheetStyleSwitch() {
  const style = useUiLayoutStore((s) => s.sheetStyle);
  const setStyle = useUiLayoutStore((s) => s.setSheetStyle);
  return (
    <div role="group" aria-label="Versión visual" className="flex items-center justify-end gap-2 mb-3 max-w-7xl mx-auto">
      {import.meta.env.DEV && window.self === window.top && <a href="/comparar" target="_blank" rel="noreferrer" className="mr-auto text-sm underline text-[#cbd5e1]">Ver antes y después</a>}
      <span className="text-xs text-[#94a3b8]">Versión</span>
      {OPTIONS.map(([id, label]) => (
        <button
          key={id}
          type="button"
          aria-pressed={style === id}
          onClick={() => setStyle(id)}
          className={`px-3 min-h-9 font-tech text-sm font-bold border cursor-pointer ${style === id ? 'bg-white text-black border-white' : 'text-[#cbd5e1] border-[#2b334a] hover:border-white'}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
