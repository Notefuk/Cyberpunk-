import type { CSSProperties, ReactNode } from 'react';
import { Aperture, Brain, Clover, Dumbbell, Footprints, Hand, HandHeart, Snowflake, Target, Wrench, type LucideIcon } from 'lucide-react';
import { LOCAL_ART, localArtUrl } from '../../components/localArt';
import type { StatKey } from '../../types/cyberpunk';

// Piezas chicas de las pantallas Night City. La distribución sale del módulo "Night City UI" de Foundry; el código es nuestro.
// Los íconos de STAT y el cuerpo son de Cyberpunk 2077: ver components/localArt.ts. Sin ellos, usa los de lucide.
// [Claude Code · 2026-12-04]

const STAT_ICON: Record<StatKey, [string, LucideIcon]> = {
  INT: ['attr-intelligence', Brain],
  REF: ['attr-reflexes', Aperture],
  DEX: ['skill-ninjutsu', Hand],
  TECH: ['attr-tech', Wrench],
  COOL: ['attr-cool', Snowflake],
  WILL: ['skill-coldblood', Target],
  LUCK: ['attr-relic', Clover],
  MOVE: ['skill-athletics', Footprints],
  BODY: ['attr-body', Dumbbell],
  EMP: ['pin-fixer', HandHeart]
};

export function StatIcon({ stat, className = '' }: { stat: StatKey; className?: string }) {
  const [file, Icon] = STAT_ICON[stat];
  return LOCAL_ART
    ? <span aria-hidden className={`nc-ico ${className}`} style={{ '--ico': `url(${localArtUrl('local-night-city', file)})` } as CSSProperties} />
    : <Icon aria-hidden className={className} strokeWidth={1.5} />;
}

/** Barra de la base de una tirada: STAT en gris y nivel de la skill en rojo. */
export function BaseBar({ stat, level }: { stat: number; level: number }) {
  const total = Math.max(18, stat + level);
  return (
    <span className="nc-bar" aria-hidden>
      {Array.from({ length: total }, (_, i) => <i key={i} className={i < stat ? 'st' : i < stat + level ? 'lv' : ''} />)}
    </span>
  );
}

export function TopBar({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="nc-top">
      <h2><i className="nc-diamond" />{title}</h2>
      {children}
    </div>
  );
}

export const Fact = ({ label, title, children }: { label: string; title?: string; children: ReactNode }) => (
  <span className="nc-fact" title={title}>{label} <b>{children}</b></span>
);
