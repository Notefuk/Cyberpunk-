// [Claude Code · 2026-12-11] v5.51.0 (plan 36): qué pieza base pide cada ciberware. Solo informa: la Tienda no bloquea la compra.
// Fuentes: Core pp.358-367, CEMK pp.34-36, Black Chrome pp.17-26 y 52-54, Must Have Cyberware Deals,
// The 12 Days of Cybermas, Hornet's Pharmacy, Going Quiet e Interface RED Vol. 2, 4 y 5.
import { CATALOG_GROUPS, type CatalogGroup } from './catalogGroups';
import type { HomebrewNeed } from './homebrew/types';

export type NeedId =
  | 'neural' | 'neuroport' | 'deckPort' | 'armDeck' | 'chipSocket' | 'chyron' | 'eye' | 'audio' | 'arm' | 'limb' | 'fingerHand'
  | 'leg' | 'muscle' | 'skinArmor' | 'biomonitor';

export interface CyberRequirement {
  needs: HomebrewNeed[];
  body?: number;
  fbcOnly?: boolean;
  note?: string;
}

/** Pieza base: cómo se llama y qué ítems la cubren (con cuántas vale cada uno). */
export const NEEDS: Record<NeedId, { label: string; from: Record<string, number> }> = {
  neural: { label: 'Neural Link', from: { 'neuralware-processor': 1, 'cw-cemk-neuroport': 1 } },
  neuroport: { label: 'Neuroport', from: { 'cw-cemk-neuroport': 1 } },
  deckPort: { label: 'Neuroport Cyberdeck Port', from: { 'cw-cemk-cyberdeck-port': 1, 'cw-cemk-paraline-deck': 1 } },
  armDeck: { label: 'Cyberdeck en el Cyberarm', from: { 'cyberdeck-arm': 1 } },
  // El Neuroport trae dos Chipware Sockets, Chyron y Biomonitor (CEMK p.36).
  chipSocket: { label: 'Chipware Socket', from: { 'chipware-socket': 1, 'budget-chipware-socket': 1, 'cw-cemk-neuroport': 2 } },
  chyron: { label: 'Chyron', from: { chyron: 1, 'sponsored-cybereye': 1, 'cw-cemk-neuroport': 1 } },
  // MonoVision reemplaza los dos ojos y sus opciones cuentan como par. Kiroshi Starlight y Maven son de fichas de Folio.
  eye: {
    label: 'Cybereye',
    from: { cybereye: 1, 'sponsored-cybereye': 1, 'cw-cemk-kiroshi': 2, 'cw-cemk-maven-optic': 1, 'cyclops-international-bug-eye': 1, 'kiroshi-monovision': 2 }
  },
  audio: { label: 'Cyberaudio Suite', from: { 'cyberaudio-suite': 1, 'discount-cyberaudio': 1 } },
  // El brazo Arc-Thrower no tiene slots, así que no sirve para opciones.
  arm: { label: 'Cyberarm', from: { cyberarm: 1, 'neo-soviet-cyberarm': 1 } },
  leg: { label: 'Cyberleg', from: { cyberleg: 1, 'wyzard-technologies-romanova-cyberlegs': 2, 'ir5-rocklin-augmentics-skydrivers': 2 } },
  limb: {
    label: 'Cyberarm o Cyberleg',
    from: { cyberarm: 1, 'neo-soviet-cyberarm': 1, cyberleg: 1, 'wyzard-technologies-romanova-cyberlegs': 2, 'ir5-rocklin-augmentics-skydrivers': 2 }
  },
  fingerHand: { label: 'Modular Finger Cyberhand', from: { 'modular-finger-hand': 1, 'dynalar-modular-finger-enthusiast-cyberhand': 1 } },
  muscle: { label: 'Grafted Muscle and Bone Lace', from: { 'grafted-muscle-bone-lace': 1, 'cw-cemk-grafted-muscle': 1 } },
  skinArmor: { label: 'Skin Weave o Subdermal Armor', from: { 'skin-weave': 1, 'subdermal-armor': 1 } },
  biomonitor: { label: 'Biomonitor', from: { biomonitor: 1, 'cw-cemk-neuroport': 1 } }
};

const one = (need: NeedId, count = 1): CyberRequirement => ({ needs: [{ need, count }] });

/** Opciones de un grupo: todo menos sus piezas base. */
const optionsOf = (groupId: string): string[] => {
  const g = (CATALOG_GROUPS.cyberware as readonly CatalogGroup[]).find((x) => x.id === groupId);
  return g ? g.ids.filter((id) => !g.bases?.includes(id)) : [];
};
const each = (ids: string[], req: CyberRequirement): Record<string, CyberRequirement> => Object.fromEntries(ids.map((id) => [id, req]));

const BC_FRAME: CyberRequirement = { needs: [{ need: 'muscle', count: 2 }], body: 8, note: 'Eso es para instalarlo interno. Externo usa dos Interface Plugs.' };

export const CYBERWARE_REQUIREMENTS: Record<string, CyberRequirement> = {
  ...each([...optionsOf('neural'), ...optionsOf('speedware'), 'chipware-socket', 'budget-chipware-socket'], one('neural')),
  ...each(['subdermal-grip', 'combat-tail', 'mood-eye', 'raven-microcybernetics-microwaldo'], one('neural')),
  ...each(optionsOf('chipware'), one('chipSocket')),
  'gq-translation-chip': { needs: [{ need: 'chipSocket', count: 1 }, { need: 'chyron', count: 1 }] },
  ...each(['cw-cemk-cyberdeck-port', 'cw-cemk-self-ice'], one('neuroport')),
  'cw-cemk-ex-disk': one('deckPort'),
  ...each(optionsOf('cybereye'), one('eye')),
  ...each(['anti-dazzle', 'image-enhance', 'low-light-infrared-uv', 'virtuality-optics'], one('eye', 2)),
  ...each([...optionsOf('cyberaudio'), 'sensor-array'], one('audio')),
  ...each([...optionsOf('cyberarm'), 'grapple-hand'], one('arm')),
  'integrated-cyberdeck-upgrade': one('armDeck'),
  ...each(optionsOf('fingers'), one('fingerHand')),
  ...each(['grip-foot', 'jump-booster', 'skate-foot', 'web-foot'], one('leg', 2)),
  ...each([...optionsOf('coverings'), ...optionsOf('reinforced')], one('limb')),
  'linear-frame-sigma': { needs: [{ need: 'muscle', count: 1 }], body: 6 },
  'linear-frame-beta': { needs: [{ need: 'muscle', count: 2 }], body: 8 },
  ...each(['linear-frame-fuma-kotaro', 'linear-frame-lf-001-swat', 'linear-frame-vermilion'], BC_FRAME),
  'trauma-nanomatrix': one('skinArmor'),
  ...each(['heuristic-health-monitor', 'appetite-controller'], one('biomonitor')),
  ...each(['ir5-zetatech-cyberconductor-integrated', 'ir5-fbc-chameleon-coating'], { needs: [], fbcOnly: true })
};
