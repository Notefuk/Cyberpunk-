// [Claude Code · 2026-11-06] v5.13.0 (plan 26): lista de vehículos con filtros, compartida por el Compendium
// (solo lectura, con los genéricos del Core) y el garaje (con botones de compra / Family Motorpool).
// v5.51.0 [Claude Code · 2026-12-11]: solo la usa el garaje. En la Tienda filtra el panel del catálogo, con la misma tarjeta.
import { useMemo, useState, type ReactNode } from 'react';
import type { BlackChromeVehicle } from '../../data/blackChromeVehicles';
import { GearImage } from './GearImage';
import { HomebrewBadge } from '../../components/HomebrewBadge';
import { BOOK_VEHICLE_ROWS, VEHICLE_CLASS_LABEL, type VehicleClass, type VehicleRow } from '../../data/vehicleRows';

type ClassFilter = 'all' | VehicleClass;
type BookFilter = 'all' | 'bc' | 'ir';

/** Tarjeta de un vehículo. La usan la Tienda (solo lectura) y el garaje (con botones). */
export function VehicleCard({ row: r, actions }: { row: VehicleRow; actions?: ReactNode }) {
  return (
    <div className="bg-[#10141f] border border-[#1b2336] p-3 rounded-xs space-y-2 flex flex-col justify-between">
      <div>
        <GearImage id={r.id} className="w-full aspect-video mb-2" />
        <div className="flex items-start justify-between gap-2">
          <span className="font-tech text-xs font-bold text-white uppercase">{r.name}</span>
          <span className="shrink-0 text-[9px] font-mono-code px-1.5 py-0.5 rounded-xs bg-[#1a2030] text-[#38bdf8] font-bold">
            {VEHICLE_CLASS_LABEL[r.vehicleClass]}
          </span>
        </div>
        <div className="text-[10px] font-mono-code text-[#64748b]">
          {r.company}{r.book !== 'core' ? ` • ${r.baseType}` : ''}{r.homebrew ? '' : ` • ${r.page}`}
        </div>
        {r.homebrew && <HomebrewBadge page={r.sourcePage} />}
        <span className="text-[10px] font-mono-code text-[#f59e0b] block mt-0.5">
          {r.notForSale ? `${r.iconic ? '' : 'Sin precio. '}${r.priceNote ?? ''}` : `${r.cost.toLocaleString()} €$ • ${r.costTier}`}
        </span>
        <div className="text-[10px] font-mono-code text-[#94a3b8] space-y-0.5 mt-1.5">
          <div>
            SDP: <strong className="text-white">{r.sdp}</strong> •{r.sp ? <> SP: <strong className="text-white">{r.sp}</strong> •</> : null} Plazas: <strong className="text-white">{r.seats}</strong> •{' '}
            {r.book !== 'core' ? 'Nomad Access' : ''} <strong className="text-[#f97316]">{r.nomadAccess}</strong>
          </div>
          <div>Velocidad: {r.speed}</div>
          {r.upgrades.length > 0 && <div>Mejoras: <span className="text-white">{r.upgrades.join(' • ')}</span></div>}
          {r.notes.length > 0 && <div>Notas: {r.notes.join(' • ')}</div>}
          {r.booth.length > 0 && <div>Night Market: puesto {r.booth.join(' / ')}</div>}
        </div>
        {r.summary && <p className={`text-[10px] font-mono-code mt-1.5 ${r.homebrew ? 'text-[#94a3b8]' : 'text-[#64748b]'}`}>{r.summary}</p>}
      </div>
      {actions && (
        <div className="flex items-center gap-2 pt-2 border-t border-[#1b2234]">{actions}</div>
      )}
    </div>
  );
}

export function VehicleCatalogList({ renderActions }: {
  /** Botones por vehículo de Black Chrome o Interface RED. */
  renderActions: (veh: BlackChromeVehicle) => ReactNode;
}) {
  const [cls, setCls] = useState<ClassFilter>('all');
  const [book, setBook] = useState<BookFilter>('all');
  const [q, setQ] = useState('');
  // v5.54.0 (plan 37): los homebrew van aparte y arrancan apagados; se bajan al prender el botón. [Claude Code · 2026-12-12]
  const [homebrew, setHomebrew] = useState<VehicleRow[] | null>(null);
  const [homebrewError, setHomebrewError] = useState(false);
  const toggleHomebrew = async () => {
    setHomebrewError(false);
    if (homebrew) return setHomebrew(null);
    try {
      setHomebrew((await import('../../data/homebrew/corgo77VehicleRows')).CORGO77_VEHICLE_ROWS);
    } catch {
      setHomebrewError(true);
    }
  };

  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return (homebrew ?? BOOK_VEHICLE_ROWS).filter((r) =>
      (cls === 'all' || r.vehicleClass === cls) &&
      (homebrew || book === 'all' || r.book === book) &&
      (!needle || `${r.name} ${r.company} ${r.baseType}`.toLowerCase().includes(needle)));
  }, [cls, book, q, homebrew]);

  const chip = (active: boolean) =>
    `px-2 py-0.5 rounded-xs text-[10px] font-tech font-bold uppercase cursor-pointer border ${active ? 'bg-[#38bdf8]/20 border-[#38bdf8] text-[#38bdf8]' : 'bg-[#10141f] border-[#1b2336] text-[#94a3b8] hover:text-white'}`;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscar vehículo..."
          className="bg-[#10141f] border border-[#1b2336] rounded-xs px-2 py-1 text-[11px] font-mono-code text-white w-full sm:w-48"
        />
        {(['all', 'land', 'air', 'sea'] as ClassFilter[]).map((c) => (
          <button key={c} className={chip(cls === c)} onClick={() => setCls(c)}>
            {c === 'all' ? 'Todos' : VEHICLE_CLASS_LABEL[c]}
          </button>
        ))}
        {!homebrew && (['all', 'bc', 'ir'] as BookFilter[]).map((b) => (
          <button key={b} className={chip(book === b)} onClick={() => setBook(b)}>
            {b === 'all' ? 'Todos los libros' : b === 'bc' ? 'Black Chrome' : 'Interface RED'}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={!!homebrew}
          onClick={toggleHomebrew}
          data-testid="garage-homebrew"
          className={`px-2 py-0.5 rounded-xs text-[10px] font-tech font-bold uppercase cursor-pointer border border-dashed border-violet-400 ${homebrew ? 'bg-violet-950/70 text-violet-200' : 'bg-[#10141f] text-[#94a3b8] hover:text-white'}`}
        >
          🧪 Homebrew
        </button>
        <span className="text-[10px] font-mono-code text-[#64748b]">{rows.length} vehículos</span>
      </div>
      {homebrewError && <p role="alert" className="text-xs text-[#f43f5e]">No se pudieron bajar los vehículos homebrew. Revisá la conexión y probá de nuevo.</p>}
      {homebrew && (
        <p className="text-xs text-violet-200 bg-violet-950/40 border border-dashed border-violet-400 rounded-xs p-2">
          <strong>No son oficiales:</strong> son de Corgo's 77 Collection V3. Hablalo con tu GM antes de sumar uno.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {rows.map((r) => (
          <VehicleCard key={r.id} row={r} actions={r.bc ? renderActions(r.bc) : undefined} />
        ))}
      </div>
    </div>
  );
}
