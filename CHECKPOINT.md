# CHECKPOINT — Estado de trabajo en curso

> Archivo compartido entre Claude Code y Antigravity. **Léelo primero** al abrir una sesión nueva o después de compactar contexto.
> **Actualízalo** al terminar cada tarea, antes de compactar contexto y antes de cambiar de herramienta.
> Toda actualización va firmada: `[Claude Code · AAAA-MM-DD]` o `[Antigravity · AAAA-MM-DD]`.
> Es corto a propósito. Qué es cada documento: `docs/INDEX.md`. Historia de versiones: `CHANGELOG_AND_ARCHITECTURE.md`. Estado de los planes: `docs/plans/README.md`.
> Protocolo de cowork (firma, inicio y cierre de sesión): `docs/COWORK.md`. Al cerrar sesión se reemplaza la sección **Traspaso**.
> **Regla**: "En curso" lista solo trabajo abierto. Lo terminado sale de acá; queda en el CHANGELOG.

**Mudanza a D** [Claude Code · 2026-12-03]: la carpeta de PDFs pasó de `C:\Users\TeseoHeracles\Documents\` a `D:\Documentos\CP RED TEST ANTIGRAVITY\`. Están los 79 PDFs de `docs/BIBLIOTECA.md`. El repo sigue en `C:\Users\TeseoHeracles\cpr-omni-deck`. Rutas corregidas en scripts, skills y docs (en `main`, PR #106, 9aa7922); los planes aprobados no se tocan y conservan la ruta vieja.

**Última actualización**: [Claude Code · 2026-12-12] v5.55.0 cerrada: plan 37 terminado. v5.49.3 a v5.55.0 commiteadas, sin pushear: falta OK de Giuliano.

**Versión de la app**: v5.49.2 en `main` (ecfdd95), en la beta (gh-pages e30079f) y en Firebase prod. v5.49.3 a v5.51.1 en `claude/plan36-tienda`; v5.52.0 a v5.55.0 en `claude/plan37-homebrew`.

**Plan activo**: ninguno. El 37 (tienda homebrew, `docs/plans/plan37-tienda-homebrew.md`) está terminado en `claude/plan37-homebrew`, que sale de `claude/plan36-tienda`; falta publicarlo. Sigue el tracker de enemigos, con su propio plan. El plan 34 (Night Market Index) está reservado y sin empezar.

## Traspaso
- Cierra: [Claude Code · 2026-12-04]
- Rama: ninguna abierta. `claude/retoque-visual` (PR #107) y `claude/publicar-v5.49.0` (PR #108) ya están unidas; no seguir ahí.
- Visual anterior: etiqueta `visual-anterior-v5.48.0` (9aa7922). Para volver a verla: `git switch -c <rama> visual-anterior-v5.48.0`. El botón "Clásica" de la app es el retoque previo a Night City, no esa versión.
- [Claude Code · 2026-12-05] A medias: nada. Prod sirve `/` y los `.html` con `no-cache` y `/assets/` con un año (`curl -I`, comprobado); la página nueva se ve sin Ctrl+F5. La beta (GitHub Pages) no permite elegir encabezados: guarda 10 minutos, y la recarga automática cubre las pestañas viejas. El emulador de hosting no aplica `headers`.
- Sin probar de la v5.49.1: Mesa con una cuenta de Google iniciada, y los carteles uno por uno.
- Siguiente paso exacto: preguntarle a Giuliano si dibujo las 8 piezas de equipo del Core sin imagen (Computer, Flashlight, Rope, Smart Glasses, Grapple Gun, Lock Picking Set, Audio Recorder, Ear Protectors), como la Techtool. Cómo se hizo: un SVG dentro de `gear-images/DIB-techtool.html`, captura con Edge oculto y fondo transparente, PNG recortado a 320 px con prefijo `DIB-`, y su línea en `SIMILAR` de `GearImage.tsx`.
- Las imágenes viven solo en D (`cyberware-icons-2077`, `weapon-images`, `gear-images`, `night-city-ui-foundry/local`, dentro de `D:/Documentos/CP RED TEST ANTIGRAVITY`). `build` y `build:beta` copian las 437 que la app usa. **Publicar desde otra PC, sin esas carpetas, deja la web sin imágenes**: el build lo avisa.
- Preguntas abiertas para Giuliano:
  - Los 8 dibujos de arriba.
  - Imágenes flojas: Vial of Biotoxin y Vial of Poison (botella de líquido de frenos) y Petrochem SpeedFill (aerosol de pintura).
  - Qué hacer más adelante con el arte de 2077 y de los libros en la web pública ("después vemos el tema").

## En curso (a cargo)
- [Claude Code · 2026-12-12] Plan 37 terminado en `claude/plan37-homebrew`, pusheada: no — falta OK. Falta publicar. Hecho: v5.52.0 (pp.7-54; tienda, sello, filtro del bestiario), v5.53.0 (pp.55-85; armaduras, equipo, drogas, ciberware, 7 FBC), v5.54.0 (pp.86-120 y 154; vehículos, mejoras, garaje y "Reglas de Corgo") y v5.55.0 (pp.122-152; Iconics y "Incluir homebrew" en "Dar ítem"). Los JSON de `data/homebrew-src/corgo77/` se editan a mano; `python -X utf8 scripts/gen_homebrew.py` los valida y genera `frontend/src/data/homebrew/` (`corgo77Index.ts` es el índice corto que usan la ficha, el guardado y Cyber; `corgo77Vehicles.json`, los vehículos de la tienda y el garaje). A mano: `corgo77Fbc.ts` y `corgo77Rules.ts`. `engine/homebrewCatalog.ts` arma dos catálogos: lo que se vende y las Iconics. Desvíos: 56 armas que también están en 2077 usan la imagen que la app ya tenía; son 7 FBC y no 4; el garaje suma un botón de Loot para lo que no tiene precio, porque "Dar ítem" no da vehículos. Sin probar: "Dar ítem" dentro de una mesa online (se probó el panel suelto).
- [Claude Code · 2026-12-11] Plan 36 terminado: v5.49.3 (compras que cobraban sin dar el ítem), v5.50.0 (panel, PDFs, piezas y subtipos), v5.51.0 (precio, era, requisitos, vehículos y ACPA) y v5.51.1 (categorías de precio y 8 piezas de Folio fuera de las tiendas, decidido por Giuliano). Todo en `claude/plan36-tienda`, pusheada: no — falta OK. Falta publicar. Desvíos: las armas exóticas van en su clase y no aparte; en el celular el panel se despliega en la página, no en una ventana; los PDFs están en `data/catalogSources.ts` y los subtipos en `data/catalogGroups.ts`. "Dar ítem" del GM sigue ofreciendo las 8 piezas de Folio.

## Último trabajo terminado
- [Claude Code · 2026-12-04] v5.49.0 y v5.49.1, toda la app al estilo Night City, con imágenes: PR #107 y #108, beta y prod. Detalle en el CHANGELOG. Qué imágenes faltan: `docs/ideas/imagenes-locales.md`. Comparar clásica y Night City en local: http://localhost:5173/comparar. Detalle sin tocar: Precision Attack suma aunque el PJ ya no sea Solo, si le quedaron puntos puestos (`characterEngine.ts`, cerca de la línea 233).
- [Claude Code · 2026-11-25] v5.48.0, plan 35 (drones y robots de Corgo's 77, homebrew con sello): PR #104, beta y prod. Las dudas de transcripción están en `notes` y `doubts` de `corgo77.json`.
- Versiones anteriores: `CHANGELOG_AND_ARCHITECTURE.md`. Planes cerrados: `docs/plans/README.md`.

## Contexto permanente
- **Método de canon:**
  - Un subagente `cpr-worker` extrae el texto del PDF a un JSON con página, en `docs/plans/work/<plan>/`. Yo lo valido contra el texto y lo cargo; el registro va en `docs/canon-audit/`.
  - pypdf no renderiza. Para diagramas y tablas sirve `extract_text(extraction_mode='layout')`.
  - Página impresa = PDF − 1 en IR1, IR2 e IR4. IR3 es imagen: se citan los DLC sueltos. Going Metal: impresa = PDF + 90.
- **Generadores (no se editan a mano los TS que generan):**
  - `scripts/gen_enemies.py`: de `data/enemies-src/*.json` (core, cemk, hardened, interface-red) a `frontend/src/data/enemies/`. JSON con indent 1.
  - `scripts/gen_gm_tables.py`: tablas del GM.
- **Pack:** hay uno solo, `frontend/src/data/core-rules.cprpack.json` [Claude Code · 2026-12-04].
- **Decisiones de Giuliano:**
  - Todo canon: borrar lo inventado, sin homebrew. NET Actions según CEMK (hasta 3).
  - [Claude Code · 2026-11-25] Única excepción: **Corgo's 77 Collection V3**. Va con `homebrew: true`, la fuente `homebrew_corgo77` y el sello violeta 🧪 HOMEBREW, visible y filtrable. Los drones y robots, en el bestiario (plan 35). [Claude Code · 2026-12-12] El resto del PDF, en la tienda Homebrew, aparte de la oficial (plan 37); reemplaza la exclusión del plan 35. Cualquier otro homebrew necesita un OK nuevo.
  - Elflines Online queda fuera de alcance.
- **PDFs:** `D:\Documentos\CP RED TEST ANTIGRAVITY\`, con las carpetas `Core-Rules\`, `Sourcebooks\` (Interface RED 1-4), `DLC-Supplements\` (Hardened en `Hardened-Enemies\`) y `Reference-Aids\`.
- **Publicar:**
  - GitHub CLI: `GH_CONFIG_DIR=.tools/gh-config .tools/gh/bin/gh.exe` (PR con `--squash`).
  - Beta: desde `frontend/`, `npm run build:beta`, después `git init` en `dist`, branch `gh-pages`, push -f y borrar `dist/.git`.
  - Prod: desde `frontend/`, `npm run build` y después `node scripts/firebase-with-jdk.mjs deploy --only hosting --project prod`. Reglas con `--only firestore`, siempre con OK aparte.
- **Dev server:** `.claude/launch.json` (`omni-deck-dev`, puerto 5173).
- **Cobertura con copia en otro proyecto** [Claude Code · 2026-11-21]: `data/coverTable.ts`, `engine/cover.ts` y `engine/__tests__/cover.test.ts` tienen copia en `src/rules/` de la extensión de Owlbear (`C:\Users\TeseoHeracles\cpr-owlbear-coberturas`). Si se cambian valores, nombres o firmas, se cambian en los dos y se corre `npm test` en los dos. No renombrar los `id` de material.

## Próximos pasos
1. Retoque visual: lo que Giuliano quiera ajustar. Si lo aprueba: versión, changelog in-app, PR, beta y prod, con un OK cada uno.
2. Vista simple para jugadores, en pausa: `docs/ideas/vista-simple.md`.
3. Plan 34 (Night Market Index), sin empezar.
4. Sin plan: libros que quedan en `docs/BIBLIOTECA.md` y discrepancias de combate de `PROJECT_STATUS_AND_ROADMAP.md`.

- [Claude Code · 2026-12-12] Pedido de Giuliano para después de Corgo. Lleva su propio plan:
  - **Tracker de enemigos para el GM.** Ya existe la columna "Encuentro" de Modo GM (`features/gmmode/GmActorsPanels.tsx`, `store/encounterStore.ts`), pero la lista muestra solo HP e iniciativa: SP, balas, heridas y ataques están adentro de cada fila. Idea: un tablero con todos los enemigos a la vez sobre el mismo store, sin duplicar datos.

## Notas y bloqueos
- **Seguridad:** `origin` sin token. Push con Git Credential Manager; `gh` con su propio login en `.tools/gh-config`. No volver a pegar tokens en la URL.
- El hook `Stop` solo corre en sesiones abiertas en la carpeta del repo.
