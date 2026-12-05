# CHECKPOINT — Estado de trabajo en curso

> Archivo compartido entre Claude Code y Antigravity. **Léelo primero** al abrir una sesión nueva o después de compactar contexto.
> **Actualízalo** al terminar cada tarea, antes de compactar contexto y antes de cambiar de herramienta.
> Toda actualización va firmada: `[Claude Code · AAAA-MM-DD]` o `[Antigravity · AAAA-MM-DD]`.
> Es corto a propósito. Qué es cada documento: `docs/INDEX.md`. Historia de versiones: `CHANGELOG_AND_ARCHITECTURE.md`. Estado de los planes: `docs/plans/README.md`.
> Protocolo de cowork (firma, inicio y cierre de sesión): `docs/COWORK.md`. Al cerrar sesión se reemplaza la sección **Traspaso**.
> **Regla**: "En curso" lista solo trabajo abierto. Lo terminado sale de acá; queda en el CHANGELOG.

**Mudanza a D** [Claude Code · 2026-12-03]: la carpeta de PDFs pasó de `C:\Users\TeseoHeracles\Documents\` a `D:\Documentos\CP RED TEST ANTIGRAVITY\`. Están los 79 PDFs de `docs/BIBLIOTECA.md`. El repo sigue en `C:\Users\TeseoHeracles\cpr-omni-deck`. Rutas corregidas en scripts, skills y docs (en `main`, PR #106, 9aa7922); los planes aprobados no se tocan y conservan la ruta vieja.

**Última actualización**: [Claude Code · 2026-12-04] la beta (gh-pages 01e8e47) se ve igual que la local: con el arte y con los colores transparentes corregidos. Falta prod.

**Versión de la app**: v5.49.0 en `main` (8d7b8e1, PR #107) y en la beta (gh-pages 01e8e47, compilada desde 0517c6f de `claude/publicar-v5.49.0`). En Firebase prod sigue la v5.48.0.

**Plan activo**: ninguno. El plan 34 (Night Market Index) está reservado y sin empezar.

## Traspaso
- Cierra: [Claude Code · 2026-12-04]
- Rama: `claude/publicar-v5.49.0`, desde `main`: notas de publicación y el arte en la beta, dce582d (pusheada: no — falta OK). `claude/retoque-visual` ya está unida (PR #107, squash); no seguir trabajando ahí.
- Visual anterior: etiqueta `visual-anterior-v5.48.0` (9aa7922, lo que hay en `main` y publicado). Para volver a verla: `git switch -c <rama> visual-anterior-v5.48.0`. El botón "Clásica" de la app es el retoque previo a Night City, no esa versión.
- A medias: nada. tsc, 859 tests, `build` y `build:beta` pasan. En el build: las 13 secciones en las dos versiones sin errores ni desborde, ataque con daño y balas, y Humanidad que queda guardada al recargar.
- Siguiente paso exacto: preguntarle a Giuliano si dibujo las 8 piezas de equipo del Core sin imagen (Computer, Flashlight, Rope, Smart Glasses, Grapple Gun, Lock Picking Set, Audio Recorder, Ear Protectors), como la Techtool. Cómo se hizo: un SVG dentro de `gear-images/DIB-techtool.html`, captura con Edge oculto y fondo transparente, PNG recortado a 320 px con prefijo `DIB-`, y su línea en `SIMILAR` de `GearImage.tsx`.
- Las imágenes viven solo en D (`cyberware-icons-2077`, `weapon-images`, `gear-images`, dentro de `D:/Documentos/CP RED TEST ANTIGRAVITY`): no están en git, y sin esas carpetas la app se ve como la publicada.
- Preguntas abiertas para Giuliano:
  - Los 8 dibujos de arriba.
  - Imágenes flojas: Vial of Biotoxin y Vial of Poison (botella de líquido de frenos) y Petrochem SpeedFill (aerosol de pintura).
  - Si aprueba el retoque para publicarlo. El arte de 2077 y de los libros queda afuera.

## En curso (a cargo)
- [Claude Code · 2026-12-03] **Retoque visual**, rama `claude/retoque-visual` (sale de `claude/idea-vista-simple`). Es la v5.49.0, aprobada por Giuliano y unida a `main` (PR #107).
  - Hecho: encabezado y pestañas en un renglón, con "Más" y Ajustes (`App.tsx`, `TopHudBar.tsx`, `components/Popover.tsx`); Combate abre con Distancia, Armas en mano y Tiradas (`CombatHudView.tsx`, `store/uiLayoutStore.ts`, `LastRollBar.tsx`); letra de 12 px como mínimo (`index.css`) y colores por tema (`frontend/plugins/themeColors.ts`: negro neutro en todos, amarillo y verde en CEMK). CEMK es el tema por defecto si no hay uno guardado. Las reglas del juego y los datos de las fichas no cambian.
  - Hecho, a pedido de Giuliano: lista única de los 13 módulos de Combate (`hudModules.ts`, `ModuleList.tsx`). Todo se abre en el medio; con el alfiler queda fijo y lo demás se reemplaza. En el celular es una barra con "Todos". Salieron la columna izquierda, las dos bandejas y `leftTray.ts` (plan 23), y el plegado de tarjetas. "Editar paneles" ordena los fijados, oculta módulos de la lista y ajusta Tiradas. Armadura y Cyberware reacomodados a lo ancho. El acomodo viejo guardado en cada navegador no se migra.
  - [Claude Code · 2026-12-03] Hecho, a pedido de Giuliano: ícono con color propio en cada módulo (`moduleIcons.tsx`, lista y tarjeta); HP, SP, LUCK, HUM y €$ del encabezado con su ícono y color de antes, en los tres temas; Neo-Red con los colores y el fondo originales (`themeColors.ts` ya no lo toca).
  - [Claude Code · 2026-12-03] Hecho, a pedido de Giuliano: el módulo Rol muestra el rol del personaje (antes, siempre los puntos del Solo) y cada habilidad explica qué hace, cuándo se usa y su página al pasar el mouse o tocarla. Los 10 roles, en Combate y en Net y rol. Textos en `data/roleHelp.ts`, cartel en `components/HelpTip.tsx`, panel en `features/roles/RoleModule.tsx`, test `roleHelp.test.ts` (859 tests). Detalle sin tocar: Precision Attack suma aunque el PJ ya no sea Solo, si le quedaron puntos puestos (`characterEngine.ts` ~233); el módulo los deja sacar.
  - [Claude Code · 2026-12-03] Hecho, a pedido de Giuliano: ícono propio para las 213 piezas de ciberware (`features/cyberware/CyberwareIcon.tsx`), en Cyber, Combate y Tienda. Además, 66 piezas usan el ícono de Cyberpunk 2077 **solo en local**: `plugins/localCyberwareIcons.ts` los lee de `D:/Documentos/CP RED TEST ANTIGRAVITY/cyberware-icons-2077` y no entra en el build. Son de CD Projekt: no subirlos al repo ni publicarlos sin decisión de Giuliano. Giuliano guardó la página de la wiki a mano (la wiki bloquea las descargas automáticas); los 99 íconos ya están renombrados en esa carpeta y la página original en `pagina-guardada/`. El resto de las piezas usa el dibujo propio.
  - [Claude Code · 2026-12-04] Hecho: 119 piezas más con imagen, 185 de 213 en total, siempre **solo en local** (mismo plugin y misma carpeta de D). Salen de 4 páginas y 28 dibujos que Giuliano guardó a mano (`wiki-paginas/`, `wiki-dibujos/`). Los archivos `RED-*.png` son recortes de dibujos de libros de R. Talsorian (los Cyberfingers, uno por dedo): no subirlos ni publicarlos. Giuliano: las aproximaciones sirven, pero un implante no va con comida (Appetite Controller, NeuTongue y KibbleWarmer ya usan íconos de implante). 15 salen de los PDFs: Black Chrome p.16, Cybermas pp.6-7 y Danger Gal pp.16 y 68. Otras 26 salen de revisar las ilustraciones de todos los PDFs: 5 muestran la pieza (Danger Gal pp.18, 58, 135 y 143) y 21 son aproximadas. Quedan 28 con el ícono dibujado: 12 bioexotics y FantaForms, parte del cyberaudio, coberturas y sueltas. tsc, 859 tests y build OK; el build no lleva ninguna imagen. Falta que Giuliano lo vea.
  - [Claude Code · 2026-12-04] Hecho, a pedido de Giuliano: imagen en 221 de las 245 armas, siempre **solo en local**: 87 con su dibujo propio y 134 con una parecida (al pasar el mouse dice "Imagen aproximada"). Componente `features/combat/WeaponImage.tsx`, en Tienda (tarjetas y tabla), Armas en mano y Arsenal. El mismo plugin las lee de `D:/Documentos/CP RED TEST ANTIGRAVITY/weapon-images`. Las 51 de 2077 están en tamaño original (400×200), bajadas a mano por Giuliano; los 91 íconos de ciberware de 2077 también (200×200). Siguen en miniatura solo `AnimalsJunkItem1` (Vampyres) y `AnimalsJunkItem2` (Big Knucks). Quedan 24 sin imagen (11 lanzagranadas, 9 arcos, 4 raras). Lista completa de lo que falta, armas y ciberware: `docs/ideas/imagenes-locales.md`.
  - [Claude Code · 2026-12-04] Hecho, con OK de Giuliano sobre un antes y después: en las ranuras de Cyber (`SlotBox.tsx`) el ícono ocupa casi todo el cuadradito, con el nombre en un renglón y la HL. Precio, lugar de instalación y carta oficial se ven solo al tocar la pieza.
  - [Claude Code · 2026-12-04] Hecho, a pedido de Giuliano: imagen en las 32 armaduras y en 161 de las 220 piezas de equipo, **solo en local** (68 con dibujo propio, 125 parecidas, 59 sin imagen). `features/compendium/GearImage.tsx` sobre `components/LocalImage.tsx` (ahora también lo usa `WeaponImage`), carpeta `D:/Documentos/CP RED TEST ANTIGRAVITY/gear-images`. Se ven en Tienda (tarjetas y tabla), el módulo Armadura y la Mochila de la Ficha. Los objetos de 2077 están en tamaño original (hasta 160 px), 21 de ellos bajados a mano por Giuliano; sigue en miniatura solo `AnimalsJunkItem2` (Handprint Glove), sin dirección en la wiki. La Techtool usa un dibujo nuestro (`DIB-techtool`), porque la navaja de 2077 no tenía sentido.
  - Verificado: tsc, 859 tests y build OK; la lista de módulos a 1366, 768 y 375 px; antes de la lista, las 13 pestañas a 1366 y 375 px sin desborde horizontal; los tres temas, solo en Combate.
  - Ver: dev server `omni-deck-dev`, http://localhost:5173.
  - Siguiente: lo que Giuliano quiera ajustar. Si lo aprueba: versión, changelog in-app, PR, beta y prod, con un OK cada uno. Sin simplificar por dentro todavía: Cyber, Tienda y Net y rol (solo letra y colores).

- [Claude Code · 2026-12-04] **Ficha y Cyber al estilo Night City UI (módulo de Foundry)**: también en la v5.49.0.
  - Hecho: botón "Versión: Clásica / Night City" arriba de Ficha y Cyber (`features/nightcity/SheetStyleSwitch.tsx`, guardado en `uiLayoutStore.sheetStyle`; por defecto, Night City). Pantallas nuevas en `features/nightcity/`: Personaje (66 skills por STAT), Inventario (armas, armadura y mochila juntas) y Cyber con el cuerpo en el medio. Usan la misma ficha guardada, las mismas reglas y los mismos carteles.
  - Rol, Taller, Billetera, Bio y deuda, Dojo, Descanso y Archivo ya tienen la letra (Rajdhani) y los colores nuevos. Son los mismos paneles de la clásica (`StreetLabView` con `part`), así que no se pierde nada: la paleta `NC` está en `plugins/themeColors.ts` y vale solo dentro de `.nc` y en los carteles mientras `body` tiene `data-nc`; el resto, en `nightcity.css`.
  - Personaje sumó fórmulas de HP, guía de STATs, guía de armas por skill (`features/sheet/WeaponSkillGuide.tsx`, compartida) y libros; Inventario sumó clase, skill, munición, ranuras y mejoras.
  - Tienda (las dos versiones): tarjetas en 3 columnas como máximo, porque con 4 el sello del libro tapaba el botón de compra en 47 de 245 armas.
  - Los STATs de la ficha salieron a `features/sheet/sheetStats.ts` y las skills generales a `generalSkillRows`, para que las dos versiones den el mismo número.
  - Arte de 2077 (íconos de STAT y cuerpo): solo en local, en `D:/Documentos/CP RED TEST ANTIGRAVITY/night-city-ui-foundry/local`. El código del módulo no trae licencia: no se copió, se rehízo en React. Publicada usa íconos de lucide y `HoloBody`.
  - Verificado: tsc, 859 tests y build; textos y controles de cada pestaña contra la clásica con Hardpoint, Maven e Insurance, sin faltantes (Archivo, solo a la vista); 1280 y 375 px sin desborde; contraste.
  - Toda la app: el botón "Versión" está arriba de todas las secciones. `App.tsx` marca `body[data-nc]` (colores, letra y encabezado) y envuelve las secciones que no son Ficha en `.nc.nc-view > .sheet-root`; son las mismas pantallas, sin cambios por dentro. Cyber sumó EMP efectiva y la guía de categorías.
  - Antes y después: http://localhost:5173/comparar (`plugins/comparar.ts` y `comparar.html`, solo con el dev server; `/comparar#cyberware` abre esa sección). Los paneles leen las fichas pero guardan en memoria y no entran a la nube.
  - Verificado en las 13 secciones a 1280 y 390 px: mismo texto y controles que la clásica (salvo Ficha y Cyber, que son pantallas nuevas), sin desborde de página, contraste. Sin mirar: Mesa con sesión de Google iniciada y cada diálogo por separado.
  - Cyber: barras a los costados como las del juego (`NightCityGauge.tsx`). Humanidad a la izquierda (tope con terapia en rojo) y SP de cabeza y torso a la derecha (lo ablacionado en rojo; escala 18 SP o más). Reemplazan esos datos del renglón de arriba.
  - **Decisión de Giuliano (2026-12-04): Night City.** Es la versión por defecto (`uiLayoutStore.sheetStyle`); la clásica sigue en el botón "Versión". El build sin imágenes de 2077 se probó en Ficha, Inventario, Cyber y Tienda: usa los íconos de lucide y `HoloBody`, sin errores.
  - Beta probada en línea: las 13 secciones abren en Night City sin errores, y todos los archivos cargan.
  - **Arte en la beta (decisión de Giuliano, 2026-12-04: "publica como lo teníamos en local, después vemos el tema")**: `plugins/localCyberwareIcons.ts` copia de D las 437 imágenes que la app usa, solo en `build:beta`; `components/localArt.ts` dice si están. No entran al repo, y `npm run build` (prod) sale con los dibujos propios. Compilar la beta en una PC sin esas carpetas la deja sin arte. Para sacarlo: publicar la beta de nuevo sin la carpeta. Esto reemplaza las notas de "solo en local" de arriba.
  - **Beta comparada con la local**: 21 pantallas (12 secciones y las 9 pestañas de Ficha) a 1280 y 390 px, con los mismos textos, controles, imágenes, tamaños y colores. Apareció y se corrigió un error que está en `main` (8d7b8e1): al compilar, los colores con transparencia salían como `oklab` y `themeColors.ts` no los traducía (0517c6f, con test; 860 tests). No publicar prod sin ese commit.
  - Siguiente: que Giuliano mire Mesa en la beta con su cuenta de Google (es lo único sin probar) y, con su OK, prod.

## Último trabajo terminado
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
  - [Claude Code · 2026-11-25] Única excepción: los 33 drones y robots de **Corgo's 77 Collection V3** (plan 35). Van con `homebrew: true`, la fuente `homebrew_corgo77` y el sello violeta 🧪 HOMEBREW, visibles y filtrables. Las armas homebrew de ese PDF no entran al catálogo. Cualquier otro homebrew necesita un OK nuevo.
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

## Notas y bloqueos
- **Seguridad:** `origin` sin token. Push con Git Credential Manager; `gh` con su propio login en `.tools/gh-config`. No volver a pegar tokens en la URL.
- El hook `Stop` solo corre en sesiones abiertas en la carpeta del repo.
