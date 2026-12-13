// [Claude Code · 2026-12-12] v5.52.0 (plan 37): un solo sello para todo lo homebrew, con el violeta punteado del bestiario (plan 35).
export function HomebrewBadge({ page, short = false }: { page?: number; short?: boolean }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-1 min-w-0" data-testid="homebrew-badge">
      <span
        className="px-1.5 py-0.5 rounded-xs text-[9px] font-mono-code font-bold border border-dashed bg-violet-950/70 text-violet-200 border-violet-400 whitespace-nowrap"
        title="Homebrew: Corgo's 77 Collection V3, de Corgopolis. No es oficial."
      >
        🧪{short ? <span className="sr-only">Homebrew</span> : ' HOMEBREW'}
      </span>
      {page ? <span className="text-[9px] font-mono-code text-[#94a3b8]" title="Página del PDF de Corgo">p.{page}</span> : null}
    </span>
  );
}
