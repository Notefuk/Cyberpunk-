// [Claude Code · 2026-12-11] v5.51.1: ciberware que solo existe en las fichas de los Folios de CEMK
// (CEMK Edgerunners Character Folios). Los Folios dan nombre y efecto, pero no precio ni Humanity Loss, así que no se vende.
// Sigue en el pack: lo usan esas fichas y las de quien ya lo tenga instalado.
export const FOLIO_ONLY_CYBERWARE: ReadonlySet<string> = new Set([
  'cw-cemk-kiroshi', // Cybereye x2 + Low Light / Infrared / UV
  'cw-cemk-maven-optic', // lo fabricó Maven: no tiene versión a la venta
  'cw-cemk-paraline-deck', // Cyberdeck Port + un cyberdeck, al precio de los comunes (CEMK p.36)
  'cw-cemk-smartlink', // Subdermal Grip del Core
  'cw-cemk-voice-analyzer', // Voice Stress Analyzer del Core
  'cw-cemk-audiovox', // AudioVox del Core
  'cw-cemk-grafted-muscle', // Grafted Muscle and Bone Lace del Core
  'cw-cemk-fashion-upgrades' // Light Tattoo con TechHair o EMP Threading, del Core
]);

/** Se puede ofrecer en una tienda. */
export const isForSale = (item: { id: string }): boolean => !FOLIO_ONLY_CYBERWARE.has(item.id);
