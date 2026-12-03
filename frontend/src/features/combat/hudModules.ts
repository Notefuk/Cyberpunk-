// Módulos del HUD de combate: una sola lista, todo se abre en el medio. [Claude Code · 2026-12-03]
// Reemplaza la bandeja izquierda (leftTray.ts, plan 23) y la derecha.

export const HUD_MODULE_IDS = [
  'inHand', 'rangefinder', 'martialArts', 'telemetry',
  'vitals', 'armor', 'injuries', 'cyberware',
  'luck', 'arsenalBelt', 'consumables', 'roleAbility', 'quickhacks2077'
] as const;
export type HudModuleId = (typeof HUD_MODULE_IDS)[number];

export const HUD_MODULE_LABELS: Record<HudModuleId, string> = {
  inHand: 'Armas en mano',
  rangefinder: 'Distancia',
  martialArts: 'Artes marciales',
  telemetry: 'Tiradas',
  vitals: 'Vida',
  armor: 'Armadura',
  injuries: 'Heridas',
  cyberware: 'Cyberware',
  luck: 'Suerte',
  arsenalBelt: 'Arsenal',
  consumables: 'Drogas activas',
  roleAbility: 'Rol',
  quickhacks2077: 'Quickhacks'
};

/** Nombres cortos para la barra del celular. */
export const HUD_MODULE_SHORT: Partial<Record<HudModuleId, string>> = { inHand: 'Armas', martialArts: 'Artes', consumables: 'Drogas' };

export const HUD_MODULE_GROUPS: Array<{ title: string; ids: HudModuleId[] }> = [
  { title: 'Pelear', ids: ['inHand', 'rangefinder', 'martialArts', 'telemetry'] },
  { title: 'Mi cuerpo', ids: ['vitals', 'armor', 'injuries', 'cyberware'] },
  { title: 'Recursos', ids: ['luck', 'arsenalBelt', 'consumables', 'roleAbility', 'quickhacks2077'] }
];

export interface HudLayout {
  /** Siempre a la vista, en este orden. */
  pinned: HudModuleId[];
  /** El que se abrió sin fijar: se reemplaza al abrir otro. */
  open: HudModuleId | null;
  /** No aparecen en la lista. */
  hidden: HudModuleId[];
}

export const DEFAULT_HUD_LAYOUT: HudLayout = { pinned: ['rangefinder', 'inHand', 'telemetry'], open: null, hidden: [] };

export const isVisible = (l: HudLayout, id: HudModuleId) => l.open === id || l.pinned.includes(id);

/** Tocar un módulo en la lista. Lo fijado queda como está; Tiradas tiene su propio lugar y siempre va fijada. */
export function pressModule(l: HudLayout, id: HudModuleId): HudLayout {
  if (l.pinned.includes(id)) return l;
  if (id === 'telemetry') return { ...l, pinned: [...l.pinned, id] };
  return { ...l, open: l.open === id ? null : id };
}

export function togglePin(l: HudLayout, id: HudModuleId): HudLayout {
  if (!l.pinned.includes(id)) return { ...l, pinned: [...l.pinned, id], open: l.open === id ? null : l.open };
  // Al soltarlo sigue abierto, en el lugar del que no está fijado.
  return { ...l, pinned: l.pinned.filter((x) => x !== id), open: id === 'telemetry' ? l.open : id };
}

export function closeModule(l: HudLayout, id: HudModuleId): HudLayout {
  return { ...l, pinned: l.pinned.filter((x) => x !== id), open: l.open === id ? null : l.open };
}

export function toggleHidden(l: HudLayout, id: HudModuleId): HudLayout {
  if (l.hidden.includes(id)) return { ...l, hidden: l.hidden.filter((x) => x !== id) };
  return { ...closeModule(l, id), hidden: [...l.hidden, id] };
}

/** Pone un módulo fijado en el lugar de otro. */
export function movePinned(l: HudLayout, id: HudModuleId, target: HudModuleId): HudLayout {
  const from = l.pinned.indexOf(id);
  const to = l.pinned.indexOf(target);
  if (from === -1 || to === -1 || from === to) return l;
  const pinned = [...l.pinned];
  pinned.splice(from, 1);
  pinned.splice(to, 0, id);
  return { ...l, pinned };
}

const STORAGE_KEY = 'cpr_combat_modules_v1';

export function parseLayout(raw: string | null): HudLayout {
  try {
    const p = raw ? JSON.parse(raw) : null;
    if (!p || !Array.isArray(p.pinned)) return DEFAULT_HUD_LAYOUT;
    const ids = (v: unknown): HudModuleId[] => (Array.isArray(v) ? HUD_MODULE_IDS.filter((id) => v.includes(id)).sort((a, b) => v.indexOf(a) - v.indexOf(b)) : []);
    const hidden = ids(p.hidden);
    const pinned = ids(p.pinned).filter((id) => !hidden.includes(id));
    const [open = null] = ids([p.open]).filter((id) => !hidden.includes(id) && !pinned.includes(id));
    return { pinned, open, hidden };
  } catch {
    return DEFAULT_HUD_LAYOUT;
  }
}

export function loadLayout(): HudLayout {
  try {
    return parseLayout(localStorage.getItem(STORAGE_KEY));
  } catch {
    return DEFAULT_HUD_LAYOUT;
  }
}

export function saveLayout(l: HudLayout): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(l));
  } catch {
    // Sin localStorage, el acomodo vale solo para esta sesión.
  }
}
