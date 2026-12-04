import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { CircleHelp, X } from 'lucide-react';

interface HelpTipProps {
  label: ReactNode;
  className?: string;
  children: ReactNode;
}

const WIDTH = 340;
const GAP = 8;

/** Texto que explica algo: se abre al pasar el mouse, o al tocarlo (y ahí queda). Va en body porque las tarjetas
 *  recortan lo que sobresale. [Claude Code · 2026-12-03] */
export function HelpTip({ label, className = '', children }: HelpTipProps) {
  const [mode, setMode] = useState<'closed' | 'hover' | 'pinned'>('closed');
  const [pos, setPos] = useState<{ left: number; top: number; width: number; maxHeight: number } | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const id = useId();
  const open = mode !== 'closed';

  const hover = (on: boolean) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMode((m) => (m === 'pinned' ? m : on ? 'hover' : 'closed')), on ? 120 : 160);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);

  useLayoutEffect(() => {
    if (!open || !button.current || !panel.current) return setPos(null);
    const r = button.current.getBoundingClientRect();
    const width = Math.min(WIDTH, window.innerWidth - GAP * 2);
    const left = Math.max(GAP, Math.min(r.left, window.innerWidth - width - GAP));
    const below = window.innerHeight - r.bottom - GAP * 2;
    const above = r.top - GAP * 2;
    panel.current.style.width = `${width}px`;
    const height = panel.current.scrollHeight + 2;
    const up = height > below && above > below;
    const maxHeight = up ? above : below;
    setPos({ left, width, maxHeight, top: up ? r.top - GAP - Math.min(height, maxHeight) : r.bottom + GAP });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const inside = (t: EventTarget | null) => t instanceof Node && (panel.current?.contains(t) || button.current?.contains(t));
    const close = () => setMode('closed');
    const onDown = (e: PointerEvent) => { if (!inside(e.target)) close(); };
    // Un resto de scroll no lo cierra; si la página se mueve de verdad, sí.
    const startTop = button.current?.getBoundingClientRect().top ?? 0;
    const onScroll = () => { if (Math.abs((button.current?.getBoundingClientRect().top ?? 0) - startTop) > 40) close(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', close);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-describedby={open ? id : undefined}
        onPointerEnter={(e) => e.pointerType === 'mouse' && hover(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && hover(false)}
        onClick={() => { window.clearTimeout(timer.current); setMode((m) => (m === 'pinned' ? 'closed' : 'pinned')); }}
        className={`inline-flex items-center gap-1.5 text-left cursor-help ${className}`}
      >
        {label}
        <CircleHelp aria-hidden className={`w-4 h-4 shrink-0 ${open ? 'text-white' : 'text-[#94a3b8]'}`} />
      </button>
      {open && createPortal(
        <div
          ref={panel}
          id={id}
          role="tooltip"
          onPointerEnter={() => hover(true)}
          onPointerLeave={(e) => e.pointerType === 'mouse' && hover(false)}
          style={pos ? { left: pos.left, top: pos.top, width: pos.width, maxHeight: pos.maxHeight } : { left: 0, top: 0, visibility: 'hidden' }}
          className="fixed z-[100] overflow-y-auto bg-[#121319] border border-[#3b4259] rounded-sm shadow-2xl p-3.5 text-sm text-[#cbd5e1] leading-snug font-sans"
        >
          {mode === 'pinned' && (
            <button type="button" aria-label="Cerrar" onClick={() => setMode('closed')} className="float-right -mt-1 -mr-1 p-1 text-[#94a3b8] hover:text-white">
              <X className="w-4 h-4" />
            </button>
          )}
          {children}
        </div>,
        document.body
      )}
    </>
  );
}
