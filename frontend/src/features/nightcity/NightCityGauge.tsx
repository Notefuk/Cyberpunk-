import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';

export interface GaugeBar {
  value: number;
  /** Hasta dónde se puede llenar: SP entero, o tope de Humanidad con terapia. Lo que falta se ve en rojo. */
  cap: number;
}

interface Props {
  icon: LucideIcon;
  /** Valor con la barra llena. */
  max: number;
  /** Cada cuánto va un corte más grande, y en cuántos segmentos se divide ese tramo. */
  step: number;
  segments: number;
  /** Una barra por columna; con una sola, se dibuja doble. */
  bars: GaugeBar[];
  /** Cartelito de la izquierda. Sin esto, va el valor de la primera barra. */
  leftMark?: number;
  tone: 'hum' | 'sp';
  lines: Array<[string, string]>;
}

/** Barra vertical de los costados de Cyber, como la de capacidad y armadura de los menús de 2077. [Claude Code · 2026-12-04] */
export function NightCityGauge({ icon: Icon, max, step, segments, bars, leftMark, tone, lines }: Props) {
  const pct = (n: number) => `${Math.min(100, Math.max(0, (n / (max || 1)) * 100))}%`;
  const cols = bars.length > 1 ? bars : [bars[0], bars[0]];
  const right = cols[1];
  const left = leftMark ?? cols[0].value;
  return (
    <div className={`nc-gauge ${tone}`} style={{ '--step': `${(step / (max || 1)) * 100}%`, '--n': segments } as CSSProperties}>
      <Icon aria-hidden className="nc-gauge-ico" strokeWidth={1.75} />
      <div className="nc-gauge-track" aria-hidden>
        {cols.map((b, i) => (
          <span key={i} className="nc-gauge-col">
            <i className="lost" style={tone === 'hum' ? { bottom: pct(b.cap), top: 0 } : { bottom: 0, height: pct(b.cap) }} />
            <i className="on" style={{ height: pct(b.value) }} />
          </span>
        ))}
        <span className={`nc-gauge-mark left ${leftMark !== undefined ? 'cap' : ''}`} style={{ bottom: pct(left) }}><b>{left}</b></span>
        <span className="nc-gauge-mark right" style={{ bottom: pct(right.value) }}><b>{right.value}</b></span>
      </div>
      <dl>
        {lines.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </div>
  );
}
