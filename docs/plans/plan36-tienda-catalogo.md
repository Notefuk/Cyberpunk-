# Plan 36: Tienda ordenada por PDF, por pieza y por tipo

[Claude Code · 2026-12-11]

## Contexto
Giuliano pidió separar la tienda por PDF adaptado y por pieza de ciberware, y mejorar cómo se cataloga todo. Hoy son 815 ítems en una página larga con 8 tipos y 6 botones de libro. Los 18 PDFs están mezclados: "DLC" junta 10 e "Interface RED" junta 4 volúmenes. Los 213 ciberwares salen en una sola lista.

### Dos errores que aparecieron al revisar
1. **Se cobra y no llega nada.** En la Tienda, comprar programas, munición, accesorios, drogas o equipo descuenta los €$ pero no suma el ítem a la ficha. `CompendiumView.tsx` llama a `handleAcquire(..., () => {})`, y la acción correcta, `purchaseOrAcquireItem`, existe en el store y no se usa ahí. Visto en el código; se reproduce en la app antes de tocarlo.
2. **El filtro "2077 CEMK" da 0.** Los ítems dicen `cemk` y el filtro busca `cemk_2077`. Son 35 ítems.

### Decisiones de Giuliano (2026-12-11)
- **Recorrido:** panel al costado con tipos, piezas y PDFs. En el celular, botón "Filtros".
- **PDF:** un filtro por cada uno de los 18, agrupados por familia. Se pueden marcar varios.
- **Ciberware:** por pieza base y sus opciones, primero la base.
- **Extras:** subtipos en todo, precio y era, avisos de requisitos, y vehículos y ACPA adentro.

## Versiones (una rama por versión, checkpoint y commit en cada paso)

### v5.49.3: arreglos de compra (sale primero, sola)
- **Qué hace:** lo que comprás en la Tienda llega al inventario, y el filtro de CEMK muestra sus 35 ítems.
- **Dónde se ve:** Tienda, y la ventana "Comprar / Añadir" que se abre desde la Ficha y desde Night Market.
- **Cómo afecta:**
  - Los 5 tipos rotos pasan a `purchaseOrAcquireItem` (`store/useCharacterStore.ts`). La compra queda también en los movimientos de €$.
  - La munición suma 10 balas por compra y las granadas 1, como ya hace esa acción.
  - Armas, blindaje y ciberware siguen equipándose igual; solo se agrega el movimiento de €$.
- **Qué queda afuera:** devolver lo que ya se pagó. La app no guardó esas compras, así que no hay cómo saberlas. El GM puede dar el ítem desde Modo GM.

### v5.50.0: panel al costado, PDFs, piezas y subtipos
- **Qué hace:**
  - **Panel:** a la izquierda, Tipo (con sus subtipos desplegables) y PDF, con cantidades que se actualizan según lo demás que elegiste. Arriba, "Ciberware › Ojos · 18 ítems", las etiquetas de los filtros puestos y "Limpiar".
  - **PDF:** 18 casilleros en 5 familias.

    | Familia | PDFs (ítems) |
    |---|---|
    | Core | Core Rulebook (281) |
    | Black Chrome | Black Chrome (137), Black Chrome+ (12) |
    | 2077 | CEMK (35) |
    | Interface RED | Vol. 1 (8), Vol. 2 (33), Vol. 4 (23), Vol. 5 (150) |
    | DLC y suplementos | Danger Gal (4), 12 Days of Gunmas (12), Everyday Items (27), Going Quiet (17), Hornet's Pharmacy (12), Midnight with the Upload (26), Must Have Cyberware Deals (12), Spinning Your Wheels (2), 12 Days of Cybermas (12), Woodchipper's Garage (12) |

    El sello de cada ítem pasa a decir el PDF real y la página, cuando la tenemos.
  - **Ciberware:** cada parte muestra primero la base y después sus opciones.

    | Parte | Piezas |
    |---|---|
    | Cerebro | Neural Link y Neuroport; Speedware; Chipware Socket y chips; resto de opciones |
    | Ojos | Cybereyes; opciones de Cybereye |
    | Oídos | Cyberaudio Suites; opciones de audio |
    | Brazos | Cyberarms; opciones de brazo; manos; Cyberfingers |
    | Piernas | Cyberlegs; opciones de pierna; pies |
    | Coberturas | Realskinn, Superchrome, Hardened Shielding y demás (sirven en brazo o pierna) |
    | Cuerpo | Interno; Externo |
    | Estética | Fashionware |
    | Borgware | Linear Frames; montajes y sensores |
    | Exotics | Bioexotic Minor, Bioexotic Major y FantaForm |
  - **Subtipos del resto:**
    - Armas, por la clase del libro: pistolas (Medium, Heavy, Very Heavy), SMG, Shotgun, Assault Rifle, Sniper, arcos, pesadas, cuerpo a cuerpo, exóticas.
    - Blindaje: puesto y escudos.
    - Equipo: Agents y apps, Cyberdecks, Hardware, herramientas, medicina, seguridad y espionaje, ropa, comida, hogar, música y ocio, movilidad, drones.
    - Drogas: callejeras, médicas, de combate y compuestos.
    - Munición: balas, flechas, granadas y explosivos.
    - Programas: por su clase (Booster, Defender, Attacker, Black ICE).
- **Dónde se ve:** la Tienda completa y la ventana "Comprar / Añadir", en tarjetas y en tabla. Estilo Night City y Clásica.
- **Cómo afecta:** solo cómo se ordena y se busca. No cambia fichas guardadas, precios, reglas ni Firestore.
- **Qué se interpretó:**
  - Las clases de equipo y de drogas son nuestras: los libros no las traen.
  - La pieza base de cada ciberware se confirma contra su libro, no por el nombre. Si el libro no es claro, va en "otras" y lo anoto.

### v5.51.0: precio, era, requisitos, vehículos y ACPA
- **Qué hace:**
  - **Precio:** casilleros con las categorías del Core p.385 (Cheap a Super Luxury) y "Lo que puedo pagar", según el saldo del personaje.
  - **Era:** Todas, 2045 o 2077. Arranca en Todas.
  - **Requisitos:** en cada ciberware, qué pieza base pide y si la tenés ("Pide Cybereye: tenés 1" o "te falta"). Si pide par, lo dice. No bloquea la compra.
  - **Vehículos y ACPA:** dos tipos más del panel. Los vehículos usan los filtros de PDF y precio, y Terrestre, Aéreo y Acuático son sus subtipos.
- **Dónde se ve:** en el mismo panel y en las tarjetas de ciberware. El botón "Sistemas y reglas nuevas" sigue aparte, porque no se compra.
- **Cómo afecta:** lee el ciberware instalado y el saldo; no guarda nada nuevo en la ficha.
- **Qué se interpretó:**
  - No cuenta slots libres: solo avisa si está la pieza base. El Neuroport vale como Neural Link, como ya hace el creador.
  - Los vehículos siguen siendo de consulta en la Tienda; se compran en el garaje, como hoy.

### Queda afuera del plan
- La tienda del creador de personajes y "Dar ítem" del GM: usan sus propias listas. Pueden tomar la misma clasificación después.
- El Night Market Index (plan 34, reservado).

## Archivos
- **Nuevos** (en `frontend/src/`):
  - `data/catalogTaxonomy.ts`: los 18 PDFs con su familia, los subtipos, y para cada ciberware su parte, pieza, si es base u opción, y qué requiere (con página).
  - `engine/catalogFilter.ts`: funciones puras para filtrar, contar, agrupar y avisar requisitos.
  - `features/compendium/CatalogSidebar.tsx`: el panel, que en el celular se abre como ventana.
- **Se modifican:**
  - `features/compendium/CompendiumView.tsx`: estado de filtros y resultados por grupos. Las tarjetas y filas actuales se extraen a funciones y se reusan; no se rediseñan.
  - `features/compendium/VehicleCatalogList.tsx`: acepta filtros de afuera. El garaje la sigue usando como hoy.
  - `features/nightcity/nightcity.css`: estilo del panel.
- **Se reusan:**
  - `purchaseOrAcquireItem` del store.
  - `PRICE_TIERS` y `shopSourceLabel` de `engine/creatorShop.ts`.
  - `canInstallAnother` y `countInstalls` de `engine/cyberwareEffects.ts`.
  - `LEG_CYBER_IDS` y `COVERING_CYBER_IDS` de `features/cyberware/ripperdocZones.tsx`.
- **Sin tocar:** `core-rules.cprpack.json`. La clasificación vive aparte, así no se mezcla con los datos del libro.
- **Se mantiene:** `initialCategory` e `initialSearch`, que usan la Ficha y Night Market para abrir la ventana.

## Pasos
1. Copiar este plan a `docs/plans/plan36-tienda-catalogo.md` y sumarlo a `docs/plans/README.md` y `CHECKPOINT.md`.
2. v5.49.3: reproducir el error, escribir el test, arreglar.
3. v5.50.0: clasificación contra los PDFs, con sus tests; filtros; panel; celular y los dos estilos.
4. v5.51.0: precio y era; requisitos; vehículos y ACPA.
5. En cada versión: changelog, docs, changelog de la app, checkpoint y commit.

Push, PR, merge, beta y página final piden el OK de Giuliano cada vez.

## Verificación
- Desde `frontend/`, en cada versión: `npx tsc -b --noEmit`, `npx vitest run --maxWorkers=2` y `npm run build`.
- **Tests nuevos:**
  - Comprar cada uno de los 8 tipos descuenta los €$ y deja el ítem en la ficha; con fondos insuficientes no cambia nada; en modo Loot no cobra.
  - Los 815 ítems tienen exactamente un subtipo y un PDF, y las sumas dan 815. Si se carga un ítem nuevo sin clasificar, el test falla.
  - Cada ciberware con requisito apunta a una pieza base que existe en el pack.
  - Filtros combinados (tipo, varios PDFs, precio, era, búsqueda) y sus cantidades.
- **En el navegador, local:**
  - Comprar una droga y un programa, y verlos en Inventario.
  - CEMK solo: 35 ítems. Ciberware › Ojos: base primero y después opciones.
  - Interface RED Vol. 5 con Armas: 79 ítems.
  - Un personaje con Cybereye y otro sin él: el aviso cambia.
  - Abrir la ventana desde la Ficha y desde Night Market: respeta el tipo y la búsqueda.
  - A 1280 px y a 390 px, en Night City y en Clásica, sin desborde.
- **Contra los libros:** las páginas de ciberware del Core (pp.110-117) enteras, y 5 piezas de cada uno de los otros PDFs con ciberware.
