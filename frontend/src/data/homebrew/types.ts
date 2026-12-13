// [Claude Code · 2026-12-12] v5.53.0 (plan 37): forma del índice corto de lo homebrew (corgo77Index.ts).
import type { NeedId } from '../cyberwareRequirements';

/** Lo que pide: una pieza base conocida, o cualquiera de una lista de implantes. */
export type HomebrewNeed = { need: NeedId; count: number } | { label: string; ids: string[]; count: number };

export interface HomebrewCyberware {
  id: string;
  name: string;
  type: string;
  install: string;
  humanityLoss: string;
  cost: number;
  page: number;
  /** Zona del cuerpo en la pestaña Cyber. */
  zone: string;
  needs?: HomebrewNeed[];
  /** Cuánto vale como pieza base para otros implantes. */
  provides?: Partial<Record<NeedId, number>>;
}

export interface HomebrewArmorRow { id: string; name: string; cost: number; page: number }
