// [Claude Code · 2026-12-11] v5.50.0 (plan 36): panel de filtros de la Tienda: tipo, subtipo y PDF, con sus cantidades.
import type { ReactNode } from 'react';
import { PDF_FAMILIES, type PdfFamily } from '../../data/catalogSources';
import { groupTree, type CatalogCategory, type CatalogCounts, type CatalogFilter, type GroupNode } from '../../engine/catalogFilter';

export interface SidebarCategory {
  key: CatalogCategory | 'all';
  label: string;
  icon: ReactNode;
}

const TITLE = 'text-[10px] font-mono-code font-bold uppercase tracking-wider text-[#64748b]';

function Row({ label, count, active, depth = 0, icon, onClick }: {
  label: string; count: number; active: boolean; depth?: number; icon?: ReactNode; onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      style={{ paddingLeft: `${0.5 + depth * 0.85}rem` }}
      className={`w-full flex items-center gap-2 pr-2 py-1 min-h-[40px] lg:min-h-[26px] text-left text-xs rounded-xs border transition-colors cursor-pointer ${
        active
          ? 'bg-[#38bdf8]/20 border-[#38bdf8] text-[#38bdf8] font-bold'
          : `border-transparent hover:bg-[#181b2a] ${count === 0 ? 'text-[#64748b]' : 'text-[#cbd5e1]'}`
      }`}
    >
      {icon}
      <span className="flex-1 min-w-0">{label}</span>
      <span className="text-[10px] font-mono-code tabular-nums text-[#94a3b8]">{count}</span>
    </button>
  );
}

function GroupRows({ nodes, filter, counts, onGroup, depth }: {
  nodes: GroupNode[]; filter: CatalogFilter; counts: CatalogCounts; onGroup: (key: string | null) => void; depth: number;
}) {
  return (
    <>
      {nodes.map((n) => {
        const active = filter.group === n.key;
        const open = active || n.children.some((c) => c.key === filter.group);
        return (
          <div key={n.key}>
            <Row label={n.label} count={counts.group[n.key] ?? 0} active={active} depth={depth} onClick={() => onGroup(active ? null : n.key)} />
            {open && n.children.length > 0 && <GroupRows nodes={n.children} filter={filter} counts={counts} onGroup={onGroup} depth={depth + 1} />}
          </div>
        );
      })}
    </>
  );
}

function FamilyBlock({ family, filter, counts, onPdfs }: {
  family: PdfFamily; filter: CatalogFilter; counts: CatalogCounts; onPdfs: (pdfs: string[]) => void;
}) {
  const titles = family.pdfs.map((p) => p.title);
  const allOn = titles.every((t) => filter.pdfs.includes(t));
  const toggle = (t: string) => onPdfs(filter.pdfs.includes(t) ? filter.pdfs.filter((x) => x !== t) : [...filter.pdfs, t]);
  const toggleFamily = () => onPdfs(allOn ? filter.pdfs.filter((x) => !titles.includes(x)) : [...new Set([...filter.pdfs, ...titles])]);
  return (
    <div className="pt-1 mt-1 border-t border-[#1c2030] first-of-type:border-t-0 first-of-type:mt-0 first-of-type:pt-0">
      {family.pdfs.length > 1 && (
        <div className="flex items-center justify-between gap-2 px-2 pb-0.5">
          <span className="text-[10px] font-mono-code" style={{ color: family.color }}>{family.label}</span>
          <button type="button" onClick={toggleFamily} className="text-[10px] font-mono-code text-[#94a3b8] hover:text-white underline cursor-pointer py-1">
            {allOn ? 'Ninguno' : 'Todos'}
          </button>
        </div>
      )}
      {family.pdfs.map((p) => {
        const on = filter.pdfs.includes(p.title);
        const count = counts.pdfs[p.title] ?? 0;
        return (
          <label
            key={p.title}
            title={p.title}
            className={`flex items-center gap-2 px-2 py-1 min-h-[40px] lg:min-h-[26px] text-xs rounded-xs cursor-pointer hover:bg-[#181b2a] ${
              on ? 'text-white font-bold' : count === 0 ? 'text-[#64748b]' : 'text-[#cbd5e1]'
            }`}
          >
            <input type="checkbox" checked={on} onChange={() => toggle(p.title)} className="shrink-0 w-4 h-4 cursor-pointer" style={{ accentColor: family.color }} />
            <span className="flex-1 min-w-0">{p.short}</span>
            <span className="text-[10px] font-mono-code tabular-nums text-[#94a3b8]">{count}</span>
          </label>
        );
      })}
    </div>
  );
}

export function CatalogSidebar({ categories, filter, counts, open, total, onCategory, onGroup, onPdfs, onClose }: {
  categories: SidebarCategory[];
  filter: CatalogFilter;
  counts: CatalogCounts;
  /** Solo en pantallas chicas; en las grandes está siempre a la vista. */
  open: boolean;
  total: number;
  onCategory: (key: CatalogCategory | 'all') => void;
  onGroup: (key: string | null) => void;
  onPdfs: (pdfs: string[]) => void;
  onClose: () => void;
}) {
  return (
    <aside
      id="catalog-filters"
      aria-label="Filtros de la Tienda"
      className={`${open ? 'block' : 'hidden'} lg:block catalog-sidebar bg-[#12141f] border border-[#262c3e] rounded-xs p-2 mb-3 lg:mb-0`}
    >
      <div className="sm:grid sm:grid-cols-2 sm:gap-3 lg:block">
        <section aria-label="Tipo">
          <h3 className={`${TITLE} px-2 pb-1`}>Tipo</h3>
          {categories.map((c) => {
            const on = filter.category === c.key;
            return (
              <div key={c.key}>
                <Row label={c.label} count={counts.category[c.key] ?? 0} icon={c.icon} active={on && !filter.group} onClick={() => onCategory(c.key)} />
                {on && c.key !== 'all' && <GroupRows nodes={groupTree(c.key)} filter={filter} counts={counts} onGroup={onGroup} depth={1} />}
              </div>
            );
          })}
        </section>
        <section aria-label="PDF" className="mt-3 pt-3 border-t border-[#262c3e] sm:mt-0 sm:pt-0 sm:border-t-0 lg:mt-3 lg:pt-3 lg:border-t">
          <div className="flex items-center justify-between px-2 pb-1">
            <h3 className={TITLE}>PDF</h3>
            {filter.pdfs.length > 0 && (
              <button type="button" onClick={() => onPdfs([])} className="text-[10px] font-mono-code text-[#38bdf8] hover:underline cursor-pointer py-1">
                Ver todos
              </button>
            )}
          </div>
          {PDF_FAMILIES.map((f) => <FamilyBlock key={f.id} family={f} filter={filter} counts={counts} onPdfs={onPdfs} />)}
        </section>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="lg:hidden w-full mt-3 min-h-[44px] rounded-xs border border-[#38bdf8] bg-[#38bdf8]/20 text-[#38bdf8] text-xs font-bold cursor-pointer"
      >
        Ver {total} ítems
      </button>
    </aside>
  );
}
