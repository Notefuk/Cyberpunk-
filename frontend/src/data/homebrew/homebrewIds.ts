// [Claude Code · 2026-12-12] v5.52.0 (plan 37): cómo se reconoce lo homebrew sin cargar su catálogo.
/** `sourceBookTitle` de los ítems de Corgo. */
export const CORGO77_TITLE = "Corgo's 77 Collection V3";

/** Todos los ids de la tienda homebrew empiezan con `c77-` (lo exige scripts/gen_homebrew.py). */
export const isHomebrewId = (id?: string): boolean => !!id?.startsWith('c77-');
