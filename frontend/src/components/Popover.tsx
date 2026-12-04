import { useEffect, useRef, useState, type ReactNode } from 'react';

interface PopoverProps {
  label: ReactNode;
  ariaLabel?: string;
  title?: string;
  buttonClass: string;
  panelClass?: string;
  wrapperClass?: string;
  children: (close: () => void) => ReactNode;
}

/** Botón que abre un panel chico. Cierra con Escape, al tocar afuera o al elegir. [Claude Code · 2026-12-03] */
export function Popover({ label, ariaLabel, title, buttonClass, panelClass = '', wrapperClass = '', children }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${wrapperClass}`}>
      <button ref={buttonRef} type="button" aria-expanded={open} aria-label={ariaLabel} title={title} onClick={() => setOpen((v) => !v)} className={buttonClass}>
        {label}
      </button>
      {open && (
        <div className={`absolute right-0 top-full mt-2 z-50 bg-[#121319] border border-[#2b334a] rounded-sm shadow-2xl p-3 ${panelClass}`}>
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}
