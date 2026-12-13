[Claude Code · 2026-12-12] Plan aprobado por Giuliano el 2026-12-12.

# Plan 37: Tienda homebrew con todo Corgo's 77

[Claude Code · 2026-12-12]

## Contexto
Giuliano quiere todo el contenido de **Corgo's 77 Collection V3** (PDF no oficial de Corgopolis, 163 páginas) en la app, en una tienda separada de la oficial, porque el balance puede ser raro.

Reemplaza la exclusión del plan 35, que había cargado solo los 33 drones. "Todo canon" sigue para el resto: este PDF es la excepción, siempre aparte y con sello.

### Decisiones de Giuliano (2026-12-12)
- **Lugar:** dentro de Tienda, con dos botones arriba: "Oficial" y "Homebrew". Siempre abre en Oficial.
- **Drones y robots:** siguen en el bestiario, con una etiqueta de homebrew. No pasan a la tienda.
- **Iconics:** se ven, pero no se compran. Entran con "Loot" o las da el GM.
- **Reglas del PDF:** van, solo para leer.

### Cuánto es
Conteo automático sobre el texto del PDF; el número final sale al transcribir.

| Parte | Páginas | Ítems, aprox. |
|---|---|---|
| Accesorios y mods de armas | 8-23 | 115 |
| Armas, sus variantes y munición | 24-54 | 145 |
| Armaduras y escudos | 55-59 | 35 |
| Equipo, exosuits y drogas | 60-65 | 15 |
| Ciberware, sistemas operativos y FBC | 66-83 | 135 |
| Netrunning | 84-85 | 5 |
| Vehículos y sus mejoras | 86-120 | 140 |
| Iconics | 121-152 | 130 a 155 |
| Equipo para drones | 154 | 2 |

## Versiones
Una rama por versión, con checkpoint y commit en cada paso.

### v5.52.0: la tienda homebrew, con armas, accesorios, mods y munición
- **Qué hace:** suma el botón "Homebrew" a la Tienda, con su propio panel de tipos, subtipos, precio y cantidades. Todo lleva el sello violeta 🧪 HOMEBREW y la página del PDF. Un aviso arriba dice que no es oficial, que el balance puede variar y que conviene hablarlo con el GM, y nombra al autor.
- **Dónde se ve:** Tienda, en Night City y en Clásica, en PC y celular. En la Ficha, el sello aparece al lado de cada arma, ítem o implante homebrew.
- **Cómo afecta:**
  - Las armas se compran, se equipan y tiran con su daño, ROF, cargador, modo automático y tabla de rango. Corgo usa las tablas de Interface RED Vol. 5 p.113, que la app ya tiene.
  - Los accesorios y mods comprados van al inventario, con su texto.
- **En el bestiario:** los 33 drones se quedan donde están. Ya tienen el sello; sumo un filtro rápido "Todos / Oficial / Homebrew".
- **Qué se interpretó:** los efectos especiales ("si sacás un crítico, pasa X") van escritos y se aplican a mano. Los accesorios de fábrica que ya existen en la app sí dan su efecto.

### v5.53.0: armaduras, equipo, drogas, ciberware, FBC y netrunning
- **Qué hace:** carga esas partes. El ciberware va por parte del cuerpo, primero la base y después sus opciones, con el aviso de qué pieza pide.
- **Dónde se ve:** Tienda homebrew, pestaña Cyber e Inventario. Las 4 Full Body Conversions van en el panel de FBC, en un grupo "Homebrew".
- **Cómo afecta:** instalar un implante descuenta Humanity y €$, como uno oficial. Las armaduras ponen su SP y su penalidad.
- **Qué se interpretó:**
  - Los bonos de implantes y drogas (por ejemplo, +2 a Iniciativa) van escritos, no automáticos.
  - Si Corgo rehace una pieza oficial con el mismo nombre, quedan las dos; la oficial no cambia.
  - El exosuit Specter no tiene precio en el PDF: se muestra sin botón de comprar.

### v5.54.0: vehículos y reglas para leer
- **Qué hace:** suma los vehículos, sus mejoras y armas, y el equipo para drones. Agrega el apartado "Reglas de Corgo": ajustes de roles, cargadores y kits, Deep Diving, botín de netrunning, mejoras de vehículos y cómo funcionan las Iconics.
- **Dónde se ve:** Tienda homebrew y el garaje, con un botón "Homebrew" que arranca apagado.
- **Cómo afecta:** los vehículos se compran en el garaje, como los oficiales. Las reglas no cambian ningún cálculo.
- **Qué se interpretó:** las mejoras compradas van al inventario, no se montan solas en el vehículo. Las que el PDF da por rango de Moto, sin precio, se muestran sin botón de comprar.

### v5.55.0: Iconics
- **Qué hace:** carga armaduras, ciberware, cyberdecks, drogas, armas, mods y vehículos Iconic en un apartado propio.
- **Dónde se ve:** Tienda homebrew › Iconics, y "Dar ítem" del GM, con un casillero "Incluir homebrew" que arranca apagado.
- **Cómo afecta:** no tienen botón de comprar. Se suman con "Loot" o las da el GM. Las que tienen receta muestran DV, materiales y tiempo de fabricación.
- **Qué se interpretó:** "Loot" ya lo puede tocar cualquier jugador, así que el control queda en la mesa.

### Queda afuera
- Creador de personajes, Night Markets, armador de ACPA y tablas al azar: siguen solo con contenido oficial.
- Montar accesorios homebrew en un arma desde la app y sumar sus bonos solos.
- Los otros documentos de Corgo que el PDF nombra y no tenemos.
- Las imágenes del PDF: se usan los dibujos genéricos por tipo.
- El tracker de enemigos, que va después en su propio plan.

## Cómo se hace

### Datos
- **`data/homebrew-src/corgo77/*.json`** (nuevo, uno por parte): transcripción del PDF. Números tal cual; textos resumidos en español con palabras propias, sin copiar los textos de ambientación. Ids con prefijo `c77-`, página y, si algo no es claro, `doubts`.
- **`scripts/gen_homebrew.py`** (nuevo, como `gen_enemies.py`): valida y genera en `frontend/src/data/homebrew/`:
  - `corgo77.json`: mismos campos que `core-rules.cprpack.json`, más `homebrew: true` e `iconic`.
  - `corgo77Groups.ts`: subtipos, partes del cuerpo y pieza base.
  - `corgo77Cyberware.ts`: índice corto (id, nombre, tipo, Humanity Loss, costo).
  - Frena si hay un id repetido, un ítem sin grupo, sin página o con una tabla de rango inexistente.
- **`core-rules.cprpack.json` no se toca.** Lo oficial y lo homebrew viven en archivos distintos.

### Código (en `frontend/src/`)
- **`engine/catalogFilter.ts`**: las funciones de filtrar, contar y agrupar pasan a recibir el catálogo. Por defecto usan el oficial, así sus cantidades no cambian.
- **`engine/homebrewCatalog.ts`** (nuevo): arma el catálogo homebrew con esas mismas funciones. Se descarga recién al tocar "Homebrew", para que la app no abra más lenta.
- **`features/compendium/CompendiumView.tsx`** y **`CatalogSidebar.tsx`**: los dos botones, el aviso, el sello y las reglas. Se reusan las tarjetas, las filas, `handleAcquire` y `acquireStock`. En Iconics, "Comprar" no existe, ni en tarjeta ni en tabla.
- **`store/persistence.ts`** y **`store/useCharacterStore.ts`**: suman el índice de ciberware homebrew. Sin esto, la app trataría esos implantes como desconocidos al importar una ficha vieja y calcularía mal el máximo de Humanity.
- **`CyberwareRipperdocView.tsx`**, **`StreetLabView.tsx`** y las vistas de `features/nightcity/`: muestran nombre, datos y sello de lo instalado. La lista de "instalar" sigue oficial.
- **`HomebrewBadge`** (nuevo): un solo sello para toda la app, con el estilo violeta que ya usa el bestiario.
- **`EnemiesCompendiumPanel.tsx`**, **`VehicleCatalogList.tsx`**, **`GiveItemPanel.tsx`** y el panel de FBC: sus filtros de homebrew.
- **Firestore:** no cambian las reglas. Las fichas guardan los mismos campos que hoy.

## Pasos
1. Crear la rama desde `claude/plan36-tienda`, que sigue sin publicar. Copiar este plan a `docs/plans/plan37-tienda-homebrew.md`, sumarlo a `docs/plans/README.md` y actualizar en `CHECKPOINT.md` la excepción a "todo canon".
2. v5.52.0: generador, tienda homebrew y sello; después la transcripción de las pp.7-54.
3. v5.53.0: pp.55-85.
4. v5.54.0: pp.86-120, p.154 y las reglas.
5. v5.55.0: pp.121-152.
6. En cada versión: changelog, docs, changelog de la app, checkpoint y commit.

Push, PR, merge, beta y página final piden el OK de Giuliano cada vez. La Tienda nueva (v5.49.3 a v5.51.1) sale antes o junto con esto, según diga él.

## Verificación
- **Cada versión**, desde `frontend/`: `npx tsc -b --noEmit`, `npx vitest run --maxWorkers=2` y `npm run build`.
- **Tests nuevos:**
  - El catálogo oficial sigue en 865 ítems y ninguno es homebrew.
  - Todo ítem homebrew tiene `c77-`, página, sello y un solo grupo; no repite ids con lo oficial.
  - Comprar cada tipo descuenta los €$ y deja el ítem en la ficha. Una Iconic no se puede comprar, pero sí sumar con Loot.
  - Una ficha con ciberware homebrew se guarda, se recarga y se importa sin perderlo, con la Humanity bien.
  - Las armas usan la tabla de rango y el automático de su ficha.
  - El creador, los Night Markets y el armador de ACPA no ofrecen nada homebrew.
- **Contra el PDF:** un script compara, por página, cuántos ítems hay en el texto y cuántos se cargaron, y revisa los números (costo, daño, ROF, cargador, Humanity Loss, SDP). Además, leo 5 ítems por sección mirando la página, porque el texto a dos columnas se puede mezclar.
- **En el navegador:**
  - Oficial y Homebrew no se mezclan al buscar ni al filtrar.
  - Comprar un arma homebrew y atacar; instalar un implante y ver el sello en la Ficha y en Cyber.
  - Comprar un vehículo homebrew en el garaje; dar una Iconic desde Modo GM.
  - Filtrar el bestiario por Homebrew: 33.
  - A 1280 y 390 px, en los dos estilos, sin desborde.
