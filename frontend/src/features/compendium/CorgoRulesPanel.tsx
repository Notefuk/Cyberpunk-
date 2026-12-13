// [Claude Code · 2026-12-12] v5.54.0 (plan 37): "Reglas de Corgo", para leer. No cambian ningún cálculo.
import { CORGO_RULES } from '../../data/homebrew/corgo77Rules';

export default function CorgoRulesPanel() {
  return (
    <div className="space-y-2" data-testid="corgo-rules">
      <p className="text-xs leading-relaxed text-[#cbd5e1]">
        Son para leer y decidir con tu mesa: la app no las aplica sola y sus cálculos siguen los libros oficiales.
      </p>
      {CORGO_RULES.map((r) => (
        <details key={r.id} className="bg-[#12141f] border border-[#262c3e] rounded-xs">
          <summary className="min-h-[44px] px-3 py-2.5 cursor-pointer text-sm font-bold text-[#f1f5f9] font-tech">
            {r.title} <span className="text-xs font-normal text-[#94a3b8]">p.{r.pages}</span>
          </summary>
          <div className="px-3 pb-3 space-y-3">
            <ul className="space-y-1.5 list-disc pl-5 text-xs leading-relaxed text-[#cbd5e1]">
              {r.lines.map((l) => <li key={l}>{l}</li>)}
            </ul>
            {r.table && (
              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={`Tabla: ${r.title}`}>
                <table className="w-full text-left text-xs text-[#cbd5e1]">
                  <thead className="text-[#94a3b8] border-b border-[#262c3e]">
                    <tr>{r.table.head.map((h) => <th key={h} scope="col" className="py-1.5 pr-3 font-bold whitespace-nowrap">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {r.table.rows.map((row) => (
                      <tr key={row.join()} className="border-b border-[#1b2234] align-top">
                        {row.map((c, i) => <td key={i} className={`py-1.5 pr-3 ${c.length > 60 ? 'min-w-[16rem]' : ''}`}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
