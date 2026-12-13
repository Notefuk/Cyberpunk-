import { useState, useMemo } from 'react';
import {
  Search,
  CheckCircle2,
  Layers,
  BookOpen,
  Code2,
  GitCommit,
  ChevronDown,
  ChevronUp,
  Boxes,
  Folder,
  Calendar,
  Filter,
  Info
} from 'lucide-react';
import {
  VERSION_CHANGELOG_HISTORY,
  type VersionChangelogEntry,
  ADDED_FEATURES_INVENTORY,
  PHASES_ROADMAP_OVERVIEW,
  PREMIUM_MODULES_STATUS,
  ARCHITECTURE_AND_GUIDE_DOCS,
  SYSTEM_METRICS_SUMMARY
} from '../../data/systemDocsAndChangelogData';

export const LOCAL_CHANGELOG_EXTENSIONS: VersionChangelogEntry[] = [
  {
    version: 'v5.56.0',
    date: '2026-12-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Tienda',
    title: 'Imágenes de Corgo\'s 77',
    summary: 'Todo lo de Corgo\'s 77 tiene imagen: armas, vehículos, drones, robots, implantes, equipo, accesorios y drogas.',
    highlights: [
      '482 dibujos salen del propio PDF, con el nombre del artista cuando figura.',
      'Al abrir un ítem o un enemigo, la imagen se ve en grande.',
      'Si el PDF no lo dibuja, lleva una parecida y lo avisa.',
      'Se suman dos Iconics que faltaban: Foxhound y Pit Bull.',
      'El bestiario se lee mejor en el celular.'
    ],
    filesTouched: ['CHECKPOINT.md', 'data/homebrew-src/corgo77/weapons.json', 'docs/ideas/imagenes-locales.md', 'frontend/plugins/localCyberwareIcons.ts', 'frontend/src/components/HomebrewBadge.tsx', 'frontend/src/components/HomebrewPicture.tsx', 'frontend/src/components/LocalImage.tsx', 'frontend/src/components/homebrewArt.ts', 'frontend/src/components/localArt.ts', 'frontend/src/data/homebrew/corgo77.json', 'frontend/src/data/homebrew/corgo77Art.ts', 'frontend/src/data/homebrew/corgo77Groups.ts', 'frontend/src/engine/__tests__/homebrewArt.test.ts', 'frontend/src/engine/__tests__/homebrewIconics.test.ts', 'frontend/src/features/combat/WeaponImage.tsx', 'frontend/src/features/compendium/CompendiumView.tsx', 'frontend/src/features/compendium/GearImage.tsx', 'frontend/src/features/compendium/VehicleCatalogList.tsx', 'frontend/src/features/cyberware/CyberwareIcon.tsx', 'frontend/src/features/cyberware/GoingMetalBanner.tsx', 'frontend/src/features/gm/EnemiesCompendiumPanel.tsx', 'frontend/src/features/gmmode/GmActorsPanels.tsx', 'frontend/src/features/netroles/NetAndRolesDeckView.tsx'],
    metricsBadge: 'v5.56.0 • Homebrew'
  },
  {
    version: 'v5.55.0',
    date: '2026-12-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Tienda',
    title: 'Iconics de Corgo\'s 77',
    summary: 'La tienda Homebrew suma 150 Iconics en su propio apartado: se ven, no se compran y entran en modo Loot. El GM puede dar ítems homebrew desde "Dar ítem".',
    highlights: [
      '150 piezas únicas: armas, implantes, vehículos, mods, drogas, cyberdecks y un casco.',
      'Cada una dice cómo se fabrica o cómo se consigue.',
      'En "Dar ítem", un casillero suma lo homebrew. Arranca apagado.',
      'En el garaje, los vehículos Iconic se agregan sin pagar.',
      'Reglas para leer: versiones Iconic y la tabla de Stability del Relic 2.0.'
    ],
    filesTouched: ['data/homebrew-src/corgo77/*.json', 'scripts/gen_homebrew.py', 'frontend/src/data/homebrew/corgo77.json', 'frontend/src/data/homebrew/corgo77Groups.ts', 'frontend/src/data/homebrew/corgo77Index.ts', 'frontend/src/data/homebrew/corgo77Vehicles.json', 'frontend/src/data/homebrew/corgo77VehicleRows.ts', 'frontend/src/data/homebrew/corgo77Rules.ts', 'frontend/src/data/vehicleRows.ts', 'frontend/src/data/blackChromeVehicles.ts', 'frontend/src/engine/homebrewCatalog.ts', 'frontend/src/features/compendium/CompendiumView.tsx', 'frontend/src/features/compendium/CatalogSidebar.tsx', 'frontend/src/features/compendium/VehicleCatalogList.tsx', 'frontend/src/features/netroles/NetAndRolesDeckView.tsx', 'frontend/src/features/gm/GiveItemPanel.tsx', 'frontend/src/engine/__tests__/homebrewIconics.test.ts', 'frontend/src/engine/__tests__/homebrewVehicles.test.ts'],
    metricsBadge: 'v5.55.0 • Homebrew'
  },
  {
    version: 'v5.54.0',
    date: '2026-12-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Tienda',
    title: 'Vehículos y reglas de Corgo\'s 77',
    summary: 'La tienda Homebrew suma 124 vehículos no oficiales con sus mejoras, y un apartado con las reglas de Corgo para leer. En el garaje, los vehículos homebrew se ven con un botón aparte.',
    highlights: [
      '124 vehículos, 40 mejoras y accesorios y 4 armas de vehículo.',
      'En el garaje, el botón Homebrew arranca apagado y no mezcla sus vehículos con los oficiales.',
      'Reglas de Corgo: se leen desde la tienda Homebrew y no cambian ningún cálculo.',
      'Cada vehículo de tu garaje muestra sus mejoras de serie.'
    ],
    filesTouched: ['data/homebrew-src/corgo77/vehicles.json', 'data/homebrew-src/corgo77/gear.json', 'data/homebrew-src/corgo77/weapons.json', 'scripts/gen_homebrew.py', 'frontend/src/data/homebrew/corgo77Vehicles.json', 'frontend/src/data/homebrew/corgo77VehicleRows.ts', 'frontend/src/data/homebrew/corgo77Rules.ts', 'frontend/src/data/vehicleRows.ts', 'frontend/src/engine/homebrewCatalog.ts', 'frontend/src/engine/catalogFilter.ts', 'frontend/src/engine/vehicleCatalog.ts', 'frontend/src/engine/durabilityItems.ts', 'frontend/src/features/compendium/CorgoRulesPanel.tsx', 'frontend/src/features/compendium/VehicleCatalogList.tsx', 'frontend/src/features/compendium/CompendiumView.tsx', 'frontend/src/features/netroles/NetAndRolesDeckView.tsx', 'frontend/src/engine/__tests__/homebrewVehicles.test.ts'],
    metricsBadge: 'v5.54.0 • Homebrew'
  },
  {
    version: 'v5.53.0',
    date: '2026-12-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Tienda',
    title: 'Ciberware, armaduras y drogas de Corgo\'s 77',
    summary: 'La tienda Homebrew suma 206 ítems no oficiales: implantes, armaduras, equipo y drogas. En Cyber hay 7 Full Body Conversions homebrew, en su propio grupo.',
    highlights: [
      '137 implantes que se instalan como los oficiales, con aviso de qué pieza piden.',
      '13 armaduras y cascos, 38 de equipo y 15 drogas. Sus bonos especiales se aplican a mano.',
      'Sacar un implante que no costó Humanity ya no devuelve 7 puntos de más.',
      'Una armadura ya no figura como puesta por tener un nombre parecido a otra.'
    ],
    filesTouched: ['data/homebrew-src/corgo77/armor.json', 'data/homebrew-src/corgo77/gear.json', 'data/homebrew-src/corgo77/drugs.json', 'data/homebrew-src/corgo77/cyberware.json', 'data/homebrew-src/corgo77/programs.json', 'scripts/gen_homebrew.py', 'frontend/src/data/homebrew/corgo77Index.ts', 'frontend/src/data/homebrew/corgo77Fbc.ts', 'frontend/src/data/homebrew/types.ts', 'frontend/src/engine/cyberwareNeeds.ts', 'frontend/src/engine/fbcTherapy.ts', 'frontend/src/engine/durabilityItems.ts', 'frontend/src/store/persistence.ts', 'frontend/src/store/useCharacterStore.ts', 'frontend/src/features/cyberware/CyberwareRipperdocView.tsx', 'frontend/src/features/cyberware/GoingMetalBanner.tsx', 'frontend/src/features/cyberware/ripperdocZones.tsx', 'frontend/src/features/compendium/CompendiumView.tsx', 'frontend/src/engine/__tests__/homebrewGearAndCyber.test.ts'],
    metricsBadge: 'v5.53.0 • Homebrew'
  },
  {
    version: 'v5.52.0',
    date: '2026-12-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Tienda',
    title: 'Tienda homebrew: las armas de Corgo\'s 77',
    summary: 'La Tienda suma un botón Homebrew con 309 ítems de Corgo\'s 77 Collection V3, hecho por la comunidad y no oficial. Va aparte del catálogo oficial y siempre con su sello violeta.',
    highlights: [
      '151 armas, 144 accesorios y mods, y 14 municiones, con la página del PDF.',
      'Las armas se compran, se equipan y tiran con sus propios números. Los efectos especiales se aplican a mano.',
      'Lo que no tiene precio fijo no se compra: entra con Loot.',
      'El bestiario del GM se filtra por Todos, Oficial u Homebrew.'
    ],
    filesTouched: ['data/homebrew-src/corgo77/weapons.json', 'data/homebrew-src/corgo77/attachments.json', 'data/homebrew-src/corgo77/ammunition.json', 'scripts/gen_homebrew.py', 'frontend/src/data/homebrew/corgo77.json', 'frontend/src/data/homebrew/corgo77Groups.ts', 'frontend/src/data/homebrew/homebrewIds.ts', 'frontend/src/engine/homebrewCatalog.ts', 'frontend/src/engine/catalogFilter.ts', 'frontend/src/engine/combatEngine.ts', 'frontend/src/engine/ammoUnits.ts', 'frontend/src/data/rangeTables.ts', 'frontend/src/components/HomebrewBadge.tsx', 'frontend/src/features/compendium/CompendiumView.tsx', 'frontend/src/features/compendium/CatalogSidebar.tsx', 'frontend/src/features/gm/EnemiesCompendiumPanel.tsx', 'frontend/src/features/nightcity/NightCityInventory.tsx', 'frontend/src/engine/__tests__/homebrewCatalog.test.ts'],
    metricsBadge: 'v5.52.0 • Homebrew'
  },
  {
    version: 'v5.51.1',
    date: '2026-12-11',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Tienda',
    title: 'Categorías de precio como en el libro',
    summary: 'Las categorías de precio siguen la regla del libro, el creador cobra lo mismo en la lista y en el carrito, y ocho piezas que solo existen en las fichas de los Folios dejan de venderse.',
    highlights: [
      'Un ítem de 250 €$ es Premium: no sube a Expensive hasta los 500.',
      'Sin Fixer, el carrito del creador ya no cobra doble lo que es Premium.',
      'Ocho piezas de los Folios salen de las tiendas; las fichas que las tienen las conservan.'
    ],
    filesTouched: ['frontend/src/data/folioOnlyCyberware.ts', 'frontend/src/data/catalogGroups.ts', 'frontend/src/data/core-rules.cprpack.json', 'frontend/src/data/cyberwareRequirements.ts', 'frontend/src/engine/creatorShop.ts', 'frontend/src/engine/acpa.ts', 'frontend/src/engine/catalogFilter.ts', 'frontend/src/engine/__tests__/priceCategory.test.ts', 'frontend/src/features/compendium/CatalogSidebar.tsx', 'frontend/src/features/creator/steps/GearStep.tsx', 'frontend/src/features/cyberware/CyberwareRipperdocView.tsx', 'scripts/gen_catalog_taxonomy.py'],
    metricsBadge: 'v5.51.1 • Arreglo'
  },
  {
    version: 'v5.51.0',
    date: '2026-12-11',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Tienda',
    title: 'Precio, era y requisitos en la Tienda',
    summary: 'El panel de la Tienda suma precio y era. Cada ciberware avisa qué pieza base pide y si la tenés, sin bloquear la compra. Los vehículos y las ACPA ahora están en el mismo catálogo.',
    highlights: [
      'Precio por categoría del Core p.385, y Lo que puedo pagar según tu saldo.',
      'Era: 2045, 2077 o todas.',
      'Avisos como: Pide 2 Cybereye, tenés 1.',
      '48 vehículos y 10 ACPA con los mismos filtros de PDF y precio.'
    ],
    filesTouched: ['frontend/src/data/cyberwareRequirements.ts', 'frontend/src/data/vehicleRows.ts', 'frontend/src/engine/cyberwareNeeds.ts', 'frontend/src/engine/catalogFilter.ts', 'frontend/src/engine/__tests__/cyberwareNeeds.test.ts', 'frontend/src/engine/__tests__/catalogFilter.test.ts', 'frontend/src/features/compendium/CatalogSidebar.tsx', 'frontend/src/features/compendium/CompendiumView.tsx', 'frontend/src/features/compendium/VehicleCatalogList.tsx', 'frontend/src/features/compendium/AcpaCatalog.tsx'],
    metricsBadge: 'v5.51.0 • Tienda'
  },
  {
    version: 'v5.50.0',
    date: '2026-12-11',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Tienda',
    title: 'La Tienda, ordenada por PDF, por pieza y por tipo',
    summary: 'La Tienda tiene un panel al costado para elegir tipo, subtipo y PDF, con la cantidad de ítems de cada opción. El ciberware se separa por parte del cuerpo y por pieza: primero la base, como el Cybereye, y después sus opciones. En el celular el panel se abre con el botón Filtros.',
    highlights: [
      'Un filtro por cada uno de los 18 PDFs; podés marcar varios a la vez.',
      'Ciberware en 21 grupos: Cybereyes, Cyberaudio, Cyberarms, Manos, Cyberfingers, Cyberlegs, Chipware y más.',
      'Armas por clase, y equipo, drogas, munición y programas por tipo.',
      'El sello de cada ítem dice de qué PDF sale.'
    ],
    filesTouched: ['scripts/gen_catalog_taxonomy.py', 'frontend/src/data/catalogGroups.ts', 'frontend/src/data/catalogSources.ts', 'frontend/src/engine/catalogFilter.ts', 'frontend/src/engine/__tests__/catalogFilter.test.ts', 'frontend/src/features/compendium/CatalogSidebar.tsx', 'frontend/src/features/compendium/CompendiumView.tsx', 'frontend/src/features/nightcity/nightcity.css'],
    metricsBadge: 'v5.50.0 • Tienda'
  },
  {
    version: 'v5.49.3',
    date: '2026-12-11',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Corrección',
    title: 'Lo que comprás en la Tienda llega a la ficha',
    summary: 'Comprar programas, munición, accesorios, drogas o equipo en la Tienda cobraba y no sumaba el ítem. Ya entra al Inventario y la compra queda en los movimientos de €$. Si pagaste algo que nunca te llegó, pedile al GM que te lo dé.',
    highlights: [
      'Los cinco tipos que fallaban entran al Inventario.',
      'El filtro 2077 CEMK muestra sus 35 ítems; antes mostraba 0.',
      'La munición suma las unidades que dice el libro: 10 balas, 1 granada, 50 de Junk y 100 de Small Game.'
    ],
    filesTouched: ['frontend/src/features/compendium/CompendiumView.tsx', 'frontend/src/store/useCharacterStore.ts', 'frontend/src/engine/ammoUnits.ts', 'frontend/src/engine/__tests__/shopPurchase.test.ts'],
    metricsBadge: 'v5.49.3 • Compras'
  },
  {
    version: 'v5.49.2',
    date: '2026-12-05',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Publicación',
    title: 'Las actualizaciones se ven enseguida',
    summary: 'Al publicar una versión nueva, la página la muestra al abrirla o recargarla, sin esperar una hora ni apretar Ctrl+F5. Si tenías la app abierta desde antes y una sección no carga, la página se recarga sola una vez.',
    highlights: [
      'La página ya no queda guardada en el navegador: siempre se pide la última.',
      'Los archivos de cada versión se guardan un año, porque cambian de nombre en cada publicación.',
      'Una pestaña vieja que pide una sección que ya no existe se recarga sola, una sola vez.'
    ],
    filesTouched: ['frontend/firebase.json', 'frontend/src/main.tsx'],
    metricsBadge: 'v5.49.2 • Caché'
  },
  {
    version: 'v5.49.1',
    date: '2026-12-04',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Interfaz',
    title: 'Imágenes de armas, equipo y ciberware',
    summary: 'La Tienda, la Ficha, Combate y Cyber muestran imágenes de las armas, las armaduras, el equipo y el ciberware. Cuando el libro no dibuja una pieza, se usa una parecida y lo dice al pasar el mouse por encima. Las que no tienen imagen siguen con su ícono. También se corrigen algunos bordes y fondos que tenían los colores del estilo anterior.',
    highlights: [
      'Imagen en 221 de las 245 armas, en las 32 armaduras, en 161 piezas de equipo y en 185 de ciberware.',
      'Cyber con el cuerpo en rojo, e íconos nuevos para cada STAT.',
      'Los bordes y fondos transparentes ya usan los colores Night City.'
    ],
    filesTouched: ['frontend/plugins/localCyberwareIcons.ts', 'frontend/plugins/themeColors.ts', 'frontend/src/components/localArt.ts'],
    metricsBadge: 'v5.49.1 • Imágenes'
  },
  {
    version: 'v5.49.0',
    date: '2026-12-04',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Interfaz',
    title: 'Toda la app al estilo Night City',
    summary: 'La app cambia de cara: vino, rojo y celeste, con letra más grande, en todas las secciones. La Ficha junta las skills por STAT y muestra armas, armadura y equipo en un solo inventario. Cyber pone el cuerpo en el medio, con la Humanidad y la armadura en barras a los costados. Tus fichas, tus datos y las reglas son los mismos. Si preferís la versión clásica, está en el botón "Versión", arriba de cada sección.',
    highlights: [
      'Ficha: skills por STAT con buscador y favoritas, e inventario con colores según el precio.',
      'Cyber: barra de Humanidad con el tope por terapia, y barra de SP de cabeza y torso con lo perdido en rojo.',
      'Combate: una sola lista de módulos; con el alfiler dejás fijos los que usás. Si habías acomodado los paneles, hay que hacerlo de nuevo.',
      'El módulo Rol muestra tu rol y explica cada habilidad, con su página del libro.',
      'Cada pieza de ciberware tiene su propio ícono.'
    ],
    filesTouched: ['frontend/src/features/nightcity/', 'frontend/plugins/themeColors.ts', 'frontend/src/App.tsx', 'frontend/src/features/combat/CombatHudView.tsx', 'frontend/src/features/cyberware/CyberwareIcon.tsx', 'frontend/src/data/roleHelp.ts'],
    metricsBadge: 'v5.49.0 • Night City'
  },
  {
    version: 'v5.48.0',
    date: '2026-11-25',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Bestiario',
    title: "Drones y robots de Corgo's 77 (homebrew, con sello)",
    summary: "El bestiario del GM suma 33 máquinas de Corgo's 77 Collection V3, un homebrew de la comunidad (no oficial): drones aéreos, robots, mechs, torretas y drones personales, con el Militech Chimera como jefe. Se ven siempre con el sello violeta 🧪 HOMEBREW y borde punteado, y se pueden filtrar por fuente. No tienen STATs: muestran MOVE, HP, SP y Combat Number, y en la mesa tiran todo con su Combat Number. Las armas homebrew del PDF no entran al catálogo; solo están dentro de cada ficha.",
    highlights: [
      'Fuente nueva "Corgo\'s 77 (homebrew)" en el filtro del bestiario y nota de licencia en cada ficha.',
      'Ficha de máquina: MOVE, HP, SP, Combat Number, cómo contrarrestarla, alcance y costo.',
      'Las 9 Critical Injuries que los drones ignoran van como regla especial escrita.',
      'Data Packs cuenta los homebrew aparte de los enemigos canon.'
    ],
    filesTouched: ['data/enemies-src/corgo77.json', 'scripts/gen_enemies.py', 'frontend/src/data/enemies/corgo77.ts', 'frontend/src/data/enemiesCatalog.ts', 'frontend/src/features/gm/EnemiesCompendiumPanel.tsx'],
    metricsBadge: 'v5.48.0 • Corgo homebrew'
  },
  {
    version: 'v5.47.1',
    date: '2026-11-21',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa',
    title: 'La extensión de Owlbear pasa a ser un proyecto aparte',
    summary: 'La extensión de coberturas para Owlbear Rodeo sale del Omni-Deck y pasa a tener su propio proyecto y su propio sitio. El Omni-Deck no cambia para quien lo usa: la tabla de cobertura del Core p.182 sigue en la cheat sheet y en el HUD. Si ya la tenías instalada en Owlbear, hay que cambiar la dirección del manifest por la del proyecto nuevo.',
    highlights: [
      'El Omni-Deck ya no incluye archivos ni dependencias de Owlbear.',
      'La extensión tiene una copia de la tabla y las reglas de cobertura; los dos lados avisan que se mantienen iguales.'
    ],
    filesTouched: ['frontend/vite.config.ts', 'frontend/firebase.json', 'frontend/package.json', 'frontend/src/data/coverTable.ts', 'frontend/src/engine/cover.ts'],
    metricsBadge: 'v5.47.1 • Owlbear aparte'
  },
  {
    version: 'v5.47.0',
    date: '2026-11-21',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa',
    title: 'Extensión de Owlbear Rodeo para coberturas',
    summary: 'Nueva extensión para jugar con mapa en Owlbear Rodeo. El GM elige un objeto del mapa y lo marca como cobertura (material y grosor del Core p.182); arriba aparece una etiqueta con sus HP que ve toda la mesa. Cualquier jugador le carga daño: a 0 queda DESTRUIDA y el daño que sobra se pierde. El GM puede restaurarla o quitarla. No toca las fichas ni la nube de la app: los datos viven en el mapa de Owlbear.',
    highlights: [
      'Menú "Cobertura" en cada objeto: el GM marca, todos dañan.',
      'Etiqueta con HP que cambia de color y avisa cuánto daño se pierde.',
      'Panel con las coberturas de la escena y la tabla del Core p.182.',
      'Se instala pegando la URL del manifest en el perfil de Owlbear; los jugadores la reciben solos.'
    ],
    filesTouched: ['frontend/src/owlbear/', 'frontend/owlbear/', 'frontend/vite.config.ts', 'frontend/firebase.json'],
    metricsBadge: 'v5.47.0 • Owlbear'
  },
  {
    version: 'v5.46.0',
    date: '2026-11-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Combate',
    title: 'Cobertura con los HP del libro',
    summary: 'La tabla de cobertura ahora es la del Core p.182: Steel, Stone, Bulletproof Glass, Concrete, Wood y Plaster/Foam/Plastic, cada una fina o gruesa. Se borraron los materiales y HP inventados. En el HUD de combate, el panel del escudo deja elegir material y grosor de la cobertura (antes tenía tres botones con 15, 25 y 35 que no salían del libro). La cobertura que tenías guardada se reinicia al Escudo Antibalas.',
    highlights: [
      'Cheat sheet: tabla del Core p.182 con los ejemplos de p.183 y la regla del daño que sobra (se pierde, salvo explosivos).',
      'HUD: material + Fina/Gruesa; Yeso fino aparece como "no cubre".',
      'Aviso del acero: Martial Arts y Brawling no lo dañan sin Cyberarm o BODY 10.',
      'Primer paso del plan 29 (extensión de Owlbear para coberturas).'
    ],
    filesTouched: ['frontend/src/data/coverTable.ts', 'frontend/src/engine/cover.ts', 'frontend/src/data/rulesCheatSheet.ts', 'frontend/src/features/combat/CombatHudView.tsx'],
    metricsBadge: 'v5.46.0 • Cobertura canon'
  },
  {
    version: 'v5.45.0',
    date: '2026-11-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Equipo',
    title: 'Everyday Items: 27 cosas de todos los días y el Dinghy',
    summary: 'El Compendio y la tienda suman 27 ítems del DLC Everyday Items: el Chop (credit chip), cigarrillos, la bebida EndurU, el Danshi Badgemaker, el Militech Armor Patch Kit, el Petrochem SpeedFill, los Trodes, el Kiroshi Multiscope y más. Sus efectos van escritos en cada ítem. Además, el Dinghy entra a la lista de vehículos como bote, y se puede comprar para el garaje.',
    highlights: [
      '27 ítems de equipo (Everyday Items pp.3-6).',
      'Dinghy: vehículo acuático de 500eb (p.4).',
      'Filtro "Acuático" siempre visible en la lista de vehículos.'
    ],
    filesTouched: ['frontend/src/data/core-rules.cprpack.json', 'frontend/src/data/interfaceRedVehicles.ts', 'frontend/src/features/compendium/VehicleCatalogList.tsx'],
    metricsBadge: 'v5.45.0 • Everyday Items'
  },
  {
    version: 'v5.44.0',
    date: '2026-11-14',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Bestiario',
    title: 'Everyday People: los 20 civiles de Night City',
    summary: 'El bestiario del GM suma 20 civiles de Night City, como el Bartender, el Bouncer, el Taxi Driver o el Wage Slave, cada uno con sus variantes. Se filtran con el botón "Civiles". El libro usa una ficha corta, así que los STATs que no da se ven como "—". El creador de PNJ guiado suma la plantilla "Civil", para que el GM arme los suyos.',
    highlights: [
      '20 civiles con ficha abreviada y variantes (Everyday People pp.3-12).',
      'Botón "Civiles" en el bestiario del GM.',
      'Plantilla "Civil" en el creador de PNJ (p.2).'
    ],
    filesTouched: ['data/enemies-src/everyday-people.json', 'frontend/src/data/enemies/everyday-people.ts', 'frontend/src/data/npcCreationGuidelines.ts'],
    metricsBadge: 'v5.44.0 • Everyday People'
  },
  {
    version: 'v5.43.0',
    date: '2026-11-14',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Ciberware',
    title: 'Cyberware Enhancements: mejoras para Gorilla Arms, Mantis Blades y Monowire',
    summary: 'Los PJ de 2077 pueden comprar en el Ripperdoc una mejora para sus Gorilla Arms, Mantis Blades o Monowire. Hay 9 en total y va una por ciberware. En el HUD, los efectos van solos: Double-Edged y Barbed Line te dejan tirar 2 o 3 veces en la tabla de Críticas y elegir, Pneumatic Actuation sube el crítico a +10 y Tungsten Reinforcement le da dos modos a la Gorilla Arm. Además, el Monowire ya tiene su arma.',
    highlights: [
      '9 mejoras de CEMK DLC 02 (pp.1-3) en el Ripperdoc, solo 2077.',
      'Críticas para elegir, +5 de Pneumatic y modos de Tungsten en el HUD.',
      'Arma Monowire (CEMK p.35).'
    ],
    filesTouched: ['frontend/src/data/cemkCyberwareEnhancements.ts', 'frontend/src/features/cyberware/CyberwareEnhancementsPanel.tsx', 'frontend/src/features/combat/CritChoicePicker.tsx'],
    metricsBadge: 'v5.43.0 • Cyberware Enhancements'
  },
  {
    version: 'v5.42.0',
    date: '2026-11-14',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Herramientas de rol',
    title: 'Invented Tech Upgrades: mejoras de los Techs de Night City',
    summary: 'En NET & ROLES, en el rol Tech, hay un panel con las 18 mejoras inventadas de 6 Techs de Night City (Android Ace, Never Naughty Nedd y otros). Calcula el precio: si la instala el Tech, suma 50% de mano de obra; si comprás el kit, la instala el Tech del grupo. La mejora queda anotada en la ficha y, si es un arma, se ve en su tarjeta del Street Lab. El GM tiene el termómetro de precios para las mejoras que inventen en la mesa.',
    highlights: [
      '18 mejoras con DV, costos y efecto (Invented Tech Upgrades Guide pp.5-9).',
      'Calculadora de precio con mano de obra o kit (p.3).',
      'Termómetro de precios para el GM (p.4).'
    ],
    filesTouched: ['frontend/src/data/inventedTechUpgrades.ts', 'frontend/src/features/roles/InventedTechUpgradesPanel.tsx'],
    metricsBadge: 'v5.42.0 • Invented Tech Upgrades'
  },
  {
    version: 'v5.41.0',
    date: '2026-11-14',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Reglas',
    title: 'Going Quiet: Flash of Luck, netrunning en sigilo y equipo de espionaje',
    summary: 'Llega el DLC Going Quiet. Flash of Luck es una regla opcional que prende el GM: gastás Luck para que tu PJ haya hecho antes algo que ayuda ahora (1 vez por Beat, 3 por misión) y aparece en la bandeja de Luck del HUD. El corredor de NET suma el netrunning en sigilo: entrar sin que te vean, esquivar Black ICE y esconderte de los Watchers. Y el Compendio tiene los 14 ítems de espionaje, como el Ghostsuit, el micrófono láser y el Translation Chip.',
    highlights: [
      'Flash of Luck (Going Quiet p.3), apagada hasta que la prende el GM.',
      'Netrunning en sigilo (pp.4-5) en el corredor de NET.',
      '14 ítems de espionaje en el Compendio (pp.5-7).'
    ],
    filesTouched: ['frontend/src/engine/flashOfLuck.ts', 'frontend/src/engine/netStealth.ts', 'frontend/src/features/combat/FlashOfLuckPanel.tsx', 'frontend/src/features/netroles/NetStealthPanel.tsx'],
    metricsBadge: 'v5.41.0 • Going Quiet'
  },
  {
    version: 'v5.40.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Herramientas GM',
    title: 'Creador de PNJ guiado',
    summary: 'El botón "Crear PNJ personalizado" del bestiario ahora abre un asistente de 6 pasos con las guías de Danger Gal Dossier: elegís si es Mook, Lieutenant, Mini-Boss o Boss (y si es Hardened), y te muestra cuántos puntos de STAT y skill repartir, el HP y SP sugeridos y el presupuesto de equipo. Avisa si te salís de la plantilla, pero te deja guardar igual, porque el libro dice que son guías. Se ve en CEMK 2077 como las fichas del libro.',
    highlights: [
      'Plantillas Mook, Lieutenant, Mini-Boss y Boss, con Hardening (Danger Gal Dossier p.152).',
      'Contadores de puntos de STAT y skill, y bases comparadas con lo sugerido.',
      'Cierra el plan de Danger Gal Dossier.'
    ],
    filesTouched: ['frontend/src/data/npcCreationGuidelines.ts', 'frontend/src/features/gm/GuidedNpcCreator.tsx'],
    metricsBadge: 'v5.40.0 • Danger Gal • Creador de PNJ'
  },
  {
    version: 'v5.39.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: 'Danger Gal: equipo, vehículos y la NET del CrAB Lord',
    summary: 'El Compendio suma los 4 ítems de Danger Gal que faltaban (una pistola de munición mezclada, la MicroCutie, la bicicleta y la Smart Lens) y los otros 27 del libro llevan su página como segunda fuente. Las fichas de Team Monster, Trauma Team y Zoners muestran su vehículo (Herakles, Mi-60 y Chupacabra) y el GM tiene la NET portátil del CrAB Lord. Se borraron un SMG y una NET de Danger Gal que eran inventados.',
    highlights: [
      '4 ítems nuevos en el Compendio (Danger Gal Dossier pp.144-148).',
      'Vehículos de facción en el bestiario (pp.112, 120, 139).',
      'NET portátil del CrAB Lord (p.42).'
    ],
    filesTouched: ['frontend/src/data/core-rules.cprpack.json', 'frontend/src/data/dangerGalFactions.ts', 'frontend/src/data/netArchitecturesDangerGal.ts'],
    metricsBadge: 'v5.39.0 • Danger Gal • New Gear'
  },
  {
    version: 'v5.38.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: 'Danger Gal: las 118 fichas completas',
    summary: 'Se completa el bestiario de Danger Gal Dossier con los Sightseers, Team Monster, el escuadrón de Trauma Team, los Tyger Claws, los Zoners y los dos agentes de Arasaka de la aventura. Son las 118 fichas del libro, todas jugables en CEMK 2077, con 8 netrunners que tienen Quickhacks.',
    highlights: [
      '39 PNJ más (Danger Gal Dossier pp.100-142 y 165-166): 118 en total.',
      'Nivel y rol revisados contra la lista oficial del libro.'
    ],
    filesTouched: ['data/enemies-src/danger-gal.json', 'frontend/src/data/enemies/danger-gal.ts'],
    metricsBadge: 'v5.38.0 • Danger Gal • 118 fichas'
  },
  {
    version: 'v5.37.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: 'Danger Gal: 37 fichas más',
    summary: 'Suman 37 fichas reales de Danger Gal Dossier: Generation Red, Maelstrom, la NCPD del Precinct #1, el equipo de Fiona Hayes de Network 54 y los Piranhas. Como las anteriores, se juegan en CEMK 2077 y tienen su ficha RED original. Ya hay 79 de las 118 del libro.',
    highlights: [
      '37 PNJ canon con página (Danger Gal Dossier pp.58-98).',
      'Dos erratas del libro anotadas en su ficha (Flenser y Stringer).'
    ],
    filesTouched: ['data/enemies-src/danger-gal.json', 'frontend/src/data/enemies/danger-gal.ts'],
    metricsBadge: 'v5.37.0 • Danger Gal • 79 fichas'
  },
  {
    version: 'v5.36.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: 'Danger Gal: las primeras 42 fichas',
    summary: 'Llegan las primeras 42 fichas reales de Danger Gal Dossier: 6th Street, los Bozos, la Puma Squad, las Digital Divas y los Edgerunners. Todas se juegan en CEMK 2077 (Neuroport, hackeables y Quickhacks para los netrunners) y tienen su ficha RED original. Se borraron del bestiario las 95 fichas de "Danger Gal" que no eran del libro.',
    highlights: [
      '42 PNJ canon con página (Danger Gal Dossier pp.10-56).',
      'Porte CEMK de todos, con Quickhacks para Pantera, Firewall y CrAB Lord.',
      'Fuera del bestiario las 95 fichas inventadas.'
    ],
    filesTouched: ['data/enemies-src/danger-gal.json', 'frontend/src/data/enemies/danger-gal.ts', 'frontend/src/data/enemiesCatalog.ts'],
    metricsBadge: 'v5.36.0 • Danger Gal • 42 fichas'
  },
  {
    version: 'v5.35.1',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa',
    title: 'El bestiario es solo del GM',
    summary: 'Para que los jugadores no se spoileen: el bestiario con todos los PNJ y las fichas de facción ya no se ve desde la pestaña de combate de un jugador. En una mesa lo decide el rol de la campaña; sin mesa, el PIN del GM. El Fixer jugador regatea contra fichas guardadas o con los números que le pase el GM.',
    highlights: [
      'Bestiario y facciones ocultos para los jugadores.',
      'El Haggle del Fixer jugador ya no lista el catálogo de enemigos.'
    ],
    filesTouched: ['frontend/src/features/combat/CombatHudView.tsx', 'frontend/src/features/gm/EnemiesCompendiumPanel.tsx', 'frontend/src/features/roles/FixerPanel.tsx'],
    metricsBadge: 'v5.35.1 • solo GM'
  },
  {
    version: 'v5.35.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: 'Danger Gal: las 15 facciones canon',
    summary: 'Empieza el Danger Gal Dossier. El bestiario tiene ahora las 15 facciones reales del libro: tocando una ves su base, su historia reciente, sus recursos y sus objetivos, con página. Las que aparecen en la guía de 2077 de CEMK dicen además cómo están en 2077. La lista anterior de facciones era inventada y se borró. Las 118 fichas de PNJ llegan en las próximas versiones.',
    highlights: [
      'Ficha de cada facción en el bestiario (Danger Gal Dossier pp.9-142).',
      'Línea "En 2077" para 6 facciones (Edgerunners Handbook de CEMK pp.24-31).',
      'Se borró la lista de facciones inventada.'
    ],
    filesTouched: ['frontend/src/data/dangerGalFactions.ts', 'frontend/src/features/gm/EnemiesCompendiumPanel.tsx', 'frontend/src/data/enemiesCatalog.ts'],
    metricsBadge: 'v5.35.0 • Danger Gal • 15 facciones'
  },
  {
    version: 'v5.34.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: 'Nivel mercenario: Solo of Fortune 2045',
    summary: 'Cierra el Interface RED Vol. 5. Tu ficha tiene ahora un presupuesto operativo para las misiones mercenarias: comprás con la plata del empleador y, al terminar, lo comprado vuelve al armory y lo que sobra se pierde. El GM tiene una pestaña nueva con las reglas de nivel mercenario y las dos misiones del libro, Georgia On My Mind y Trouble in Tanzania, con la NET del rancho McAlister.',
    highlights: [
      'Presupuesto operativo en la ficha (IR5 p.108).',
      'Reglas de nivel mercenario y 2 misiones en TABLAS DEL GM (IR5 pp.106-108, 144-147).',
      'NET del rancho McAlister en NET & ROLES (IR5 p.145).'
    ],
    filesTouched: ['frontend/src/data/gmTables/solo-of-fortune.ts', 'frontend/src/features/sheet/OpBudgetPanel.tsx', 'frontend/src/data/netArchitecturesInterfaceRed.ts'],
    metricsBadge: 'v5.34.0 • IR5 • plan 31 completo'
  },
  {
    version: 'v5.33.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: 'Cyberpets',
    summary: 'Las 8 Cyberpets® de Biotechnica llegan al bestiario, del Datarabbit al Cyberbear. También podés tener la tuya: la sección Mascota de la ficha la compra, lleva su HP, su Lifestyle mensual y las camas que ocupa, te dice si te obedece según tu Animal Handling y te deja instalarle ciberware y entrenarla.',
    highlights: [
      '8 Cyberpets en el bestiario, como enemigos o actores (IR5 pp.74-81).',
      'Sección Mascota en la ficha: compra, Lifestyle, Housing y obediencia (IR5 pp.72-73).',
      'Ciberware para la mascota, con sus ranuras y el entrenamiento (IR5 p.73).'
    ],
    filesTouched: ['frontend/src/data/cyberpets.ts', 'frontend/src/engine/cyberpets.ts', 'frontend/src/features/sheet/PetPanel.tsx'],
    metricsBadge: 'v5.33.0 • IR5 • 8 mascotas'
  },
  {
    version: 'v5.32.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Reglas',
    title: 'Investigaciones y Focus',
    summary: 'Llega el sistema de investigación del Interface RED Vol. 5. Cada PJ tiene Focus, que se gasta resolviendo misterios y se recupera descansando. El GM tiene un tracker de misterios en el Modo GM: arma la Complexity, las pistas y los obstáculos, carga las Evidence Checks y la app baja la Complexity o el Focus del PJ. Trae los 2 misterios de ejemplo del libro.',
    highlights: [
      'Focus en la ficha, con Deduction y descanso (IR5 p.63).',
      'Tracker de misterios del GM, guardado en la mesa online (IR5 pp.64-67).',
      'Los misterios de ejemplo Grab and Smash y Someone Stole It First! (IR5 pp.69-70).'
    ],
    filesTouched: ['frontend/src/engine/mystery.ts', 'frontend/src/features/gmmode/MysteryTracker.tsx', 'frontend/firestore.rules'],
    metricsBadge: 'v5.32.0 • IR5 • Focus'
  },
  {
    version: 'v5.31.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Reglas',
    title: 'Durabilidad y mantenimiento',
    summary: 'Las reglas opcionales de "Breaking Your Stuff" llegan a la ficha. Cada arma, armadura, implante, ítem de la mochila o vehículo puede quedar Damaged, Destroyed o Destroyed Beyond Repair. Tu Lifestyle (con el +1 de tu Rol) lo mantiene solo o te pide una tirada al mes. Un ítem dañado puede fallar con su tabla, y vale menos al venderlo.',
    highlights: [
      'Panel de mantenimiento en ARSENAL & BLINDAJE y en el Ripperdoc (IR5 pp.5-7).',
      'Las 11 tablas de fallas, con su duración y el jury rig del Maker (IR5 pp.8-12).',
      'Valor de venta según el estado del ítem (IR5 p.5).'
    ],
    filesTouched: ['frontend/src/engine/maintenance.ts', 'frontend/src/data/malfunctionTables.ts', 'frontend/src/features/sheet/DurabilityPanel.tsx'],
    metricsBadge: 'v5.31.0 • IR5 • 11 tablas'
  },
  {
    version: 'v5.30.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Herramientas del GM',
    title: 'Screamsheets, Gunpath y referencias del IR5',
    summary: 'Tres pestañas nuevas en TABLAS DEL GM: un generador de screamsheets para armar noticias con sus campos y copiarlas a los jugadores, Gunpath para inventar un arma con fabricante, calidad, accesorios y costo (y equiparla al PJ), y las referencias de roller derby, el Hiring Hall, los parámetros de misión y el hackeo de Agents.',
    highlights: [
      'Screamsheet: tipo, intro, cuerpo, cierre, titular y firma, con campos para completar (IR5 pp.83-96).',
      'Gunpath: fabricante, tipo, calidad, accesorios y nombre, con el costo y su Categoría (IR5 pp.48-53).',
      'Referencias: roller derby, Hiring Hall, parámetros de misión y DV para hackear Agents.'
    ],
    filesTouched: ['frontend/src/engine/screamsheet.ts', 'frontend/src/engine/gunpath.ts', 'frontend/src/features/gmtables/GmTablesView.tsx'],
    metricsBadge: 'v5.30.0 • IR5 • 3 pestañas'
  },
  {
    version: 'v5.29.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: "Toggle's Temple, Agents y REDmas",
    summary: "Llegan al Compendio 101 ítems del Interface RED Vol. 5: la armería de Toggle's Temple (62 armas con su calidad, sus ranuras y sus accesorios de fábrica), los Agents y sus apps, el Breacher para hackearlos, los regalos de 12 Days of REDmas, el equipo de roller derby y dos ciberware nuevos. Un arma de Calidad Excelente ya suma su +1 al ataque.",
    highlights: [
      "62 armas de Toggle's Temple con calidad, ranuras y accesorios de fábrica (IR5 pp.37-59).",
      'Agents, apps, Breacher e Internal Agents (IR5 pp.28-33).',
      "12 Days of REDmas, con la tabla de rango del Nat's Long-Barreled Pistol (IR5 pp.98-101)."
    ],
    filesTouched: ['frontend/src/data/core-rules.cprpack.json', 'frontend/src/data/weaponAttachmentsAndTechData.ts', 'frontend/src/data/rangeTables.ts'],
    metricsBadge: 'v5.29.0 • IR5 • 101 ítems'
  },
  {
    version: 'v5.28.0',
    date: '2026-11-13',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Modo GM',
    title: 'Enemigos en ACPA',
    summary: 'El GM ya puede subir a cualquier enemigo del encuentro a una de las 10 ACPA. Suma sus armas Onboard al ataque, los golpes los absorbe la ACPA hasta que queda destruida y los mods de REF y DEX se aplican solos. Si lo sacás del combate, el actor guardado se acuerda de su ACPA y de cuánto daño tiene.',
    highlights: [
      'Subir, bajar, reparar y la crítica de 5 al piloto, desde la fila del enemigo (IR5 p.133).',
      'Armas Onboard de las 10 ACPA listas para atacar (IR5 pp.138-142).',
      'El actor guardado vuelve con su ACPA, su HP y su SP.'
    ],
    filesTouched: ['frontend/src/engine/acpaActors.ts', 'frontend/src/store/encounterStore.ts', 'frontend/src/features/gmmode/GmActorsPanels.tsx'],
    metricsBadge: 'v5.28.0 • ACPA • Modo GM'
  },
  {
    version: 'v5.27.0',
    date: '2026-11-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Combate',
    title: 'ACPA: subite y pilotea',
    summary: 'Tu personaje ya puede tener y pilotear una ACPA. Asignala desde el Compendio o desde ARSENAL & BLINDAJE, entrá con 1 Acción y los golpes que recibas, del HUD o del GM, los absorbe la ACPA. Una crítica te hace 5 de daño por el feedback neural (0 si sos FBC). Tus REF, DEX y MOVE llevan los mods de la ACPA, y el GM y la party te ven "En ACPA" con su HP y SP.',
    highlights: [
      'Entrar y salir, daño a la ACPA y crítica de 5 al piloto (IR5 pp.133-134).',
      'REF, DEX, MOVE y BODY del piloto con los mods de la ACPA (IR5 p.134).',
      'Reparación con su DV y tiempo (IR5 p.135); la party y el Modo GM la muestran.'
    ],
    filesTouched: ['frontend/src/engine/acpa.ts', 'frontend/src/features/sheet/AcpaPanel.tsx', 'frontend/src/features/gm/gmDamage.ts'],
    metricsBadge: 'v5.27.0 • ACPA • IR5 pp.133-135'
  },
  {
    version: 'v5.26.0',
    date: '2026-11-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: 'ACPA: el armador y las 10 de fábrica',
    summary: 'El Compendio suma la pestaña ACPA: armá tu propia armadura de poder eligiendo frame, shell, tunings y armas o ciberware Onboard, con HP, SP, BODY, mods y costo calculados, y mirá las 10 ACPA de fábrica de Solo of Fortune 2045. Donde el libro tiene erratas, la app usa el valor que dan las reglas de armado y te muestra lo impreso.',
    highlights: [
      'Armador de ACPA con el costo y la disponibilidad del libro (IR5 pp.135-136).',
      'Las 10 ACPA de fábrica, de la Grasshopper al Boris (IR5 pp.138-142).',
      'Motor de daño, crítica, reparación y fatiga listo para pilotearlas (IR5 pp.133-135).'
    ],
    filesTouched: ['frontend/src/data/acpaData.ts', 'frontend/src/engine/acpa.ts', 'frontend/src/features/compendium/AcpaCatalog.tsx'],
    metricsBadge: 'v5.26.0 • ACPA • IR5 pp.133-142'
  },
  {
    version: 'v5.25.0',
    date: '2026-11-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido',
    title: 'Solo of Fortune 2045: el arsenal pesado',
    summary: 'Llega el arsenal de Solo of Fortune 2045 (Interface RED Vol. 5): ametralladoras, el railgun Deathwind, escopetas y pistolas automáticas, accesorios, munición especial, cargas C9, Metalgear liviano, híbrido y pesado, señuelos térmicos y las drogas de Combat Chemistry. Las armas nuevas usan las tablas de rango expandidas del libro y el Autofire de Machine Gun y Machine Pistol.',
    highlights: [
      '13 armas, 8 accesorios y 12 municiones y explosivos (IR5 pp.111-127).',
      'Tablas de rango expandidas y Autofire de Machine Gun y Machine Pistol (IR5 p.113).',
      'Metalgear con penalización distinta a REF, DEX y MOVE (IR5 p.123).'
    ],
    filesTouched: ['frontend/src/data/core-rules.cprpack.json', 'frontend/src/data/rangeTables.ts', 'frontend/src/engine/characterEngine.ts'],
    metricsBadge: 'v5.25.0 • Solo of Fortune • IR5 pp.111-143'
  },
  {
    version: 'v5.24.0',
    date: '2026-11-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'GM',
    title: 'Modo GM: Autofire y supresión de los enemigos',
    summary: 'Los enemigos con SMG o rifle de asalto ahora pueden disparar en Autofire (10 balas, tabla de DV propia, 2d6 por lo que superó el DV hasta x3 o x4) y hacer fuego de supresión: cada jugador marcado tira WILL + Concentration con su ficha y, si pierde, tiene que usar su próximo movimiento para cubrirse.',
    highlights: [
      'Autofire: 10 balas, tabla de DV por distancia y daño 2d6 × lo que superó el DV (Core p.173).',
      'Supresión: WILL + Concentration de cada jugador contra REF + Autofire del enemigo (Core p.174).',
      'La base de Autofire sale de la ficha del enemigo y se puede corregir.'
    ],
    filesTouched: ['frontend/src/engine/actorAttack.ts', 'frontend/src/features/gmmode/ActorAttackForm.tsx'],
    metricsBadge: 'v5.24.0 • Modo GM • Core pp.173-174'
  },
  {
    version: 'v5.23.0',
    date: '2026-11-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'GM',
    title: 'Modo GM: pedir tiradas, atacar con un actor, dar ítems y notas',
    summary: 'Con mesa online, el GM le pide una tirada a uno o varios jugadores (skill, DV y nota): al jugador le aparece un aviso con el botón Tirar, tira con su ficha y el resultado vuelve al GM y al log. Los enemigos del encuentro atacan a un jugador: gastan bala, tiran contra el DV y el daño entra a la ficha con su armadura. Desde el diálogo del jugador, el GM le da ítems del catálogo y le anota cosas que solo ve él.',
    highlights: [
      'Pedir tirada: STAT + skill + 1d10, con heridas y crítico (Core p.130, p.187).',
      'Atacar con un actor: balas, Aimed Shot a la cabeza (−8) y daño con SP (Core pp.170, 186-188).',
      'Dar ítem al inventario y notas privadas por jugador.'
    ],
    filesTouched: ['frontend/src/sync/rollRequests.ts', 'frontend/src/features/gmmode/RollRequestsPanel.tsx', 'frontend/src/features/gmmode/ActorAttackForm.tsx', 'frontend/src/features/gm/GiveItemPanel.tsx', 'frontend/firestore.rules'],
    metricsBadge: 'v5.23.0 • Plan 28 • GM'
  },
  {
    version: 'v5.22.0',
    date: '2026-11-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'GM',
    title: 'Actores guardados: los enemigos quedan como los dejaste',
    summary: 'Cada enemigo que spawneás queda guardado como actor, numerado (Guardia 1, Guardia 2) y con su HP, SP, balas y heridas. Si lo sacás del combate queda igual, y lo podés traer de vuelta, duplicar, curar o borrar desde la columna Actores del Modo GM. En el encuentro se ven las balas de cada arma, con recarga, y sus heridas críticas. Con mesa se guardan en la campaña y solo los ve el GM.',
    highlights: [
      'Todo spawn queda guardado con su estado.',
      'Balas por arma con recarga, y heridas críticas del enemigo.',
      'Traer al combate, duplicar, curar a tope y notas por actor.'
    ],
    filesTouched: ['frontend/src/store/gmActorsStore.ts', 'frontend/src/engine/gmActors.ts', 'frontend/src/features/gmmode/GmActorsPanels.tsx', 'frontend/firestore.rules'],
    metricsBadge: 'v5.22.0 • Plan 28 • GM'
  },
  {
    version: 'v5.21.0',
    date: '2026-11-12',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'GM',
    title: 'Modo GM: todos los jugadores de un vistazo',
    summary: 'Pestaña nueva solo para el GM. Muestra una tarjeta por jugador con HP, SP, Suerte, Humanidad, plata, el arma en mano con sus balas y las condiciones; al tocarla se abre el diálogo para aplicarle daño, críticas o plata. Al lado está el encuentro, con un botón para tirar la iniciativa de todos.',
    highlights: [
      'Tarjetas de jugador con lo importante para el combate.',
      'Iniciativa de todos con un botón (REF + 1d10).',
      'Primera parte del plan 28; siguen los actores guardados y pedir tiradas.'
    ],
    filesTouched: ['frontend/src/features/gmmode/GmModeView.tsx', 'frontend/src/engine/gmMode.ts', 'frontend/src/App.tsx'],
    metricsBadge: 'v5.21.0 • Plan 28 • GM'
  },
  {
    version: 'v5.20.0',
    date: '2026-11-11',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Canon',
    title: 'Pregens de Single Shot, PNJ, NET y aventuras de Halloween',
    summary: 'Las 10 pregens del Single Shot Pack (Interface RED Vol. 1) se eligen en el creador, con el Neuroport de CEMK ya instalado. El NET suma 8 arquitecturas nuevas y el bestiario 13 PNJ de la Jumpstart Kit Conversion Guide y de Halloween Screamsheets, cuyas 3 aventuras están en Tablas del GM. Hardened revisado contra Interface RED Vol. 2. Con esto se cierra el plan 27.',
    highlights: [
      '10 pregens jugables con Neuroport, una por rol.',
      '8 arquitecturas NET y 13 PNJ nuevos.',
      'Aventuras de Halloween para el GM y tarjeta Hardened corregida.'
    ],
    filesTouched: ['frontend/src/data/characterCreationData.ts', 'frontend/src/data/netArchitecturesInterfaceRed.ts', 'data/enemies-src/interface-red.json', 'frontend/src/data/gmTables/halloween.ts'],
    metricsBadge: 'v5.20.0 • Plan 27 • Canon'
  },
  {
    version: 'v5.19.0',
    date: '2026-11-11',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'GM',
    title: 'Tablas del GM: logros, cajas de botín, clima, citas, colecciones y chatarra',
    summary: 'Pestaña nueva solo para el GM, con las tablas de los Interface RED y sus DLC listas para tirar: 30 logros para tildar y las Mystery Boxes de Mr. Amaze, el clima de Night City por estación (y Strange Weather) que se puede mostrar a la mesa, el Datepath de Digital Dating, las listas de Collecting the Random y Salvaging Night City. Y las reglas de Stickball en el Compendio de sistemas.',
    highlights: [
      'Logros por jugador y cajas de botín con su tirada.',
      'Clima del día según el mes, con Strange Weather y "Mostrar a la mesa".',
      'Digital Dating, Collecting the Random, Salvaging y Stickball.'
    ],
    filesTouched: ['frontend/src/features/gmtables/GmTablesView.tsx', 'frontend/src/engine/gmTables.ts', 'frontend/src/data/gmTables/', 'frontend/src/App.tsx'],
    metricsBadge: 'v5.19.0 • Plan 27 • GM'
  },
  {
    version: 'v5.18.0',
    date: '2026-11-11',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Creador',
    title: 'Dónde vivís: Cube Hotels, Cargo Containers, Studio Apartments y Corporate Conapts con nombre',
    summary: 'En el creador, después de elegir la vivienda, podés elegir o tirar 1d10 el lugar exacto: 10 Cube Hotels, 10 Cargo Containers, 10 Studio Apartments y 10 Corporate Conapts de Night City, cada uno con su barrio y su historia. Y 17 muebles y accesorios para la casa en la tienda, incluido un dron de limpieza con su propia NET Architecture.',
    highlights: [
      '40 viviendas con nombre y tirada 1d10 (Interface RED Vol. 2 y Vol. 4).',
      'El lugar elegido queda en las notas de la ficha.',
      '17 muebles y accesorios: juegos de muebles, caja fuerte, compartimento oculto, ducha Kendachi, dron Zhirafa AN7-3TR.'
    ],
    filesTouched: ['frontend/src/data/creation/namedHousing.ts', 'frontend/src/features/creator/steps/GearStep.tsx', 'frontend/src/engine/characterCreation.ts', 'frontend/src/data/core-rules.cprpack.json'],
    metricsBadge: 'v5.18.0 • Plan 27 • Vivienda'
  },
  {
    version: 'v5.17.0',
    date: '2026-11-11',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Vehículos',
    title: 'Bicis, patines, Cyberchairs, Zonda Metrocar y el Dreaded Punknaught',
    summary: 'Llega la movilidad de los Interface RED: la bici de Yang\'s Wheels con sus mejoras y trucos, patines y skate, las Cyberchairs Mercurius y Spider, el Zonda Metrocar y, en el bestiario del GM, un armador del Dreaded Punknaught.',
    highlights: [
      'Bici y Zonda Metrocar en el Compendium y el garaje, con filtro por Interface RED.',
      'Patines, skate y Cyberchairs en la tienda; sus reglas, en el Compendio de sistemas.',
      'Punknaught: elegís las piezas y sale la ficha, el DV de construcción y la tabla de muerte.'
    ],
    filesTouched: ['frontend/src/data/interfaceRedVehicles.ts', 'frontend/src/engine/punknaught.ts', 'frontend/src/features/gm/PunknaughtBuilder.tsx', 'frontend/src/data/expansionRulesData.ts'],
    metricsBadge: 'v5.17.0 • Plan 27 • Movilidad'
  },
  {
    version: 'v5.16.0',
    date: '2026-11-10',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Catálogo',
    title: 'Armas explosivas, cyberdecks, drones y equipo de los Interface RED',
    summary: 'Llegan 63 ítems: las 12 armas de Woodchipper\'s Garage (vuelve el Sternmeyer M-02), 15 cyberdecks y 11 piezas de Hardware de Midnight with the Upload, lo de 12 Days of Gearmas, 6 drones, equipo para el clima y para Stickball. Y la regla Old Guns Never Die para pasar armas de Cyberpunk 2020 a RED.',
    highlights: [
      "Woodchipper's Garage: 12 armas; el Militech Archimedes se dispara con Pilot Air Vehicle.",
      'Midnight with the Upload: 15 cyberdecks y 11 Hardware, con sus slots en la tienda.',
      'Gearmas, drones, clima, Stickball y Old Guns Never Die.'
    ],
    filesTouched: ['frontend/src/data/core-rules.cprpack.json', 'frontend/src/engine/creatorShop.ts', 'frontend/src/engine/weaponAttackLines.ts', 'frontend/src/data/expansionRulesData.ts'],
    metricsBadge: 'v5.16.0 • Plan 27 • Equipo'
  },
  {
    version: 'v5.15.0',
    date: '2026-11-10',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Reglas y catálogo',
    title: 'Cuerpos FBC y 44 ciberware de los Interface RED',
    summary: 'Un FBC ahora recupera Humanidad con terapia solo hasta donde le deja su cuerpo: cada pieza con Humanity Loss del cuerpo baja el tope. Si vuelve a un cuerpo que ya usó, no pierde otra vez la Humanidad del paquete. Y llegan 44 implantes nuevos: Must Have Cyberware Deals, The 12 Days of Cybermas y los paquetes de animales y fantasía de The Zoo (Interface RED Vol. 2).',
    highlights: [
      'FBC: tope de terapia con las piezas del cuerpo y vuelta a un cuerpo viejo (Going Metal pp.94-95).',
      'Must Have Cyberware Deals (12) y The 12 Days of Cybermas (12).',
      '17 paquetes Exotic de The Zoo y 3 implantes (Interface RED Vol. 2 pp.66-74), con su pestaña en la tienda.'
    ],
    filesTouched: ['frontend/src/engine/fbcTherapy.ts', 'frontend/src/store/useCharacterStore.ts', 'frontend/src/data/core-rules.cprpack.json', 'frontend/src/features/creator/steps/GearStep.tsx'],
    metricsBadge: 'v5.15.0 • Plan 27 • FBC + ciberware'
  },
  {
    version: 'v5.14.1',
    date: '2026-11-10',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Arreglos',
    title: 'Auditoría de Black Chrome: Family Motorpool con tope',
    summary: 'Revisamos todo lo de Black Chrome contra el libro: no falta nada ni hay datos distintos. Se arreglan detalles: el Family Motorpool del Nomad da un vehículo gratis por rango de Moto (antes no tenía límite), los NPC tiran granadas con Athletics, los explosivos que se colocan ya no muestran una tirada de ataque y los fluidos de la Weeping Reaver aparecen en su puesto del Night Market.',
    highlights: [
      'Family Motorpool: un vehículo gratis por rango de Moto (Core p.162).',
      'NPC con granadas: DEX + Athletics. Explosivos que se colocan: sin tirada de ataque.',
      'Fluidos de la Weeping Reaver en el puesto D2; dos ciberware sin instalación en clínica.'
    ],
    filesTouched: ['frontend/src/engine/vehicleCatalog.ts', 'frontend/src/features/netroles/NetAndRolesDeckView.tsx', 'frontend/src/engine/npcEnemy.ts', 'frontend/src/engine/weaponAttackLines.ts'],
    metricsBadge: 'v5.14.1 • Arreglos • Auditoría BC'
  },
  {
    version: 'v5.14.0',
    date: '2026-11-06',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido canon',
    title: 'Black Chrome III: Night Markets y Economics 101',
    summary: 'El GM tiene un generador de Night Market en FIXER DECK: al azar con las tablas del Core, o uno de los 6 mercados de Black Chrome con su Fixer, cómo se entra y qué vende cada puesto. Con mesa online se lo puede mostrar a los jugadores. Además, Economics 101: cuánto cuesta encontrar a un Fixer o Tech (Streetwise) y qué cubre cada estilo de vida.',
    highlights: [
      'Night Market al azar (Core pp.338-339), con opción de sumar los puestos de un mercado de Black Chrome.',
      'Los 6 mercados de Black Chrome (A-F) con sus 29 puestos; "Comprar" abre la tienda con el ítem buscado.',
      'Mostrar el mercado a la mesa; Economics 101 y Lifestyles in Detail en el Compendio y en el creador.'
    ],
    filesTouched: ['frontend/src/features/gm/NightMarketPanel.tsx', 'frontend/src/engine/nightMarket.ts', 'frontend/src/data/blackChromeMarkets.ts', 'frontend/src/sync/tableReveals.ts', 'frontend/firestore.rules'],
    metricsBadge: 'v5.14.0 • Canon • Black Chrome III'
  },
  {
    version: 'v5.13.0',
    date: '2026-11-06',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido canon',
    title: 'Black Chrome II: vehículos y Nomad Access',
    summary: 'Entran los 31 vehículos de Black Chrome, con sus mejoras de serie y su página. En el garaje se compran pagando su costo, y un Nomad puede tomar gratis del Family Motorpool los que tengan Nomad Access igual o menor a su Rango de Moto. Se borran los 14 vehículos inventados del catálogo viejo; si tenés uno, STREET LAB te avisa y lo conservás.',
    highlights: [
      '31 vehículos de Black Chrome (8 aéreos, 23 terrestres) en el garaje y en el Compendium, junto con los 14 genéricos del Core.',
      'Nomad Access (Black Chrome p.9) en el Family Motorpool; comprar ahora descuenta los €$.',
      'Regla de vehículos del Compendio reescrita con datos del libro.'
    ],
    filesTouched: ['frontend/src/data/blackChromeVehicles.ts', 'frontend/src/engine/vehicleCatalog.ts', 'frontend/src/features/compendium/VehicleCatalogList.tsx', 'frontend/src/features/netroles/NetAndRolesDeckView.tsx'],
    metricsBadge: 'v5.13.0 • Canon • Black Chrome II'
  },
  {
    version: 'v5.12.0',
    date: '2026-11-06',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Contenido canon',
    title: 'Black Chrome I: todos sus ítems',
    summary: 'Entran los ítems de Black Chrome (armas, ciberware, Cyberfingers, Linear Frames, armadura, moda, equipo y apps) y de Black Chrome+, cada uno con su página. Se borran 15 ítems que no estaban en ningún libro; si tu ficha tiene uno, STREET LAB te avisa y lo conservás.',
    highlights: [
      '52 armas, 40 de ciberware, 16 de moda y armadura, 21 de equipo y 5 apps de Black Chrome; 12 ítems de Black Chrome+.',
      'Ítems corregidos con los datos del libro (Kleaver, Mono-Katana, Perseus, Reflex Co-Processor y otros).',
      'Aviso en STREET LAB por ítems que salieron del catálogo.'
    ],
    filesTouched: ['frontend/src/data/core-rules.cprpack.json', 'frontend/src/data/removedCatalogItems.ts', 'frontend/src/features/sheet/RemovedItemsNotice.tsx'],
    metricsBadge: 'v5.12.0 • Canon • Black Chrome I'
  },
  {
    version: 'v5.11.1',
    date: '2026-11-06',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa online',
    title: 'Las fichas de jugador entran solas a la campaña',
    summary: 'Arreglo de la v5.11.0: en algunos dispositivos las fichas de jugador no entraban solas a la campaña hasta que cambiaba algo en ella. Ahora entran al abrir la app.',
    highlights: ['La campaña automática también corre con la lista de campañas guardada en el dispositivo.'],
    filesTouched: ['frontend/src/sync/cloudCampaigns.ts'],
    metricsBadge: 'v5.11.1 • Mesa • Arreglo'
  },
  {
    version: 'v5.11.0',
    date: '2026-11-05',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa online',
    title: 'Fichas fijas en la nube y fichas de NPC',
    summary: 'Con tu cuenta abierta, las fichas nuevas suben solas y las de jugador entran solas a tu campaña: el GM las ve sin que las asignes y quedan ahí mientras seas miembro. Nadie borra una ficha de la nube. Cada ficha es de jugador o de NPC; las de NPC no las ven los jugadores y el GM las suma al combate como enemigos.',
    highlights: [
      'Subida y campaña automáticas; sin SACAR para las fichas de jugador.',
      'Selector Ficha de jugador / Ficha de NPC en STREET LAB.',
      'BESTIARIO: "Agregar NPC de mis fichas" al encuentro; el jugador nunca ve sus HP.'
    ],
    filesTouched: ['frontend/src/sync/cloudCampaigns.ts', 'frontend/src/sync/cloudCharacters.ts', 'frontend/src/engine/npcEnemy.ts', 'frontend/firestore.rules'],
    metricsBadge: 'v5.11.0 • Mesa • Fichas fijas y NPC'
  },
  {
    version: 'v5.10.0',
    date: '2026-11-04',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa online',
    title: 'Pasarle una ficha a otro jugador',
    summary: 'En MESA // CAMPAÑA, PASAR A OTRO JUGADOR crea un código que dura 24 horas. El otro lo pega en RECIBIR UNA FICHA y la ficha pasa a su cuenta con sus historiales. Si es de tu campaña, la seguís viendo como GM.',
    highlights: [
      'Código de 10 caracteres con Copiar y Cancelar; hasta que lo usen, la ficha sigue siendo tuya.',
      'El que la recibe ve de quién es antes de aceptar.',
      'Si el que la recibe está en la campaña de la ficha, queda en la campaña; si no, sale.'
    ],
    filesTouched: ['frontend/src/features/cloud/TransferPanel.tsx', 'frontend/src/sync/cloudCharacters.ts', 'frontend/firestore.rules'],
    metricsBadge: 'v5.10.0 • Mesa • Pasar ficha'
  },
  {
    version: 'v5.9.3',
    date: '2026-11-04',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Ficha',
    title: 'El PDF para imprimir ya no corta las listas',
    summary: 'Al imprimir la ficha, las listas con barra (skills, arsenal, mochila) salen completas. Antes se cortaban y faltaban skills como Perception o Concentration.',
    highlights: [
      'Las 16 skills de Street Lab salen enteras en el PDF.',
      'En pantalla no cambia nada.'
    ],
    filesTouched: ['frontend/src/index.css'],
    metricsBadge: 'v5.9.3 • Ficha • Imprimir'
  },
  {
    version: 'v5.9.2',
    date: '2026-11-04',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Ficha',
    title: 'Un solo botón DESCARGAR y aviso al importar un PDF',
    summary: 'DESCARGAR pregunta qué querés: el archivo de la ficha (.json), que se vuelve a cargar, o el PDF para imprimir, que no. Si alguien intenta importar un PDF, la app le explica qué hacer.',
    highlights: [
      'DESCARGAR → "Archivo de la ficha (.json)" (recomendado) o "PDF para imprimir + archivo (.json)", que baja los dos.',
      'Importar un PDF avisa que es solo para imprimir y cómo pasar la ficha.'
    ],
    filesTouched: ['frontend/src/features/sheet/StreetLabView.tsx'],
    metricsBadge: 'v5.9.2 • Ficha • Descargar'
  },
  {
    version: 'v5.9.1',
    date: '2026-10-30',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'HUD',
    title: 'Recordatorio de negativos por Heridas Críticas',
    summary: 'El panel de Heridas Críticas y las skills de Street Lab avisan los negativos activos (−2 a todas las acciones, a distancia, MOVE, Death Save) y de qué herida sale cada uno.',
    highlights: [
      'Suma de negativos con su herida de origen (Core pp.187-188).',
      'Los ataques con armas ya los restan; en las demás tiradas, restalos vos.',
      'Quick Fix los saca hasta el final del día; Treatment, para siempre (Core p.223).'
    ],
    filesTouched: [
      'frontend/src/engine/injuryPenalties.ts',
      'frontend/src/features/sheet/InjuryPenaltyReminder.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx'
    ],
    metricsBadge: 'v5.9.1 • HUD • Heridas'
  },
  {
    version: 'v5.9.0',
    date: '2026-10-30',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'HUD',
    title: 'Bandeja de la columna izquierda del HUD',
    summary: 'Biomonitor & Vitales, Blindaje, Suerte, Heridas, Ciberware y Consumibles tienen su propia bandeja, como los módulos tácticos: se mandan al centro, a la bandeja o se miran con Vista.',
    highlights: [
      '"➕ AL CENTRO", "➡️ A BANDEJA" y "👁️ VISTA" para cada panel izquierdo.',
      'Se arrastran al centro; el botón del encabezado los manda a la bandeja o los vuelve a la columna.',
      'Se guarda en el navegador; "Restaurar orden" vuelve todo a la columna.'
    ],
    filesTouched: [
      'frontend/src/features/combat/leftTray.ts',
      'frontend/src/features/combat/CombatHudView.tsx'
    ],
    metricsBadge: 'v5.9.0 • HUD • Plan 23'
  },
  {
    version: 'v5.8.0',
    date: '2026-10-30',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Ficha',
    title: 'Street Lab más cómodo: favoritas, reparar explicado, comprar desde la ficha y nombre propio',
    summary: 'Skills favoritas con ☆, el botón Reparar explica la regla del libro (Core p.140) y deja pagarle a un Tech, "+ Comprar / Añadir" abre el Compendium encima de la ficha y cada ítem comprado puede tener nombre propio.',
    highlights: [
      '☆ en cada skill y filtro "★ SOLO FAVORITAS".',
      'Reparar: TECH + Basic Tech contra el DV y el tiempo de la categoría de precio; 0 €$ por el libro, pago a un Tech opcional.',
      '"+ Comprar / Añadir" en ARSENAL y MOCHILA.',
      '✎ nombre propio en armas, mochila, blindaje y ciberware; se ve también en el HUD.'
    ],
    filesTouched: [
      'frontend/src/engine/armorRepair.ts',
      'frontend/src/engine/itemNames.ts',
      'frontend/src/features/sheet/ArmorRepairDialog.tsx',
      'frontend/src/features/sheet/CompendiumShopModal.tsx',
      'frontend/src/features/sheet/ItemNameButton.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/combat/CombatHudView.tsx'
    ],
    metricsBadge: 'v5.8.0 • Ficha • Plan 23'
  },
  {
    version: 'v5.7.1',
    date: '2026-10-30',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa',
    title: 'Red Chrome Cargo solo para el GM',
    summary: 'La misión Red Chrome Cargo deja de verse para los jugadores: la pestaña, el botón del HUD y su tarjeta en DATA PACKS solo aparecen para el GM.',
    highlights: [
      'En una mesa, solo el GM ve Red Chrome Cargo.',
      'Sin mesa, se esconde mientras el PIN del GM esté puesto y sin desbloquear.'
    ],
    filesTouched: [
      'frontend/src/store/gmAccess.ts',
      'frontend/src/App.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/datapacks/DataPackManagerView.tsx'
    ],
    metricsBadge: 'v5.7.1 • Mesa • GM'
  },
  {
    version: 'v5.7.0',
    date: '2026-10-30',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Ficha',
    title: 'Qué ganás en cada rango y skills por libro',
    summary: 'En STREET LAB ves qué te da cada rango de tu rol y cuánto cuesta subir; en el wizard filtrás las skills entre las del CEMK y las del Core RED.',
    highlights: [
      '"¿Qué ganás más adelante?" en la tira del rol: los 10 rangos y su costo en IP (Core p.410).',
      'Filtro de skills en el wizard: Todas (66), CEMK (46) o Solo Core RED (20).',
      'El filtro avisa si ocultó skills con puntos.',
      'Moda explicada en el wizard: para qué sirve y qué dice cada uno de los 10 estilos (Core pp.84, 102, 105, 328, 352).',
      'Vivienda inicial: lo que elijas no cambia la plata inicial, y qué te da cada estilo de vida (Core pp.105, 377).',
      'Arreglo: la munición del paquete del rol dice cuántas balas trae (x100, x10; Core p.98).'
    ],
    filesTouched: [
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/creator/steps/SkillsStep.tsx'
    ],
    metricsBadge: 'v5.7.0 • Ficha • Rangos'
  },
  {
    version: 'v5.6.0',
    date: '2026-10-29',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Ficha',
    title: 'La ficha que explica',
    summary: 'Tocás un STAT y ves qué hace con tus números; cada arma dice con qué tirada pega, ráfaga incluida; Martial Arts muestra sus movimientos en cuadros; el Medtech ve qué cura y qué da cada especialidad; y el rol aparece primero.',
    highlights: [
      'STATs que se tocan (sin hover): "Con tus números", por ejemplo esquivar tiros con REF 8 o más (Core p.172).',
      'Líneas de ataque por arma: tiro simple, ráfaga con Autofire y Suppressive Fire (Core pp.173-174).',
      'Cada skill de arma lista tus armas que la usan.',
      'Martial Arts en cuadros y reglas de todas las formas (Core pp.178-179).',
      'Medtech: heridas de Surgery con DV, fármacos, Cryosystem y Quick Fix o Treatment (Core pp.149-150, 187-188, 223).',
      'Tira del rol arriba de las skills con "Ver ROL"; botones de 32 px para el iPad.',
      '494 tests.'
    ],
    filesTouched: [
      'frontend/src/engine/statInsights.ts',
      'frontend/src/engine/weaponAttackLines.ts',
      'frontend/src/engine/medicineInfo.ts',
      'frontend/src/features/martial/MartialMoveBoxes.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/sheet/RoleAllocationPanel.tsx'
    ],
    metricsBadge: 'v5.6.0 • Ficha • Explica'
  },
  {
    version: 'v5.5.0',
    date: '2026-10-29',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Creador',
    title: 'Tienda del creador con detalle, disponibilidad y Rebuilds',
    summary: 'Tocás un ítem y ves su descripción y sus datos; el ciberware está separado por parte del cuerpo; cada ítem dice su categoría de precio y podés pagar el doble sin Fixer; las armas se mejoran y se convierten a Power, Smart o Tech al comprarlas; y elegís o escribís tu vivienda.',
    highlights: [
      'Detalle de cada ítem con sus datos, categoría de precio y libro.',
      'Ciberware por parte del cuerpo y equipo separado en Cyberdecks/Hardware y resto.',
      'Categoría de precio (Core p.385) y "Sin Fixer: pagar el doble" (CEMK p.26).',
      '"Mejorar" en las armas compradas: accesorios del Core y Rebuilds Power/Smart/Tech.',
      'Rebuilds corregidos: 1.000 €$ y 2 slots (CEMK pp.30-31).',
      'Vivienda de la tabla de Core p.378 o propia, y estilo de vida (Core p.377).',
      '483 tests.'
    ],
    filesTouched: [
      'frontend/src/features/creator/steps/ShopItemDetail.tsx',
      'frontend/src/features/creator/steps/GearStep.tsx',
      'frontend/src/engine/creatorShop.ts',
      'frontend/src/data/weaponAttachmentsAndTechData.ts',
      'frontend/src/data/creation/housingOptions.ts'
    ],
    metricsBadge: 'v5.5.0 • Creador • Tienda'
  },
  {
    version: 'v5.4.0',
    date: '2026-10-29',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Creador',
    title: 'Creador más libre y que explica',
    summary: 'Resultados propios en el Lifepath, qué hace cada STAT, la habilidad de rol arriba de las skills, idiomas bien explicados, qué armas usa cada skill y cómo funciona Autofire, y el paquete del rol como opción en Complete Package.',
    highlights: [
      '"✎ Otro (escribir)" en todas las tablas del Lifepath.',
      'Guía de STATs con sus reglas y página (REF 8+ esquiva tiros, Core p.172; HP y Death Save, Core pp.79 y 222).',
      'Medicine y Maker se reparten en el creador, con qué hace cada especialidad (Core pp.147-150).',
      'Un idioma de origen a 4 gratis (Core p.45) y "+ otro idioma" con puntos.',
      'Cada skill de arma dice qué armas cubre; cuadro de Autofire y Suppressive Fire (Core pp.173-174).',
      'Complete Package: paquete del rol + 500 €$ o 2.550 €$ sueltos (variante de mesa).',
      '474 tests.'
    ],
    filesTouched: [
      'frontend/src/features/creator/steps/StatGuide.tsx',
      'frontend/src/data/creation/weaponSkillGuide.ts',
      'frontend/src/features/creator/steps/SkillsStep.tsx',
      'frontend/src/features/creator/steps/LifepathStep.tsx',
      'frontend/src/features/sheet/RoleAllocationPanel.tsx',
      'frontend/src/engine/characterCreation.ts'
    ],
    metricsBadge: 'v5.4.0 • Creador • Plan 21'
  },
  {
    version: 'v5.3.2',
    date: '2026-10-29',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Creador',
    title: 'Arreglos del creador: Neuroport, cyberdecks y origen de cada ítem',
    summary: 'Salieron de crear un Solo y un Netrunner con el Complete Package. En 2077 no se puede comprar de nuevo lo que trae el Neuroport; hay cyberdecks Poor y Excellent y Hardware que ocupa slots; cada ítem de la tienda dice su libro y página.',
    highlights: [
      'Neuroport: Neural Link, Interface Plugs y demás piezas bloqueadas con cartel (CEMK RB p.36); en la ficha, HL 0.',
      'Cyberdecks Poor (5 slots) y Excellent (9 slots) y 6 piezas de Hardware (Core pp.196 y 208); aviso si te pasás de slots.',
      'Etiqueta de origen con libro, DLC y página en la tienda.',
      'La armadura puesta ya no se repite en la mochila; desinstalar ciberware devuelve su HL real.',
      '466 tests.'
    ],
    filesTouched: [
      'frontend/src/engine/creatorShop.ts',
      'frontend/src/engine/characterCreation.ts',
      'frontend/src/features/creator/steps/GearStep.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/data/core-rules.cprpack.json'
    ],
    metricsBadge: 'v5.3.2 • Creador • Neuroport y cyberdecks'
  },
  {
    version: 'v5.3.1',
    date: '2026-10-29',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa online',
    title: 'Descargar todas las fichas de la nube',
    summary: 'En MESA // CAMPAÑA, un botón baja todas tus fichas de la nube de una, un archivo por ficha con el nombre "Personaje - Rol (Jugador).json". Si sos GM, también las de tus jugadores.',
    highlights: [
      'Mismo formato que "Descargar" en STREET LAB: se vuelven a cargar con IMPORTAR FICHA (archivo).',
      'El GM baja también las fichas de sus jugadores, con el nombre de cada uno.',
      '459 tests.'
    ],
    filesTouched: [
      'frontend/src/utils/characterFile.ts',
      'frontend/src/features/cloud/CloudTableView.tsx'
    ],
    metricsBadge: 'v5.3.1 • Nube • Respaldo de fichas'
  },
  {
    version: 'v5.3.0',
    date: '2026-10-28',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa online',
    title: 'Secretos del GM en la nube, revelar a la mesa y PIN solo local',
    summary: 'Con mesa activa, las notas secretas, los PNJ y los NET propios del GM viven en la campaña y solo los ve él. El GM puede revelar la ficha de un enemigo (sin HP), mandar handouts a la mesa y compartir la corrida NET sin los stats del ICE. El rol de la campaña reemplaza al PIN; sin mesa, el PIN protege el Fixer y el modo GM del NET.',
    highlights: [
      'La primera vez se copia lo que el GM tiene en el dispositivo, con aviso.',
      'Enemigo revelado: facción, nivel, SP, armas y reglas especiales; nunca los HP.',
      'Handouts "De parte del GM" en MESA y aviso en el HUD.',
      'Corrida NET compartida: pisos desbloqueados con DV e ICE, sin HP/ATK/DEF.',
      'El jugador de la mesa ve "Solo el GM de <campaña>" en el Fixer y en Modo Master.',
      '456 tests y 36 tests de reglas.'
    ],
    filesTouched: [
      'frontend/src/sync/gmSecrets.ts',
      'frontend/src/sync/tableReveals.ts',
      'frontend/src/store/gmAccess.ts',
      'frontend/src/features/cloud/HandoutsPanel.tsx',
      'frontend/firestore.rules'
    ],
    metricsBadge: 'v5.3.0 • Nube • Secretos y revelar'
  },
  {
    version: 'v5.2.0',
    date: '2026-10-28',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa online',
    title: 'El GM actúa sobre los PJ: daño, críticas, condiciones, Humanidad y €$',
    summary: 'El GM de la mesa toca "Daño" al lado de un PJ y le aplica daño con su armadura, heridas críticas, condiciones, Humanidad o €$. El jugador lo ve en su ficha al instante y cada acción queda en el log de la mesa.',
    highlights: [
      'Daño con SP, ablación, cabeza x2, Melee a la mitad del SP, crítico +5 y Mortally Wounded (Core pp.176, 186-188).',
      'Condiciones canon con su cita: Prone (p.169), Grappled (p.177), On Fire (p.180), Drowning (p.180), Exposure (p.181) y Unconscious (pp.186, 188).',
      'El jugador ve sus condiciones en el HUD y las puede sacar.',
      'El GM y el jugador pueden cambiar HP o €$ al mismo tiempo sin pisarse.',
      '450 tests y 34 tests de reglas.'
    ],
    filesTouched: [
      'frontend/src/features/gm/GmTargetDialog.tsx',
      'frontend/src/data/conditions.ts',
      'frontend/src/engine/combatEngine.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/firestore.rules'
    ],
    metricsBadge: 'v5.2.0 • Nube • El GM actúa'
  },
  {
    version: 'v5.1.0',
    date: '2026-10-27',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Mesa online',
    title: 'Mesa compartida: reloj, era, encuentro y log de tiradas',
    summary: 'Con una campaña como mesa activa, el GM maneja el reloj, la era y el combate para todos: los jugadores ven el orden de iniciativa, el turno y cómo están los enemigos, y las tiradas de combate aparecen en el log de la mesa.',
    highlights: [
      'Solo el GM pasa beat, día y sesión, y cambia la era; los jugadores lo ven en vivo.',
      'Un solo encuentro para el HUD, el bestiario y el Fixer: sin enemigos duplicados ni dos rounds.',
      'Los jugadores ven a los enemigos con su estado de heridas, sin los HP, y entran al orden tirando Iniciativa.',
      'Log de la mesa: ataque con su daño, iniciativa y Death Save (Core p.188); las demás tiradas con "Mostrar a la mesa".',
      '444 tests y 33 tests de reglas.'
    ],
    filesTouched: [
      'frontend/src/store/encounterStore.ts',
      'frontend/src/sync/tableSync.ts',
      'frontend/src/sync/encounterSync.ts',
      'frontend/src/sync/tableLog.ts',
      'frontend/firestore.rules'
    ],
    metricsBadge: 'v5.1.0 • Nube • Mesa compartida'
  },
  {
    version: 'v5.0.2',
    date: '2026-10-25',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Combate',
    title: 'Tipo de bala cargada en el HUD',
    summary: 'El HUD muestra bien qué bala tiene cargada cada arma (Basic, Armor-Piercing…, Core p.345) y aparte su calibre, también en fichas y premades viejas.',
    highlights: [
      'La etiqueta del arma dice "Bala: Basic · Heavy Pistol" en vez de solo el calibre.',
      'El selector de bala y los botones rápidos marcan la bala correcta y aparece su regla.',
      'Las armas nuevas (creador, pregens y Compendio) arrancan con Basic cargada.',
      '410 tests.'
    ],
    filesTouched: [
      'frontend/src/engine/characterEngine.ts',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/engine/characterCreation.ts'
    ],
    metricsBadge: 'v5.0.2 • HUD • Tipo de bala'
  },
  {
    version: 'v5.0.1',
    date: '2026-10-25',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Canon / Creador de personajes',
    title: 'Creador: arreglos de la prueba con un Netrunner',
    summary: 'Nueve arreglos que salieron de crear un Netrunner por Complete Package: idiomas, Lifepath según la era, programas y munición en la tienda, y el simulador NET con los programas de la ficha.',
    highlights: [
      'Textos del rol con tildes y sin "Rango 4:" repetido.',
      'En 2045 el Lifepath arranca con las tablas de Core; botón "Tirar 1d10 − 7" para amigos, enemigos y romances (Core pp. 51-52).',
      'Language (Streetslang) arranca en 2 y el idioma de origen va aparte, gratis en 4 (Core pp. 45 y 85).',
      'Tienda: pestaña Programas, Virtuality Goggles (Core p.351) y munición por tipo de arma, de a 10 balas (Core p.344).',
      'El simulador NET usa los programas y los slots del cyberdeck de tu ficha (Core p.196).',
      'Los clics rápidos en − y + de las skills ya no se pierden; el resumen no muestra "Ir a Resumen" estando en el resumen.',
      '409 tests.'
    ],
    filesTouched: [
      'frontend/src/engine/characterCreation.ts',
      'frontend/src/features/creator/steps/GearStep.tsx',
      'frontend/src/features/creator/steps/SkillsStep.tsx',
      'frontend/src/features/creator/steps/LifepathStep.tsx',
      'frontend/src/features/netroles/NetAndRolesDeckView.tsx',
      'frontend/src/data/creation/coreRoles.ts'
    ],
    metricsBadge: 'v5.0.1 • Creador • Prueba Netrunner'
  },
  {
    version: 'v5.0.0',
    date: '2026-10-24',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Nube',
    title: 'Mesa online: cuentas, fichas en la nube y campañas',
    summary: 'Planes 16, 17 y 18: con tu cuenta de Google las fichas se guardan en la nube y el GM arma la campaña con un link. Sin cuenta, la app sigue igual que siempre.',
    highlights: [
      'Pestaña MESA // CAMPAÑA: entrar con Google, subir fichas a la nube y verlas en cualquier dispositivo; al salir vuelven a quedar solo en la cuenta.',
      'Los cambios llegan a los demás en 1 a 3 s y no se pisan: si el GM y el jugador restan HP a la vez, se aplican los dos.',
      'Campañas: link de invitación (compartir o copiar, y cambiarlo si se filtró), asignar una ficha, salir, echar y pasar el rol de GM.',
      'El GM ve y edita las fichas de sus jugadores desde el selector; cada uno ve el resumen de la party: HP, heridas (Core pp. 220-222), SP y críticas.',
      'Pensada para el plan gratis de Firebase: una sesión de 4 h con 7 personas usa ~20 % de las escrituras y ~36 % de las lecturas del día.',
      'Celular: nada se desborda a 375 px y el encabezado ya no ocupa media pantalla.',
      '406 tests y 27 de reglas de seguridad.'
    ],
    filesTouched: [
      'frontend/src/sync/characterSync.ts',
      'frontend/src/sync/cloudCharacters.ts',
      'frontend/src/sync/cloudCampaigns.ts',
      'frontend/src/features/cloud/CampaignPanel.tsx',
      'frontend/firestore.rules',
      'docs/plans/plan18-v5-campanias.md'
    ],
    metricsBadge: 'v5.0.0 • Mesa online • Planes 16-18'
  },
  {
    version: 'v4.9.7',
    date: '2026-10-24',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Persistencia',
    title: 'Preparación para la sincronización: guardado diferido y topes de historial',
    summary: 'Plan 17: la app guarda menos y mejor, lista para la mesa online del plan 16 sin agotar la cuota gratis.',
    highlights: [
      'Handle, €$, lifepath personalizado y metros movidos guardan una sola vez: al salir del campo, con Enter o tras 1,5 s sin escribir.',
      'Notas secretas del GM, encuentro activo y NPC propios se guardan agrupados, y lo pendiente se guarda al cerrar la pestaña.',
      'Historial de IP con freno en 2.000 movimientos: lo más viejo pasa a la copia de seguridad con aviso y los totales del panel no cambian.',
      'Registro de Speedheal con freno en 500; la compra de chips respeta el tope de 50 del historial de €$.',
      'El estado del combate queda separado en lo de cada jugador y lo compartido, listo para el encuentro de la v5.1.0.',
      '348 tests.'
    ],
    filesTouched: [
      'frontend/src/hooks/useCommittedField.ts',
      'frontend/src/hooks/useDebouncedLocalStorage.ts',
      'frontend/src/components/CommittedInput.tsx',
      'frontend/src/store/persistence.ts',
      'frontend/src/store/useCombatStore.ts',
      'docs/plans/plan17-sync-cuota.md'
    ],
    metricsBadge: 'v4.9.7 • Guardado diferido • Plan 17'
  },
  {
    version: 'v4.9.6',
    date: '2026-10-23',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Combate',
    title: 'Movimientos especiales de Martial Arts en el HUD',
    summary: 'Plan 15: los 55 movimientos chequean sus requisitos, respetan "una vez por turno" y muestran los efectos para aplicar con su página.',
    highlights: [
      'Requisitos con ✓/✗: STATs (WILL 8+, MOVE 8+...), rango de la forma, golpes acertados este turno y metros movidos se chequean solos; lo que el HUD no registra se marca con una casilla.',
      'EJECUTAR se bloquea con el motivo si falta algo o si el movimiento ya se usó este turno.',
      'Barra de turno: metros movidos, botón "Fin de turno" y resumen de golpes; "Siguiente Round" también reinicia el turno (decisión 48).',
      'Golpe a la cabeza con −8 en Bone Breaking y Pressure Point, como Aimed Shot (decisión 43); daño propio en Borg Fist (5d6/6d6) y Combat Knife (4d6).',
      'Tarjeta "Efectos para aplicar": herida crítica (con la del Core si no está en la tabla CEMK, decisión 47), SP extra, Prone, ataque extra, desarme y el resto, con su página. La app no aplica nada sola.',
      '323 tests.'
    ],
    filesTouched: [
      'frontend/src/data/cyberfistsMartialArtsData.ts',
      'frontend/src/engine/martialArtsRules.ts',
      'frontend/src/store/useCombatStore.ts',
      'frontend/src/features/combat/CombatHudView.tsx',
      'docs/plans/plan15-v496-martial-moves-hud.md'
    ],
    metricsBadge: 'v4.9.6 • Movimientos especiales • Plan 15'
  },
  {
    version: 'v4.9.5',
    date: '2026-10-23',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Creador',
    title: 'Martial Arts por forma: creador, ficha, HUD y referencia',
    summary: 'Plan 14 (primera parte): auditoría canon de las 27 formas y cada forma de Martial Arts como skill aparte en el creador, la ficha y el HUD.',
    highlights: [
      'Auditoría de las 27 formas (Core pp. 178-180 e Interface RED Vol. 4 pp. 73-83): los 55 movimientos coinciden con el libro; se corrigieron páginas, citas y texto sin fuente (decisiones 39-46).',
      'Creador (Paquete Completo): Martial Arts se abre en las 27 formas, cada una con su nivel a ×2 (Core p.83) y su ⓘ con los movimientos. La ficha creada trae las formas compradas.',
      'Play Instrument y Science piden elegir la especialidad, también cuando la lista de rol dice "elegí 1".',
      'HUD: la tarjeta "En mano" de Martial Arts elige la forma que sabés y tira con su rango; el daño sale de la tabla de BODY de p.178, sin el mínimo de 2d6 por ciberbrazo (eso es solo de Brawling).',
      'Referencia nueva en docs/rules/martial-arts.md y en el panel de la vista de roles, sin "DV 0" en los movimientos opuestos.',
      'Arreglo: el creador desbordaba en celular (la grilla no tenía columna definida). 306 tests.'
    ],
    filesTouched: [
      'frontend/src/data/cyberfistsMartialArtsData.ts',
      'frontend/src/engine/characterCreation.ts',
      'frontend/src/engine/characterEngine.ts',
      'frontend/src/features/creator/steps/SkillsStep.tsx',
      'frontend/src/features/creator/CharacterCreatorWizard.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/netroles/NetAndRolesDeckView.tsx',
      'docs/rules/martial-arts.md',
      'docs/plans/plan14-martial-arts.md'
    ],
    metricsBadge: 'v4.9.5 • Martial Arts • Plan 14'
  },
  {
    version: 'v4.9.4',
    date: '2026-10-23',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Creador',
    title: 'Modo Novato del creador, Grafted Muscle y ciberware repetible',
    summary: 'Plan 12 (ex v4.8.3 del plan 7): el creador explica cada paso con el texto del libro y su página, tiene ⓘ desplegables que funcionan en celular y cierra con un resumen de confirmación con avisos.',
    highlights: [
      'Interruptor "Modo Novato" en la cabecera del creador, prendido por defecto. Se guarda en el dispositivo y "Descartar borrador" no lo cambia.',
      'Recuadro "Qué es esto" en cada paso, con el texto del Core y su página (método p.40, rol p.29, Lifepath p.44, STATs p.72, skills p.81, equipo p.104).',
      'Streetrat lleva la etiqueta "Recomendado por el libro", con la cita y la página (Core p.40).',
      'Los ⓘ de cada skill y cada STAT despliegan el texto completo con su página al tocarlos; reemplazan los tooltips que no andaban en celular.',
      'Resumen ordenado en tarjetas como la ficha, con un encabezado "Revisá y confirmá". La checklist sigue bloqueando "Crear".',
      'Avisos que no bloquean: dinero sin gastar (Core p.98 en Streetrat y Edgerunner, p.104 en Paquete Completo), moda que se pierde (p.105), Humanidad que baja la EMP (p.80), skills básicas por debajo de 2 (p.90), sin armas y sin armadura.',
      'Plan 13: las 10 STATs muestran el texto del Core p.72 con su página, en el creador y en Street Lab; se quitaron los umbrales que no eran del libro.',
      'Grafted Muscle and Bone Lace (Core p.114, errata v1.25): +2 BODY por instalación, acumulable, tope 10, en las dos eras; recalcula HP, Seriously Wounded y Death Save, también en la vista previa del creador y en Choke, Throw y Brawling.',
      'Cualquier ciberware se puede instalar más de una vez (se ve ×N) y desinstalar saca una sola copia; cada copia descuenta su Humanidad del libro. Thorn guarda BODY 8 de base y el motor le da 10 (migración de fichas v5). 296 tests.'
    ],
    filesTouched: [
      'data/creation-src/creator-guide.json',
      'frontend/src/data/creation/creatorGuide.ts',
      'frontend/src/engine/characterCreation.ts',
      'frontend/src/store/creatorNoviceStore.ts',
      'frontend/src/features/creator/CharacterCreatorWizard.tsx',
      'frontend/src/features/creator/steps/CreatorUi.tsx',
      'frontend/src/features/creator/steps/SummaryStep.tsx',
      'frontend/src/features/creator/steps/SkillsStep.tsx',
      'frontend/src/features/creator/steps/StatsStep.tsx',
      'frontend/src/engine/cyberwareEffects.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/store/persistence.ts',
      'docs/plans/plan12-v494-modo-novato.md',
      'docs/plans/plan13-v494-cierre-creador.md'
    ],
    metricsBadge: 'v4.9.4 • Modo Novato • Plan 12'
  },
  {
    version: 'v4.9.3.1',
    date: '2026-10-23',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Roles',
    title: 'Arreglo: Maven lee su Electronics/Security Tech en el Maker',
    summary: 'El panel de Maker mostraba Electronics/Security Tech 0 para Maven porque su ficha guarda la skill con la clave abreviada del Folio. Ahora una búsqueda común reconoce esas claves.',
    highlights: [
      'Nuevo engine/skillLookup.ts (sheetSkillLevel): encuentra el nivel de una skill guardada como clave de combate, con el nombre del libro o con la clave compacta o abreviada de los Folios (por ejemplo, electronicssecurity).',
      'Maven ya tira el Maker con Electronics/Security Tech 6 (CEMK Folios p.25). El panel de Media usa la misma búsqueda.',
      '274 tests.'
    ],
    filesTouched: [
      'frontend/src/engine/skillLookup.ts',
      'frontend/src/features/roles/MakerPanel.tsx',
      'frontend/src/features/roles/MediaPanel.tsx'
    ],
    metricsBadge: 'v4.9.3.1 • Arreglo de skills'
  },
  {
    version: 'v4.9.3',
    date: '2026-10-23',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Roles',
    title: 'Roles sociales y de oficio: Rockerboy, Fixer, Media, Exec, Lawman y Maker del Tech',
    summary: 'Plan 11 (v4.9.3 del plan 8): cada rol social tiene su herramienta en la vista de roles, con las tablas del Core y su página, y el Maker del Tech se tira como dice el libro.',
    highlights: [
      'Rockerboy (Core pp. 144-145): registro de fans, tirada para convertir en fans (DV 8/10/12) y favores con el rango que decide el GM; si falla, ese grupo queda bloqueado una semana.',
      'Fixer (Core pp. 159-161): Reach (el mejor entre Core y 2077), Grease y Haggle contra una ficha, el bestiario o números a mano; el empate gana quien se defiende (Core p.129) y se elige 1 trato del rango.',
      'Media (Core pp. 151-153): rumor pasivo (el DV más alto superado), rumor activo con STAT + skill y Believability con bonos de evidencia (tope +3, sin LUCK).',
      'Exec (Core pp. 153-157): beneficios por rango, Team Members guardados en la ficha (1d6 por puesto, HP y Death Save como un PJ, Loyalty 1d6+1), Loyalty Save (el empate falla) y reemplazo con Loyalty 1 y 200 €$.',
      'Botón "Fin de sesión" en el reloj: recorta la Loyalty a 10 y marca las renuncias de los Team Members con Loyalty menor que 0 (Core p.154).',
      'Lawman (Core pp. 158-159): llamada 1d10 ≤ rango y llegada en 1d6 Rondas (con un 6 llega el grupo siguiente; en R10, dos grupos de R10). En el HUD, una tarjeta con cuenta regresiva, HP por agente y tirada CN + 1d10.',
      'Maker (Core pp. 147-149): TECH + skill sugerida y editable + rango de la especialidad + 1d10, DV y tiempo por categoría de precio, materiales según la especialidad y jury-rig de 10 minutos por rango. Se quitaron los proyectos de ejemplo inventados.',
      'Arreglo: la tirada de mejora de armas usaba Basic Tech y el rango de Maker; ahora usa Weaponstech y el rango de Upgrade Expertise. 270 tests.'
    ],
    filesTouched: [
      'frontend/src/engine/socialRoleRules.ts',
      'frontend/src/engine/makerRules.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/store/useCombatStore.ts',
      'frontend/src/store/gameClockStore.ts',
      'frontend/src/types/cyberpunk.ts',
      'frontend/src/features/roles/RockerboyPanel.tsx',
      'frontend/src/features/roles/FixerPanel.tsx',
      'frontend/src/features/roles/MediaPanel.tsx',
      'frontend/src/features/roles/ExecPanel.tsx',
      'frontend/src/features/roles/LawmanPanel.tsx',
      'frontend/src/features/roles/MakerPanel.tsx',
      'frontend/src/features/combat/BackupCard.tsx',
      'frontend/src/features/combat/GameClockBar.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/netroles/NetAndRolesDeckView.tsx',
      'data/creation-src/role-ranks-social.json',
      'docs/plans/plan11-v493-roles-sociales.md'
    ],
    metricsBadge: 'v4.9.3 • Roles sociales • Plan 11'
  },
  {
    version: 'v4.9.2',
    date: '2026-10-23',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Roles',
    title: 'Roles de combate: Round, Combat Awareness, Netrunner por rango, tratamiento de Críticas, reloj de partida y motorpool',
    summary: 'Plan 10 (v4.9.2 del plan 8): las habilidades de Solo, Netrunner, Medtech y Nomad ya funcionan en el HUD y en la vista de roles, con las reglas del Core y CEMK y su página.',
    highlights: [
      'HUD: contador de Round con "Siguiente Round", tiradas de Iniciativa (REF + 1d10, Core pp. 126/168) y Perception (Core p.82), y reloj de partida "Día N · Beat N".',
      'Solo, Combat Awareness (Core p.146): Damage Deflection en el primer daño del Round, Spot Weakness en el primer ataque exitoso, Fumble Recovery ignora la pifia al atacar, e Initiative Reaction y Threat Detection suman.',
      'Netrunner: NET Actions por rango de Interface (Core p.197), DV de Quickhack y firewall base por rango (RB p.25), Quickhacks solo con Neuroport (RB p.26) y alcance 6/8/50 m. Los Quickhacks no generan Críticas (RB p.12).',
      'Tabla de Críticas elegible: Core 2d6 con amputaciones o CEMK 1d6 (RB p.13), independiente del modo 2045/2077 (discrepancia 20).',
      'Tratamiento: Quick Fix y Treatment con el skill y DV de cada herida, Surgery solo Medtech y Treatment no a uno mismo (Core p.223, RB p.14). El Medtech tira genérico, desde la tabla o sobre la herida de otra ficha. Estabilización DV 10/13/15 (Core p.222).',
      'Medtech: Speedheal sobre cualquier ficha con límite de 1 por Beat por Medtech y 1 por día por paciente; síntesis corregida al Core (TECH + Medical Tech vs DV13, 200 €$, dosis = Medical Tech, solo fármacos conocidos; Medical Tech = Pharmaceuticals + Cryosystem, Core pp. 149-150).',
      'Nomad: la maniobra suma REF + la skill real de vehículo + Moto (Core p.161); Motorpool familiar con los 14 vehículos genéricos del Core según rango (pp. 162, 189-191), y catálogo con esos vehículos y las 19 mejoras.',
      'Red Chrome Cargo usa el rango de Interface real. Corregidos: Seriously Wounded = menos de la mitad (Core p.220). 222 tests.'
    ],
    filesTouched: [
      'frontend/src/engine/medicalRules.ts',
      'frontend/src/engine/combatAwareness.ts',
      'frontend/src/engine/roleRules.ts',
      'frontend/src/engine/combatEngine.ts',
      'frontend/src/store/gameClockStore.ts',
      'frontend/src/store/rulesSettingsStore.ts',
      'frontend/src/store/useCombatStore.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/combat/GameClockBar.tsx',
      'frontend/src/features/combat/CritTableSelector.tsx',
      'frontend/src/features/netroles/MedtechTreatmentPanel.tsx',
      'frontend/src/features/netroles/NetAndRolesDeckView.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/oneshot/RedChromeCargoView.tsx',
      'data/creation-src/cemk-critical-injuries.json',
      'data/creation-src/core-vehicles.json',
      'docs/plans/plan10-v492-roles-combate.md'
    ],
    metricsBadge: 'v4.9.2 • Roles de combate • Plan 10'
  },
  {
    version: 'v4.9.1',
    date: '2026-10-22',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Roles',
    title: 'Avance con IP, modo GM, contador de IP y todas las skills en la ficha',
    summary: 'Plan 9 (v4.9.1 del plan 8): subir rango y skills ahora cuesta IP como en el Core (p.410), con un contador general de IP y su historial. Hay un modo GM para editar libre, la ficha muestra las 66 skills y los Folios traen su reparto de rol.',
    highlights: [
      'Costos del Core p.410: skill 20 × nivel nuevo, skill x2 40 × nivel nuevo, rango de rol 60 × rango nuevo, sin saltear niveles. Si faltan IP, la ficha dice cuántos.',
      'Contador de IP: disponibles, ganados, ajustes, gastado en rango, skills y artes marciales, ediciones en modo GM e historial. Cualquiera puede sumar o restar, con motivo.',
      'Modo GM: un interruptor que permite subir y bajar rango y skills sin costo. Fuera del modo GM no se puede bajar nada.',
      'Panel "Otras skills": las skills del Core que no son de combate (Persuasion, Trading, Medical Tech…), con su STAT, base, x2 y subida con IP.',
      'Reparto de rol en la pestaña de rol: Maker por especialidad (tope = rango) y Medicine (Surgery, Pharmaceuticals, Cryosystem y fármacos conocidos).',
      'Folios: Maven arranca con Field Expertise 4 y 4 rangos libres; Insurance con Surgery 2, Pharmaceuticals 1 (Speedheal), Medical Tech 1 y 1 punto libre.',
      'El creador ya no ofrece "CEMK simple (+4)": todos usan la habilidad completa del Core. Los PJ nuevos arrancan con 0 IP; las fichas guardadas conservan sus IP.',
      'Motor de reglas de rol listo para las herramientas de v4.9.2: NET Actions por rango, DV de Quickhack, firewall, alcance de Jack In, mejor Reach del Fixer y Speedheal híbrido. 188 tests.'
    ],
    filesTouched: [
      'frontend/src/engine/roleRules.ts',
      'frontend/src/engine/ipLedger.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/store/persistence.ts',
      'frontend/src/store/gmModeStore.ts',
      'frontend/src/data/folioRoleAllocations.ts',
      'frontend/src/features/sheet/IpLedgerPanel.tsx',
      'frontend/src/features/sheet/OtherSkillsPanel.tsx',
      'frontend/src/features/sheet/RoleAllocationPanel.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/creator/steps/RoleStep.tsx',
      'docs/plans/plan9-v491-motor-roles-ip.md'
    ],
    metricsBadge: 'v4.9.1 • Avance con IP • Plan 9'
  },
  {
    version: 'v4.9.0',
    date: '2026-10-22',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Roles',
    title: 'Roles por rango: una sola fuente con el Core y los ajustes de CEMK',
    summary: 'Plan 8, bloque 1: los 10 roles tienen sus 10 rangos del Core con página, los ajustes de 2070s de CEMK por rango y la conversión de los 7 Folios. La ficha y la guía de roles leen ahora de los mismos datos.',
    highlights: [
      'Los 10 roles con sus rangos 1 a 10 del Core, las opciones de cada habilidad y sus tablas, todo con libro y página.',
      'Ajustes de 2070s por rango (CEMK RB p.25): Quickhacks del Netrunner por rango, Reach del Fixer, vehículos del Nomad y objetos Expensive desde rango 4.',
      'Cada Folio de CEMK dice qué trae y en qué se convierte en la habilidad completa del Core (por ejemplo, Hardpoint: +4 a Iniciativa pasa a Combat Awareness 4 en Initiative Reaction).',
      'Netrunner: la progresión ya es la del Core y las NET Actions siguen la tabla 2/3/4/5 (Core p.197). Se quitó la escalera equivocada.',
      'Self-ICE de los PNJ corregido: todos los Passwalls usan el DV del total instalado (2 Self-ICE = dos Passwalls DV8, CEMK RB p.36).',
      'Creador, lifepath completo del Core: las tablas que dependen de una elección solo aparecen y se piden si aplican (compañero solo si no trabajás solo; la tabla de tierra, aire o mar según la base del Nomad; "Why Did You Leave?" solo para el Rockerboy solista que estuvo en un grupo, con su tabla "Were You Once in a Group?" que faltaba, Core p.54). Se avisa qué tablas se eligen a mano.',
      'En 2077 el Neuroport también cubre el Internal Agent (Fixer, Exec) y el Biomonitor: no se instalan ni descuentan Humanidad. Si el libro da una alternativa (Techhair del Exec, Wolvers del Nomad), se puede elegir.',
      'La munición incendiaria del Medtech ya se encuentra en el catálogo (Core p.345). La nota del Folio sale solo en la ficha de ese Folio.',
      'Giuliano decidió las 14 dudas de roles y creador (discrepancias 24 a 37). 156 tests.'
    ],
    filesTouched: [
      'data/creation-src/role-ranks-combat.json',
      'data/creation-src/role-ranks-social.json',
      'scripts/gen_creation.py',
      'frontend/src/data/creation/roleRanks.ts',
      'frontend/src/data/roleProgression.ts',
      'frontend/src/data/weaponAndCyberwareTooltips.ts',
      'frontend/src/data/netAndRolesData.ts',
      'frontend/src/engine/cemkPort.ts',
      'frontend/src/engine/__tests__/roleRanks.test.ts',
      'docs/canon-audit/v4.9.0-roles.md'
    ],
    metricsBadge: 'v4.9.0 • Roles por rango • Plan 8'
  },
  {
    version: 'v4.8.2',
    date: '2026-10-22',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Creador de personajes',
    title: 'Wizard de creación nuevo: pasos del libro, motor con reglas y borrador que no se pierde',
    summary: 'Plan 7, bloque 3: el creador se reescribió entero. Sigue los pasos del Core, calcula todo con un motor probado (STATs, skills, Humanidad, dinero) y guarda el borrador solo: si cerrás o recargás, retomás donde estabas.',
    highlights: [
      'Métodos: pregen de CEMK (los 7 Folios), pregen del Easy Mode (2045), Streetrat, Edgerunner y Complete Package, cada uno con sus reglas y su página.',
      'Pasos en el orden del libro: era y método, rol, lifepath, STATs, skills, equipo y resumen. No se avanza si falta algo y se ve qué falta.',
      'Rol: los 7 de CEMK primero y Media, Exec y Lawman con la etiqueta Core RED. "Rocker" en 2077 y "Rockerboy" en 2045. Habilidad de rol completa del Core o versión simple de CEMK (+4), con las dos explicadas.',
      'Lifepath de CEMK (rápido) o del Core completo, con tirada que muestra el número o elección a mano, y "Tirar todo".',
      'Las 66 skills con la etiqueta del libro (46 también en CEMK), costo ×2 y el idioma de origen gratis en 4.',
      'Equipo: el paquete del rol con sus opciones "o", tienda Core + CEMK etiquetada, armadura por ubicación, moda en Complete Package, Neuroport y Cyberdeck Port en 2077, y "Running Out of Cash?" en lugar de las deudas inventadas.',
      'La Humanidad descuenta el ciberware (el Neuroport no, CEMK RB p.25). Se quitó el personaje demo "V". 138 tests.'
    ],
    filesTouched: [
      'frontend/src/engine/characterCreation.ts',
      'frontend/src/features/creator/CharacterCreatorWizard.tsx',
      'frontend/src/features/creator/steps/',
      'frontend/src/features/creator/creatorDraftStorage.ts',
      'frontend/src/types/cyberpunk.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/data/cemkFolioPremadesData.ts',
      'frontend/src/engine/__tests__/characterCreation.test.ts',
      'frontend/src/engine/__tests__/creatorDraftStorage.test.ts',
      'docs/canon-audit/discrepancias-cemk-core.md'
    ],
    metricsBadge: 'v4.8.2 • Wizard funcional • Plan 7'
  },
  {
    version: 'v4.8.1',
    date: '2026-10-22',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Canon / Creador de personajes',
    title: 'Datos canon del creador: STATs, paquetes de rol, Neuroport y pregens del libro',
    summary: 'Plan 7, bloque 2: el creador deja de usar tablas inventadas. STATs, skills y paquetes de los 10 roles salen del Core, el Neuroport es el paquete canon de CEMK y las pregens son solo las de los libros. Registro: docs/canon-audit/v4.8.1-creador.md.',
    highlights: [
      'STATs de los 10 roles: las 10 filas del Core (pp. 74-77), verificadas contra la imagen del libro. Antes ninguna fila coincidía.',
      'Paquetes de rol del Core: armas y armadura con sus opciones "o" y munición (pp. 98-99), outfit (p.103) y ciberware con su HL (p.117). En 2077 se omiten Agent, Neural Link e Interface Plugs porque los cubre el Neuroport.',
      'Neuroport: el paquete de 7 piezas de CEMK (RB pp. 35-36), gratis al crear con 0 HL (RB p.25). Se quitaron los costos por pieza y el "ahorro de 2,500 €$" inventados.',
      'Pregens: entran las 5 del Easy Mode (Forty, Mover, Torch, Redtail y 24/7) y siguen los 7 Folios de CEMK. Se quitaron 11 que no tienen ficha en ningún libro (la banda del anime, Hound, el agente de Arasaka y el psicópata de Maelstrom). Las fichas que ya guardaste no se tocan.',
      'Datos fuente en data/creation-src/ con página por dato y generador scripts/gen_creation.py. Lifepath, habilidades de rol completas y las 66 skills ya están cargados para el wizard nuevo (v4.8.2).',
      'Discrepancias CEMK/Core registradas en docs/canon-audit/discrepancias-cemk-core.md. 95 tests.'
    ],
    filesTouched: [
      'data/creation-src/',
      'scripts/gen_creation.py',
      'frontend/src/data/creation/',
      'frontend/src/data/characterCreationData.ts',
      'frontend/src/data/expansionRulesData.ts',
      'frontend/src/features/creator/CharacterCreatorWizard.tsx',
      'frontend/src/features/oneshot/RedChromeCargoView.tsx',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/engine/__tests__/creationData.test.ts',
      'docs/canon-audit/v4.8.1-creador.md',
      'docs/canon-audit/discrepancias-cemk-core.md'
    ],
    metricsBadge: 'v4.8.1 • Datos canon del creador • Plan 7'
  },
  {
    version: 'v4.8.0',
    date: '2026-10-22',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Guardado / Persistencia',
    title: 'Guardado robusto: migraciones, respaldo completo y premades que no vuelven',
    summary: 'Plan 7, bloque 1: los personajes sobreviven a updates y a guardados rotos. El guardado pasa a la versión 3 con migraciones encadenadas, copia previa a cada migración y respaldo completo exportable a archivo.',
    highlights: [
      'Migraciones versionadas (v1 → v2 → v3): se limpian los parches viejos y el ciberware que ya no existe en el catálogo; lo quitado queda anotado en las notas de la ficha.',
      'Antes de migrar se guarda una copia (cpr-omni-deck-backup-v<N>). Si el guardado está corrupto se copia aparte y se avisa, nunca se pisa en silencio.',
      'Aviso en pantalla si el navegador se queda sin espacio.',
      'Street Lab: RESPALDO COMPLETO (todas las fichas + PNJ custom, encuentro, notas del GM y NetArch), RESTAURAR RESPALDO (reemplazar o combinar), IMPORTAR FICHA desde archivo y RESTAURAR PREMADES.',
      'Los premades que borrás ya no reaparecen al recargar.',
      'Se quitó el cartel "OFFLINE PWA READY", que no era cierto, y se arregló el favicon.',
      'La clave de guardado no cambia: las fichas existentes se migran solas. 85 tests.'
    ],
    filesTouched: [
      'frontend/src/store/persistence.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/components/PersistenceBanner.tsx',
      'frontend/src/App.tsx',
      'frontend/src/features/layout/TopHudBar.tsx',
      'frontend/index.html',
      'frontend/src/engine/__tests__/persistence.test.ts',
      'docs/plans/plan7-creador-personajes.md'
    ],
    metricsBadge: 'v4.8.0 • Guardado robusto • Plan 7'
  },
  {
    version: 'v4.7.0',
    date: '2026-10-22',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Canon / Enemigos',
    title: 'Enemigos canon (Core, CEMK, Hardened) porteados a reglas CEMK',
    summary: 'Plan 6, bloque 1: 40 fichas del libro (10 del Core, 14 de CEMK y 16 de Hardened) reemplazan a 36 inventadas. Un motor de porte calcula la versión CEMK de cada PNJ con reglas fijas citadas del Rule Book de CEMK. Registro: docs/canon-audit/v4.7.0-enemigos-core-cemk-hardened.md.',
    highlights: [
      'Se perdió: 36 fichas que no existen en los libros (11 "core", 14 "CEMK", 10 "Hardened" y 1 FBC), además de Tamayura, Achilles, Chao y el Ballistic Coprocessor.',
      'Se ganó: 10 PNJ del Core (pp. 412-416, con errata v1.25), los 14 de CEMK (Jacket pp. 33-40, Karaoke Night pp. 8-10) y los 16 de Hardened. Cada uno tiene su página.',
      'Motor de porte (cemkPort.ts):',
      '  · Todos llevan Neuroport y son hackeables.',
      '  · Netrunner: Cyberdeck Port de 50 m, hasta 3 NET Actions (gana lo impreso en las fichas CEMK) y Quickhacks según el rango de Interface (RB p.25).',
      '  · Self-ICE solo si el libro lo trae.',
      '  · Armas Power/Smart/Tech/Melee y SP a la mitad contra melee.',
      'Panel GM: selector CEMK | RED en cada enemigo. CEMK muestra el porte; RED, la ficha original del libro (LUCK, skill bases y programas).',
      'Red Chrome Cargo canon: los guardias son el Boosterganger del Core más una Shotgun, el oficial es el Security Operative y hay una Automated Turret. Mainframe de 5 pisos (DV 6/8/8, Hellhound, DV 8) y 5 checks con su DV. Se borraron 30 objetos de loot y los Quickhacks inventados.',
      'Datos fuente en data/enemies-src/*.json y generador scripts/gen_enemies.py. ROF y cargador salen de las tablas del Core. 62 tests.',
      'Pendiente: Danger Gal (118 fichas) en v4.7.1 y su New Gear en v4.7.2.'
    ],
    filesTouched: [
      'frontend/src/engine/cemkPort.ts',
      'frontend/src/data/enemies/core.ts',
      'frontend/src/data/enemies/cemk.ts',
      'frontend/src/data/enemies/hardened.ts',
      'frontend/src/data/enemiesCatalog.ts',
      'frontend/src/data/redChromeCargoData.ts',
      'frontend/src/features/gm/EnemiesCompendiumPanel.tsx',
      'frontend/src/features/oneshot/RedChromeCargoView.tsx',
      'frontend/src/data/weaponAndCyberwareTooltips.ts',
      'frontend/src/engine/__tests__/rules.test.ts',
      'scripts/gen_enemies.py',
      'data/enemies-src/',
      'docs/plans/plan6-enemigos-canon-cemk.md',
      'docs/canon-audit/v4.7.0-enemigos-core-cemk-hardened.md',
      'docs/canon-audit/v4.7.0-rcc-notes.md'
    ],
    metricsBadge: 'v4.7.0 • Enemigos canon + porte CEMK • Plan 6'
  },
  {
    version: 'v4.6.2',
    date: '2026-10-21',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Canon / Reglas',
    title: "Hornet's Pharmacy, 12 Days of Gunmas y Errata v1.25 canon",
    summary: 'Plan 5, bloque 2: la farmacia, las armas de Gunmas y la errata del Core ahora coinciden con los PDFs, con página en cada ítem. Registro completo en docs/canon-audit/v4.6.2-farmacia-gunmas-errata.md.',
    highlights: [
      "Hornet's Pharmacy. Se perdió (inventado): Hover, Red Glass y Detox. Se ganó: Delaying, Distilling y Osmosis Compounds, Sedative, Veritas, el dron Suzumebachi Assassin Drone, Bodyweight AutoInjector y el Gas Jet de Pursuit Security. Se corrigió: Berserker (antes Berserk), Prime Time y Sixgun, reescritos del libro (DV17); Timewarp pasa de Core a Hornet's p.3.",
      '12 Days of Gunmas. Se perdió (no existen en ningún PDF): Erebus, Fox y Kolokol. Se ganó: 11 armas (Arasaka WAA Bullpup, Constitutional Arms MAP, IMI Chainknife, Kendachi Dragon, Magnum Opus Hellbringer, Malorian Sub-Flechette, Militech Crusher (Gunmas), Mustang ARS-5, Nomad Pneumatic Bolt Gun, Stolbovoy ST-5 y Teen Dreem). Se corrigió: Nova 757 Cityhunter (1000 €$, mag 18, Smartgun Link; estaba como Core con stats inventados).',
      'Errata v1.25: Grafted Muscle & Bone Lace (BODY +2 también para Wound Threshold, acumulable, máx. 10), Techtool, Rubber Ammo (cuenta como Basic para armas Exotic) y Smoke. Las 9 erratas ya aplicadas siguen bien; 17 no tienen dato en la app.',
      'Procedencia: sourcePage en armas, ciberware, equipo, drogas y munición; el Compendium muestra "p.N" junto al badge del libro.',
      'Pendiente para v4.7.0 (enemigos): el Security Operative no coincide con el Security Officer del Core p.415, así que su errata de SP queda para la auditoría de PNJ. El script extract_core_pack.py no está sincronizado con el pack (maxdoc-mk1, bounceback-mk1); no se regenera el pack.',
      '44 tests (6 nuevos).'
    ],
    filesTouched: [
      'frontend/src/data/core-rules.cprpack.json',
      'data/core-rules.cprpack.json',
      'scripts/extract_core_pack.py',
      'frontend/src/types/cyberpunk.ts',
      'frontend/src/features/compendium/CompendiumView.tsx',
      'frontend/src/data/expansionRulesData.ts',
      'frontend/src/features/datapacks/DataPackManagerView.tsx',
      'frontend/src/data/netAndRolesData.ts',
      'frontend/src/data/enemiesCatalog.ts',
      'frontend/src/engine/__tests__/rules.test.ts',
      'docs/canon-audit/v4.6.2-farmacia-gunmas-errata.md',
      'docs/canon-audit/README.md'
    ],
    metricsBadge: "v4.6.2 • Hornet's + Gunmas + Errata • Plan 5"
  },
  {
    version: 'v4.6.1',
    date: '2026-10-21',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Canon / Reglas',
    title: 'Cyberfists of Fury canon (IR4 pp. 74-84)',
    summary: 'Plan 5, bloque 1: las 23 formas de Interface RED Vol. 4 ahora son las del libro, con página en cada movimiento. Se borraron 10 formas inventadas, entraron 10 que faltaban y se corrigieron los movimientos de las 13 que ya estaban. Registro completo en docs/canon-audit/v4.5.1-cyberfists.md.',
    highlights: [
      'Se perdió (no existen en IR4): Animal Kung Fu, Chornobog’s Kommando, Cyber-Wrestling, Hapkido, Jeet Kune Do, Jiu-Jitsu, Lethwei, Ninjutsu, Savate y Systema, con sus 20 movimientos.',
      'Se ganó: Arnis, Choy Li Fut, Jujutsu, Kendo, Kung Fu, Kyudo, Multiarm Melee, Sov-System, Tai Chi y Thamoc, con sus 20 movimientos canon.',
      'Se corrigió: las 13 formas que ya estaban (Arasaka-te, Boxing, Capoeira, Drunken Fist, Gun Fu, Krav Maga, Militech Commando Training, Muay Thai, PanzerFaust, Silat, Sumo, Thrash Sambo, Wrestling) tenían movimientos y DV inventados; ahora usan los del libro.',
      'Procedencia: cada forma y movimiento de IR4 tiene sourcePage, y la UI muestra la página junto al DV. Los movimientos enfrentados muestran contra qué tiran (opposedBy), p. ej. Commando Disarm contra el Brawling del objetivo.',
      'Personajes guardados: el store pasa a versión 2 y la migración quita los rangos y chips de las formas borradas.',
      'Las 4 formas del Core y Recovery no cambian (auditadas en v4.4.0). Total: 27 formas y 54 movimientos. 38 tests.'
    ],
    filesTouched: [
      'frontend/src/data/cyberfistsMartialArtsData.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/netroles/NetAndRolesDeckView.tsx',
      'frontend/src/engine/__tests__/rules.test.ts',
      'docs/canon-audit/v4.5.1-cyberfists.md',
      'docs/canon-audit/README.md',
      'docs/plans/plan5-canon-audit.md'
    ],
    metricsBadge: 'v4.6.1 • Cyberfists canon • Plan 5'
  },
  {
    version: 'v4.6.0',
    date: '2026-10-21',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Diseño visual',
    title: 'Ripperdoc estilo Cyberpunk 2077',
    summary: 'Plan 4 aprobado por Giuliano, en 5 fases y solo visual: el Ripperdoc tiene una figura holográfica con zonas interactivas, slots biselados y cartas oficiales CEMK. No cambian reglas ni datos salvo el fix de zonas.',
    highlights: [
      'CyberwareRipperdocView.tsx pasó de 2235 a ~1030 líneas; componentes nuevos en features/cyberware/ (ripperdocZones, HoloBody, ZoneCard, SlotBox, GoingMetalBanner, ZoneConnectors, ZoneDetailPanel, cyberwareCardArt).',
      'Figura holográfica en pose A con 9 zonas interactivas (nueva: Fashionware en la muñeca), hover y selección con el color de la zona, foco por teclado y animaciones con reduced motion.',
      'Slots biselados con hover amarillo 2077, tarjetas de zona con contador en segmentos, conectores medidos en xl, panel de detalle y layout móvil con la figura primero.',
      '6 cartas oficiales de ciberware del CEMK; son cartas de texto, se ven completas al inspeccionar y los slots muestran un indicador ▣.',
      'Fix: Cyberarm Option, Neuralware Option y Borgware x2 (Mantis Blade, Gorilla Arm, Monowire, Berserk, Omega Internal) no aparecían en ningún catálogo ni slot. Test de cobertura de zonas (33 tests).',
      'Textos de Going Metal corregidos y animate-in/fade-in/zoom-in-95 definidos en index.css (antes no hacían nada).',
      'Pendiente: v4.5.1 Cyberfists of Fury (plan 2 fase 5), plan 3 perdido, modo Settings y GM Master Screen.'
    ],
    filesTouched: [
      'frontend/src/features/cyberware/CyberwareRipperdocView.tsx',
      'frontend/src/features/cyberware/ripperdocZones.tsx',
      'frontend/src/features/cyberware/HoloBody.tsx',
      'frontend/src/features/cyberware/ZoneCard.tsx',
      'frontend/src/features/cyberware/SlotBox.tsx',
      'frontend/src/features/cyberware/GoingMetalBanner.tsx',
      'frontend/src/features/cyberware/ZoneConnectors.tsx',
      'frontend/src/features/cyberware/ZoneDetailPanel.tsx',
      'frontend/src/features/cyberware/cyberwareCardArt.ts',
      'frontend/public/cemk/cyberware/',
      'frontend/src/index.css',
      'frontend/src/engine/__tests__/rules.test.ts',
      '.claude/launch.json',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CONTENT_CHECKLIST.md'
    ],
    metricsBadge: 'v4.6.0 • Ripperdoc 2077 • Plan 4'
  },
  {
    version: 'v4.5.0',
    date: '2026-10-21',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Datos de expansión',
    title: 'Going Metal canon: Full Body Conversion',
    summary: 'Cuarta fase del plan 2. Los cuerpos, el ciberware y las reglas de FBC siguen Going Metal pp. 91-111, y se borró lo inventado.',
    highlights: [
      '13 cuerpos canon con BODY, piso de REF/DEX/MOVE, SP y penalizador de armadura; 20 ciberwares y 6 de equipo.',
      'Conversión con HL = 14 (Biosystem) + HL del paquete; cambiar de cuerpo cuesta el HL del paquete y los HP quedan al máximo.',
      'El FBC no sufre Wound State, no usa Speedheal ni Cryotank doble, e ignora 9 heridas críticas.',
      'Borrados 29 FBC inventados y 4 ítems del pack; fbc-rules reescrito desde la guía canon.',
      'Tests: 32 (4 nuevos de FBC).'
    ],
    filesTouched: [
      'data/core-rules.cprpack.json',
      'frontend/src/data/core-rules.cprpack.json',
      'frontend/src/data/expansionRulesData.ts',
      'frontend/src/data/goingMetalFbcData.ts',
      'frontend/src/engine/__tests__/rules.test.ts',
      'frontend/src/engine/characterEngine.ts',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/cyberware/CyberwareRipperdocView.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/types/cyberpunk.ts',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CONTENT_CHECKLIST.md'
    ],
    metricsBadge: 'v4.5.0 • Going Metal • Plan 2 fase 4'
  },
  {
    version: 'v4.4.0',
    date: '2026-10-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Reglas del Core',
    title: 'Roles, Martial Arts, curación, terapia y granadas del Core; sin modos de carga',
    summary: 'Tercera fase del plan 2. Las habilidades de rol, los Special Moves de Martial Arts, la curación, la terapia y las granadas siguen el Core, y se borraron los modos de carga, que no existen en el libro.',
    highlights: [
      'Roles con las tablas del Core pp. 143-162; Combat Awareness no deja gastar más puntos que el rango.',
      'Pharmaceuticals del Core (Antibiotic, Rapidetox, Speedheal, Stim, Surge); Veritine y Cryo-Stasis borrados.',
      'Los 8 Special Moves del Core y Recovery; algunos se resuelven contra DEX + Evasion.',
      'Terapia Standard y Extreme con tope de Humanidad: -2 por ciberware, -4 por borgware.',
      'Granadas con la tabla de rango hasta 25 m; descanso solo tras estabilizar; Speedheal no sirve en Mortally Wounded.'
    ],
    filesTouched: [
      'data/core-rules.cprpack.json',
      'frontend/src/data/characterCreationData.ts',
      'frontend/src/data/core-rules.cprpack.json',
      'frontend/src/data/cyberfistsMartialArtsData.ts',
      'frontend/src/data/netAndRolesData.ts',
      'frontend/src/data/weaponAndCyberwareTooltips.ts',
      'frontend/src/data/weaponAttachmentsAndTechData.ts',
      'frontend/src/engine/__tests__/rules.test.ts',
      'frontend/src/engine/characterEngine.ts',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/cyberware/CyberwareRipperdocView.tsx',
      'frontend/src/features/gm/FixerDeckView.tsx',
      'frontend/src/features/netroles/NetAndRolesDeckView.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/types/cyberpunk.ts',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CONTENT_CHECKLIST.md',
      'CHECKPOINT.md'
    ],
    metricsBadge: 'v4.4.0 • Reglas del Core • Plan 2 fase 3'
  },
  {
    version: 'v4.3.1',
    date: '2026-10-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Datos de expansión',
    title: 'Datos CEMK canon: 13 armas, ciberware, Immunoblockers y Rebuilds de 1,000 €$',
    summary: 'Segunda fase del plan 2. Las armas, el ciberware y las drogas de CEMK tienen el costo, cargador y Humanity Loss del libro, y se borró lo inventado. Los Rebuilds cuestan 1,000 €$ y siguen las reglas de CEMK pp. 30-31. El Boosterganger usa los valores de la Errata.',
    highlights: [
      '13 armas de CEMK pp. 31-34 en un solo set; 6 armas inventadas borradas y Militech Crusher agregada.',
      'Neuroport 1,000 €$ y HL 7 (gratis al crear el personaje), Mantis Blade HL 14, Sandevistan de David 250,000 €$.',
      'Immunoblockers de CEMK p. 30; MaxDoc y BounceBack borradas.',
      'Rebuilds a 1,000 €$ y 2 ranuras, sin fabricación con Maker ni Ballistic Coprocessor.',
      'Boosterganger con BODY 2 y Death Save 2 (Errata p. 412).'
    ],
    filesTouched: [
      'frontend/src/data/core-rules.cprpack.json',
      'data/core-rules.cprpack.json',
      'frontend/src/data/weaponAndCyberwareTooltips.ts',
      'frontend/src/data/expansionRulesData.ts',
      'frontend/src/data/enemiesCatalog.ts',
      'frontend/src/engine/__tests__/rules.test.ts',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/rules/RulesCheatSheetDrawer.tsx',
      'frontend/src/features/datapacks/DataPackManagerView.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CONTENT_CHECKLIST.md',
      'CHECKPOINT.md'
    ],
    metricsBadge: 'v4.3.1 • Datos CEMK • Plan 2 fase 2'
  },
  {
    version: 'v4.3.0',
    date: '2026-10-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Reglas de NET',
    title: 'NET y Quickhacks canon: 3 NET Actions, sin RAM, Black ICE del Core',
    summary: 'Primera fase del plan 2 (contenido canon de expansiones). Los Netrunners tienen hasta 3 NET Actions en cualquier rango, como dice CEMK. Los Quickhacks ya no usan RAM: alcance de 6, 8 o 50 m según el Cyberdeck y 1 por objetivo por turno. Los Black ICE, las dificultades de arquitectura y las acciones de Interface siguen el Core, y se borró el contenido inventado.',
    highlights: [
      'Hasta 3 NET Actions por turno en cualquier rango (CEMK p. 15).',
      'Quickhacks sin RAM; borrados 7 quickhacks inventados y los programas qh-* del pack.',
      'HUD: alcance según la conexión y un solo Quickhack por objetivo por turno (CEMK pp. 16, 26).',
      'Black ICE con PER/SPD/ATK/DEF/REZ del Core pp. 206-207 y dificultades Basic a Advanced.',
      'Scanner sin DV fijo, Flak y Shield con su efecto real, Checks que deben superar el DV (CEMK p. 5).'
    ],
    filesTouched: [
      'frontend/src/data/core-rules.cprpack.json',
      'data/core-rules.cprpack.json',
      'frontend/src/data/netAndRolesData.ts',
      'frontend/src/data/expansionRulesData.ts',
      'frontend/src/data/weaponAndCyberwareTooltips.ts',
      'frontend/src/data/enemiesCatalog.ts',
      'frontend/src/data/characterCreationData.ts',
      'frontend/src/data/systemDocsAndChangelogData.ts',
      'frontend/src/engine/combatEngine.ts',
      'frontend/src/engine/__tests__/rules.test.ts',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/netroles/NetAndRolesDeckView.tsx',
      'frontend/src/features/oneshot/RedChromeCargoView.tsx',
      'frontend/src/features/rules/RulesCheatSheetDrawer.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CONTENT_CHECKLIST.md',
      'CHECKPOINT.md'
    ],
    metricsBadge: 'v4.3.0 • NET canon • Plan 2 fase 1'
  },
  {
    version: 'v4.2.1',
    date: '2026-10-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Arquitectura y calidad',
    title: 'Carga por pestaña, calculadora de impactos en el motor y tests de reglas',
    summary: 'Quinta y última fase del plan de arreglos de la auditoría. La app carga cada módulo al abrir su pestaña (el bundle inicial baja de 2.1 MB a 598 kB), la calculadora de impactos vive en el motor de combate y hay tests automáticos que fijan las reglas canon con su página del Core. Se borró código y dependencias sin uso.',
    highlights: [
      'React.lazy por pestaña: bundle inicial de 2.126 kB a 598 kB.',
      'calculateIncomingImpact en combatEngine.ts: SP, ablación, cabeza x2/x3, crítico +5 y escudos.',
      '14 tests Vitest de reglas canon (npm test), cada uno con su página del libro.',
      'Eliminados DataPacksView.tsx, applyIncomingDamage, clsx y tailwind-merge.',
      'PIN del GM con clave versionada cpr_gm_pin_v1 y migración automática.'
    ],
    filesTouched: [
      'frontend/src/App.tsx',
      'frontend/src/engine/combatEngine.ts',
      'frontend/src/engine/__tests__/rules.test.ts',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/features/gm/FixerDeckView.tsx',
      'frontend/src/features/packs/DataPacksView.tsx (eliminado)',
      'frontend/package.json',
      'frontend/package-lock.json',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CLAUDE.md',
      '.agent/AGENTS.md',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CHECKPOINT.md'
    ],
    metricsBadge: 'v4.2.1 • Lazy loading + tests • Auditoría fase 5'
  },
  {
    version: 'v4.2.0',
    date: '2026-10-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Reglas de combate',
    title: 'Melee enfrentado, munición y autofire corregidos, quickhacks con WILL real',
    summary: 'Cuarta fase del plan de arreglos de la auditoría. El cuerpo a cuerpo deja el DV 13 fijo y pasa a ser enfrentado contra DEX + Evasion + 1d10 del defensor (Core p. 176). La munición se gasta después de validar el alcance, un Ataque Apuntado nunca usa autofire, los empates los gana el defensor en todos los módulos y los quickhacks usan la WILL del objetivo.',
    highlights: [
      'Melee, Brawling, Grab, Martial Arts y Cyberfists vs DEX + Evasion + 1d10 del defensor (Core p. 176).',
      'Brawling con Cyberarm: mínimo 2d6 (Core p. 176).',
      'Alcance validado antes de gastar munición; apuntado sin autofire.',
      'Multiplicador de autofire tomado del último ataque del arma.',
      'Jack In y Boot Out con WILL y Concentration editables del objetivo (CEMK p. 16).'
    ],
    filesTouched: [
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/engine/characterEngine.ts',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CHECKPOINT.md'
    ],
    metricsBadge: 'v4.2.0 • Combate unificado • Auditoría fase 4'
  },
  {
    version: 'v4.1.1',
    date: '2026-10-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Corrección de bugs de estado',
    title: 'FBC reversible, HP máximo único y parseo de Humanity Loss',
    summary: 'Tercera fase del plan de arreglos de la auditoría. Activar una Full Body Conversion ya no pisa BODY y MOVE base y desactivarla devuelve la armadura previa. El HP máximo usa el BODY efectivo en toda la app. Comprar ciberware ya no resta 267 de Humanidad por un "2d6 (7)", y munición, HP y transacciones validan sus valores.',
    highlights: [
      'FBC reversible: BODY y MOVE del chasis se aplican sin modificar los stats base; se restaura la armadura al desactivar.',
      'HP máximo con BODY efectivo en ficha, HUD, TopHudBar, Fixer Deck y acciones del store.',
      'Humanity Loss: "2d6 (7)" resta 7, "14 (4d6)" resta 14.',
      'Validaciones de munición, NaN y transacciones con saldo insuficiente.',
      'Stores persistidos con version y migrate para futuras migraciones.'
    ],
    filesTouched: [
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/store/useCombatStore.ts',
      'frontend/src/engine/characterEngine.ts',
      'frontend/src/types/cyberpunk.ts',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/gm/FixerDeckView.tsx',
      'frontend/src/features/layout/TopHudBar.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CHECKPOINT.md'
    ],
    metricsBadge: 'v4.1.1 • Bugs del store • Auditoría fase 3'
  },
  {
    version: 'v4.1.0',
    date: '2026-10-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Reglas de heridas y muerte del Core Rulebook',
    title: 'Mortally Wounded, Death Saves, críticos automáticos y EMP por Humanidad',
    summary: 'Segunda fase del plan de arreglos de la auditoría. Con menos de 1 HP el personaje queda Mortally Wounded (-4 a todas las Acciones, -6 MOVE) y aparece el botón Tirar Death Save, que suma el penalizador base de los críticos y el acumulado de cada tirada (Core pp. 186, 188). La calculadora de impactos tira la Herida Crítica sola cuando el daño es crítico o el personaje ya estaba Mortally Wounded, y la EMP baja con cada decena de Humanidad perdida (Core p. 80).',
    highlights: [
      'Mortally Wounded: -4 a todas las Acciones y -6 MOVE (mínimo 1), Core p. 186.',
      'Botón Tirar Death Save: 1d10 + penalizador base + acumulado, menor que BODY para vivir, 10 natural falla (Core p. 188).',
      'Herida Crítica automática al aplicar un impacto crítico, o cualquier impacto estando Mortally Wounded (Core pp. 187-188).',
      'Cracked Skull: el daño a la cabeza se multiplica x3 (Core p. 188).',
      'EMP efectiva = mín(EMP, piso(Humanidad / 10)), Core p. 80.'
    ],
    filesTouched: [
      'frontend/src/engine/characterEngine.ts',
      'frontend/src/types/cyberpunk.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CONTENT_CHECKLIST.md',
      'CHECKPOINT.md'
    ],
    metricsBadge: 'v4.1.0 • Death Saves Core p. 188 • Auditoría fase 2'
  },
  {
    version: 'v4.0.3',
    date: '2026-10-20',
    author: 'Claude Code',
    phase: 'Codex',
    category: 'Corrección de reglas contra el Core Rulebook',
    title: 'Tablas canon de Heridas Críticas, Neural Link y correcciones de datos',
    summary: 'Primera fase del plan de arreglos de la auditoría general. Las tablas de Heridas Críticas de cuerpo y cabeza se reescribieron según Core pp. 187-188 (la de cuerpo estaba desordenada, le faltaba Dismembered Hand y tenía una entrada inventada), y ahora se vuelve a tirar si el objetivo ya sufre esa herida. El Neural Link vuelve a su precio y nombre del Core (500eb, p. 111), la munición Smart sigue la regla de Core p. 346 y el Black ICE Asp tiene ATK 2 (p. 206).',
    highlights: [
      'Heridas Críticas de Cuerpo y Cabeza con orden, efectos, Quick Fix y Treatment de Core pp. 187-188.',
      'Re-tirada automática de críticos que el objetivo ya sufre (Core p. 187).',
      'Neural Link: 500eb, HL 2d6 (7), 5 Option Slots (Core p. 111).',
      'Munición Smart: Targeting Scope, segunda tirada 10 + 1d10 si fallas por 4 o menos (Core p. 346).',
      'Black ICE Asp con ATK 2 en el preset de arquitectura (Core p. 206).'
    ],
    filesTouched: [
      'frontend/src/data/criticalInjuries.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/data/core-rules.cprpack.json',
      'data/core-rules.cprpack.json',
      'frontend/src/data/characterCreationData.ts',
      'frontend/src/data/netAndRolesData.ts',
      'frontend/src/engine/characterEngine.ts',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CLAUDE.md',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'AI_CONTEXT_HANDOFF.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'CHECKPOINT.md'
    ],
    metricsBadge: 'v4.0.3 • Críticos canon Core pp. 187-188 • Auditoría fase 1'
  },
  {
    version: 'v4.0.2',
    date: '2026-10-20',
    author: 'Antigravity',
    phase: 'Codex',
    category: 'Canonical CEMK Quickhacking, Combat HUD Damage Calculator & Ergonomic Header Layout',
    title: 'CEMK Canonical Quickhacking (Zero RAM, 11 Quickhacks, 4-Step Combat Flow), Rediseño de Calculadora de Daño y Cabeceras HUD de Dos Filas',
    summary: 'Actualización técnica v4.0.2 con 3 mejoras canónicas fundamentales: 1) Purga total de la RAM de videojuego y transición 100% canónica a las reglas oficiales del TTRPG de Cyberpunk Edgerunners Mission Kit (pp. 16-18, 26-28, 39, 42) en netAndRolesData.ts, NetAndRolesDeckView.tsx, CombatHudView.tsx y RedChromeCargoView.tsx con catálogo estricto de los 11 Quickhacks oficiales (Simple: Impair Movement, Sonic Shock; Standard: Overheat, Short Circuit; Difficult: Cyberware Malfunction, Lure, Slow [1d6 MOVE], Synapse Burnout [3d6 HP] con auto-bypass de Firewall DV 6; Advanced: Puppet, Shard Ejection, System Reset), desbloqueo en Interface 1/2/3/4 y flujo canónico interactivo de 4 pasos (Jack In vs WILL, Romper Passwalls/Self-ICE, Ejecutar Quickhack y Expulsión/Boot Out); 2) Rediseño integral de la Calculadora de Daño e Impactos en CombatHudView eliminando los 8 botones preset fijos y reemplazándolos por un input numérico editable (0 a 200) con tipografía monospace y botones de ajuste fino -1 y +1; 3) Reorganización arquitectónica de CollapsibleHudCard en dos filas estructuradas (Fila 1: arrastre, colapso, título y headerRight como Restaurar Suerte; Fila 2: sub-barra de espacio S/M/L/Todo/-/+ solo cuando la tarjeta está desplegada) garantizando que títulos e iconos nunca se superpongan o recorten en pantallas de 3 columnas.',
    highlights: [
      'CEMK Canonical Quickhacking: Erradicación completa de la RAM de videojuego; implementación basada en 1 NET Action y catálogo estricto de los 11 Quickhacks oficiales.',
      'Flujo Canónico de 4 Pasos: Paso 1 (Jack In vs WILL), Paso 2 (Romper Passwalls / Self-ICE DV 6/8/10 con Auto-Bypass de Firewall base a Interface 3+), Paso 3 (Lanzar Quickhack) y Paso 4 (Contramedida de Expulsión del Objetivo).',
      'Desbloqueo Canónico CEMK p. 26: Simple (Interface 1+, DV 6), Standard (Interface 2+, DV 8), Difficult (Interface 3+, DV 10) y Advanced (Interface 4+, DV 12).',
      'Tiradas de Daño Automáticas: Cálculo y aplicación automática de 3d6 HP para Synapse Burnout y 1d6 MOVE para Slow en combate.',
      'Calculadora de Daño Ergonómica: Erradicación de los 8 presets [5..25] e introducción de campo numérico libre (0-200) con botones flotantes -1 y +1.',
      'Cabeceras HUD de Dos Filas: Separación de acciones críticas en Fila 1 y barra de tamaño de espacio en Fila 2, erradicando solapamientos de texto e iconos en paneles estrechos.'
    ],
    filesTouched: [
      'frontend/src/data/netAndRolesData.ts',
      'frontend/src/features/netroles/NetAndRolesDeckView.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/oneshot/RedChromeCargoView.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'AI_CONTEXT_HANDOFF.md'
    ],
    metricsBadge: 'v4.0.2 • CEMK Quickhacking Canonical & HUD Ergonomics • 100% Validado'
  },
  {
    version: 'v4.0.1',
    date: '2026-10-20',
    author: 'Antigravity',
    phase: 'Codex',
    category: 'STATS Tooltips Ergonomics, Canonical Medical Care & Netrunning GM Architecture Mode',
    title: 'Ergonomía de STATS Tooltips, Asistencia Médica Canónica (Enhanced Antibodies, Cryotank, Cryopump, Speedheal), Modo Master en Netrunning y Acciones de Interfaz con Selector DV',
    summary: 'Actualización técnica v4.0.1 con 5 mejoras y fixes clave: corrección de recorte de tooltips en el contenedor de estadísticas básicas (StreetLabView.tsx) reemplazando chamfer-card por bordes estándar y overflow-visible; especificación canónica exhaustiva de Estabilización (DV 10/13/15) y descanso natural con esfuerzo severo (0 HP); implementación interactiva de compra, curación y uso de Anticuerpos Mejorados (500 eb, 1 slot interno, 2 HL, 2x/3x BODY HP), Criotanque (5.000 eb compra, estancia 100 eb/día + 50 eb químicos, Medtech R4+ 50 eb químicos, 30 SDP, ignora penalizadores de heridas críticas), Criobomba (5.000 eb, congela salvadas de muerte por 1 hora por dosis con 50 eb químicos) y Speedheal (200 eb, BODY+WILL HP instantáneos) en Street Lab y HUD de Combate; protección del Netrunning mediante Modo Master (GM) que oculta por defecto las 9 arquitecturas y el botón + Añadir Piso a los jugadores; detalle exhaustivo de las 9 Acciones de Interfaz con tabla de resolución y selector interactivo de Target DV (6, 8, 10, 12, 13, 14), erradicando el bug DV 612; y documentación del Modo Settings & Modularidad Global para futuras fases.',
    highlights: [
      'Fix de Tooltips en STATS Básicos: Reemplazo de chamfer-card (cuyo clip-path recortaba el tooltip) por bordes redondeados y relative z-30 overflow-visible.',
      'Especificación Médica Exhaustiva: Reglas canónicas del Core pp. 140, 222-226 para Estabilización, reposo sin esfuerzo severo, Anticuerpos Mejorados, Criotanque, Criobomba y Speedheal.',
      'Botones Médicos Interactivos en Street Lab y Combat HUD: Compra/instalación de Enhanced Antibodies (500 eb / 2 HL), estancia hospitalaria en Criotanque (100 eb), suministros Medtech en Criotanque (50 eb) e inyección de Speedheal (BODY+WILL HP).',
      'Modo Master (GM) en Netrunning: Ocultación por defecto de las 9 arquitecturas y + Añadir Piso para jugadores; panel de punto de acceso simplificado y conmutador GM para edición y selección.',
      '9 Acciones de Interfaz con Resolución y Target DV: Desglose reglamentario canónico y barra selectora de Target DV (6, 8, 10, 12, 13, 14) eliminando la concatenación accidental DV 612.',
      'Roadmap del Modo Settings & Modularidad Global: Documentación técnica para conmutar módulos completos (FBC, Garaje, Quickhacks 2077, Dojo, Netrunning).'
    ],
    filesTouched: [
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/data/weaponAndCyberwareTooltips.ts',
      'frontend/src/data/netAndRolesData.ts',
      'frontend/src/features/netroles/NetAndRolesDeckView.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'frontend/src/data/systemDocsAndChangelogData.ts',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'AI_CONTEXT_HANDOFF.md'
    ],
    metricsBadge: 'v4.0.1 • Medical Systems & Netrunning GM Mode • 100% Validado'
  },
  {
    version: 'v4.0.0',
    date: '2026-10-19',
    author: 'Antigravity',
    phase: 'Codex',
    category: 'Weapon Attachments Engine, Maker Tech Upgrade Workshop, Armor +1 SP & Official Role/Tech Lifepath',
    title: 'Motor Canónico de Accesorios de Armas (13 Tipos), Taller Maker de Mejoras de Armas y Blindaje (+1 SP) y Lifepath de Rol Específico (10 Roles + Tech p. 55)',
    summary: 'Implementación canónica integral de la Fase 4 de CPR Omni-Deck: Sistema completo de los 13 accesorios de armas oficiales (Core pp. 342-344: Bayoneta con ataque melee 1d6 ROF 2, Cargadores Ampliado y Tambor con recálculo dinámico por categoría, Smartgun Link, Silenciador, Visor Infrarrojo/NV que ignora oscuridad/humo, Mirilla Telescópica que suma +1 a 51m+, Escopeta y Lanzagranadas acoplados con ataques secundarios balísticos en mano, y Rebuilds 2077 Power/Tech/Smart que consumen ranuras); Regla de 3 ranuras canónicas (0 en armas exóticas/melee); Taller interactivo de Especialización de Mejoras Tech Maker (Core p. 148: Calidad Excelente +1 ataque, +1 ranura extra, Ocultable, Optimización balística +1 daño/invención) con cálculo de coste de materiales (50% base), tabla de DV y tiempo requerido por coste, y tirada d10 vs DV oficial; Refuerzo de Blindaje Tech (+1 SP máx y actual en cabeza y cuerpo); y expansión del Lifepath a los 10 Roles con tablas canónicas y las 6 tablas completas del Tech Lifepath (Core p. 55).',
    highlights: [
      'Motor Canónico de Accesorios de Armas: Catálogo oficial de 13 accesorios (Bayonet, Extended Mag, Drum Mag, Smartgun Link, Silencer, IR/NV Scope, Sniping Scope, Underbarrel Shotgun, Underbarrel Grenade Launcher, etc.) con cálculo estricto de ranuras (3 máx, 0 en exóticas/melee).',
      'Ataques Secundarios de Accesorios Acoplados: Integración en Combat HUD de disparos y golpes para Bayoneta (1d6 Melee ROF 2), Escopeta Acoplada (3d6 Shells) y Lanzagranadas Acoplado (6d6) directamente desde el arma en mano.',
      'Cálculo Dinámico de Munición por Accesorio: Cargadores extendidos y de tambor recalculan la capacidad según la categoría y calibre exacto del arma con sincronización de estado.',
      'Taller Maker: Upgrade Expertise (Core p. 148): 4 mejoras de armas (Calidad Excelente +1 ataque, +1 ranura adicional, diseño ocultable, daño balístico/invención) y refuerzo de armadura (+1 SP máximo y actual) con deducción de eurodólares, tiempos y DVs por coste.',
      'Pase de Distancia al Desglose de Ataque: La mirilla telescópica aplica +1 al ataque automáticamente a distancias de 51m o superiores.',
      'Lifepath Específico de Rol (10 Roles): Preguntas y tablas canónicas para Rockerboy, Solo, Netrunner, Tech, Medtech, Media, Exec, Lawman, Fixer y Nomad con selectores y tiradas de dados individuales.',
      'Tech Lifepath Completo (Core p. 55): Modal interactivo con las 6 tablas oficiales (Especialidad, Socio vs Solo, Espacio de Trabajo, Clientes Principales, Proveedores y Quién te Busca).'
    ],
    filesTouched: [
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'AI_CONTEXT_HANDOFF.md'
    ],
    metricsBadge: 'v4.0.0 • Weapon Attachments, Tech Maker & Role Lifepath • Operativo'
  },
  {
    version: 'v3.9.0',
    date: '2026-10-19',
    author: 'Antigravity',
    phase: 'Codex',
    category: 'CEMK 2077 Weapon Rebuild Workshop, EMP Cyberware Manager, Role Rank 1-10 Progression, Resting & Armor Repair, Combat Clutter Filter',
    title: 'Taller de Reconstrucción CEMK 2077, Gestor de Averías/EMP, Progresión de Rol 1-10, Motor de Descanso/Reparación y Filtro de Decluttering del HUD',
    summary: 'Implementación integral de los 5 grandes sistemas operativos de v3.9.0: Taller interactivo de Reconstrucción CEMK 2077 para transformar armas base 2045 en sus análogos futuristas 2077 (Smart, Tech, Power) con toggles tácticos de combate (Bypass de Cobertura Smart, Rebote Power en esquinas, Disparo Cargado Tech); Gestor de Averías y Pulsos EMP en Ciberware con protocolo de resistencia TECH + Cybertech vs DV 15, desactivación selectiva por implante (insignia ⚡ EMP OFF) y neutralización dinámica de bonos a stats; Pestaña táctica de Progresión de Habilidad de Rol Rango 1-10 en StreetLabView con visualización de árbol de desbloqueos canónicos (ROLE_ABILITIES_COMPLETE_PROGRESSION); Pestaña y controles en vivo de Descanso Natural y Reparación de Blindaje (Core pp. 140, 222-223) con multiplicadores de anticuerpos mejorados y criotanque; y Sistema de Filtro de Decluttering persistente en la bandeja derecha del HUD de combate para silenciar y ocultar módulos secundarios a voluntad del usuario.',
    highlights: [
      'Taller de Reconstrucción de Armas CEMK 2077: Dropdown interactivo en StreetLab y Combat HUD para convertir armas 2045 a sus variantes 2077 (Malorian 3516, Arasaka Tamayura, Carnage, Crusher, etc.) con coste de conversión y sincronización de estado.',
      'Toggles Tácticos de Combate 2077: Modificadores activos en mano: Smart Cover Bypass (-4 al esquivar cobertura), Power Ricochet (-4 para impactar tras esquinas) y Tech Charge Shot (penetra 50% SP adicional).',
      'Gestor de Malfunciones & Pulso EMP: Control de impacto de pulso electromagnético en Ciberware con tirada de resistencia TECH + Cybertech + 1d10 vs DV 15, selector por implante y botón de reinicio maestro con telemetría en tiempo real.',
      'Progresión de Habilidad de Rol Rango 1-10: Nueva pestaña en StreetLabView con selector de rango activo, descripción mecánica, fórmulas de tirada y árbol de progresión completo para los 10 roles oficiales.',
      'Motor de Descanso Natural & Reparación de Blindaje: Recuperación de HP por días de reposo (BODY/día, ×2 con Enhanced Antibodies, +BODY con Cryotank) y panel de reparación de SP de cabeza y torso con tabla de DVs de Tech.',
      'Filtro de Decluttering de la Bandeja Derecha: Selector interactivo con persistencia local (cpr_combat_disabled_right_modules_v1) para ocultar o atenuar cualquiera de los 7 módulos tácticos laterales.',
      'Especificación Arquitectónica de Fase 4: Documentación del Master Control Deck del Árbitro para orquestación de las 10 Habilidades de Rol, iniciativa grupal y seguimiento de campaña.'
    ],
    filesTouched: [
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'PROJECT_STATUS_AND_ROADMAP.md',
      'AI_CONTEXT_HANDOFF.md'
    ],
    metricsBadge: 'v3.9.0 • Rebuild Workshop, EMP & Role Progression • Operativo'
  },
  {
    version: 'v3.8.0',
    date: '2026-10-19',
    author: 'Antigravity',
    phase: 'Codex',
    category: 'Weapons, Cyberware & Ammo Tooltips Engine, 2077 Rebuild System & Collapsible Martial Arts Deck',
    title: 'Motor Táctico de Tooltips para Armas, Ciberware y Municiones, Reconstrucción 2077 y Cartas Colapsables de Artes Marciales',
    summary: 'Integración integral de la biblioteca oficial de reglas y tooltips canónicos (weaponAndCyberwareTooltips.ts) en toda la suite táctica de Night City: StreetLabView, CombatHudView, NetAndRolesDeckView y CompendiumView. Incorpora insignias y modales explicativos para subclases de armas (Power, Tech, Smart, Exóticas, Melée pesada), insignias doradas de armas CEMK 2077 reconstruidas a partir de análogos clásicos 2045 con sus reglas especiales (penetración monomolecular, sobrecarga EMP, tracking inteligente), barra de municiones activas con selector táctico rápido (10 tipos canónicos con reglas y costes por caja), tooltips canónicos de ciberware clasificados por categoría anatómica/clínica, y rediseño ergonómico de las 27 formas de Artes Marciales a tarjetas colapsables compactas.',
    highlights: [
      'Motor de Tooltips de Armas: Detección canónica de subclases de armas con explicaciones de reglas balísticas, modo de disparo y blindaje.',
      'Sistema de Reconstrucción CEMK 2077: Insignias doradas y tooltips dedicados para armas 2077 adaptadas de bases 2045 (ej. Malorian Arms 3516, Arasaka Tamayura, Budget Arms Carnage, Militech Crusher).',
      'Selector Rápido de Municiones en Arsenal y HUD: Barra interactiva de 10 municiones canónicas (Basic, AP, Expansive, Incendiary, Smart, Rubber, EMP, Biotoxin, Poison, Sleep) con actualización de tipo de munición y popup de coste/efecto.',
      'Tooltips Canónicos de Ciberware: Categorización contextual anatómica (Neuroport, Neuralware, Cyberoptics, Cyberaudio, Cyberarm, Cyberleg, Internal/External Cyberware, Borgware) con coste de HL e instalación requerida.',
      'Artes Marciales Colapsables (27 estilos): Cabeceras ultracompactas con fórmula estándar "Nombre • Stats (DEX x2 • ROF 2 • 50% SP) • Fuente" y despliegue interactivo en StreetLab, Combat HUD y Net & Roles Deck.',
      'Sincronización Total en Compendio: Vistas de tarjetas y tabla enriquecidas con tooltips balísticos de munición, clasificación de ciberware y subclases de armas.',
      'Espacio de Trabajo de Combate Limpio: Inicialización de sesión con centro táctico despejado (cpr_combat_active_center_v3) para máxima adaptabilidad operativa.'
    ],
    filesTouched: [
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/roles/NetAndRolesDeckView.tsx',
      'frontend/src/features/compendium/CompendiumView.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'PROJECT_STATUS_AND_ROADMAP.md'
    ],
    metricsBadge: 'v3.8.0 • Tooltips Engine & 2077 Rebuild • Operativo'
  },
  {
    version: 'v3.7.0',
    date: '2026-10-18',
    author: 'Antigravity',
    phase: 'Codex',
    category: 'CEMK 2077 Folio Premades Roster, 28-Page Canonical Skills & Red Chrome Cargo Hub',
    title: 'Integración Canónica de los 7 Folios Oficiales CEMK 2077, Dossier de 4 Páginas y Roster Dual en Red Chrome Cargo',
    summary: 'Conversión e integración 100% canónica de los 7 personajes pregenerados oficiales del Cyberpunk: Edgerunners Mission Kit (Hardpoint Solo, Wrench Nomad, Connect Fixer, Bluescreen/Scribe Netrunner, Insurance/Retro Medtech, Thorn/Bullseye Rockerboy, Maven/Slider Tech) a partir de las 28 páginas oficiales de CEMK-Edgerunners-Character-Folios-Letter_2024-05-22.pdf. Incluye tokens oficiales en public/tokens/cemk, matriz completa de 66 habilidades por folio (LVL + STAT = BASE), armamento 2077 con propiedades especiales Power/Tech/Smart weapons, suite universal Neuroport 2077, 4ta pestaña en Red Chrome Cargo con selector de roster dual (Folios CEMK vs Banda del Anime Edgerunners), y dossier canónico desplegable de 4 páginas en StreetLabView.',
    highlights: [
      'Ingesta canónica de los 7 Folios oficiales CEMK (28 páginas): Hardpoint, Wrench, Connect, Bluescreen, Insurance, Thorn y Maven.',
      'Matriz oficial de 66 habilidades por personaje con cálculo estricto LVL Entrenado + Valor STAT = BASE Canónica.',
      'Arsenal y Ciberware 2077 con reglas especiales: armas Power (ricochet/críticos +5), Mantis Blades monomoleculares (ignora 50% SP), implantes Berserk Moore Tech, Gorilla Arms y suite universal Neuroport 2077.',
      'Tokens oficiales integrados en public/tokens/cemk y visualizados en avatares tácticos de StreetLabView y RedChromeCargoView.',
      'Cuarta pestaña en Red Chrome Cargo (4. 👥 PREMADES 2077) con selector dual: Roster Oficial CEMK Folios (7 PJs) vs Banda del Anime (7 PJs).',
      'Modal de Dossier Canónico de 66 habilidades con buscador en tiempo real, filtros por STAT y selección de PJ a un clic.',
      'Acordeón prominente en StreetLabView: Dossier Oficial CEMK Folio (4 páginas: 66 skills, reglas de rol, arsenal y biografía).',
      'Mecanismo de sincronización y restauración segura en useCharacterStore (syncOrRestoreCemkFolioCharacters) con persistencia en localStorage sin afectar fichas de usuario.'
    ],
    filesTouched: [
      'frontend/src/data/cemkFolioPremadesData.ts',
      'frontend/src/store/useCharacterStore.ts',
      'frontend/src/features/oneshot/RedChromeCargoView.tsx',
      'frontend/src/features/sheet/StreetLabView.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'PROJECT_STATUS_AND_ROADMAP.md'
    ],
    metricsBadge: 'v3.7.0 • CEMK 2077 Folio Roster & Dossier • 0 Drift'
  },
  {
    version: 'v3.6.2',
    date: '2026-10-18',
    author: 'Antigravity',
    phase: 'Codex',
    category: 'Combat HUD Ergonomics, Visual SP/SDP Plates, Damage Calculator & Workspace Sizing',
    title: 'Matriz Visual de SP y SDP, Calculadora Táctica de Daño y Controles de Ancho de Workspace',
    summary: 'Implementación de placas de blindaje visuales e interactivas (🛡️/💥) para Cabeza y Torso con click directo para fijar SP, rastreador de SDP de Escudo y Coberturas con presets oficiales, Calculadora Táctica de Impactos con previsualización en vivo según tipo de ataque y localización, acordeón de reglas oficiales de blindaje CP RED (pp. 183-187), selector de ancho de columna izquierda (3, 4, 5 columnas) con redimensionamiento reactivo de columna central, y controles de altura/auto-expansión inteligente con mouse resize handle.',
    highlights: [
      'Placas de blindaje tácticas interactivas con badges 🛡️/💥 para Cabeza y Torso con ajuste 1-click.',
      'Rastreador de Coberturas y Escudo Antibalas con SDP dedicado, presets (10, 15, 25, 35 SDP) y persistencia local.',
      'Calculadora Táctica de Daño en tiempo real: soporte para munición estándar (-1 SP), perforante AP (-2 SP), melee (50% SP), artes marciales (50% SP), brawling (100% SP) y daño directo (0% SP).',
      'Previsualización reactiva de ablación de SP, pérdida de SDP y daño neto a HP con cálculo de multiplicador de cabeza (×2) y críticos (+5 HP).',
      'Acordeón oficial de reglas CP RED integrado explicando la mecánica de ablación de SP, daño penetrante y absorción de escudos.',
      'Controles de Workspace: selector de ancho de columna izquierda (3 Cols, 4 Cols, 5 Cols) con cálculo dinámico para el centro.',
      'Controles de altura en tarjetas del panel izquierdo (S 160px, M 280px, L 480px, Todo, +/-, y grip de arrastre vertical 📏).',
      'Auto-expansión inteligente con badge 🔓 Auto-expandido para heridas críticas, ciberware y consumibles.'
    ],
    filesTouched: [
      'frontend/src/features/combat/CombatHudView.tsx',
      'frontend/src/features/docs/SystemChangelogAndDocsView.tsx',
      'CHANGELOG_AND_ARCHITECTURE.md',
      'PROJECT_STATUS_AND_ROADMAP.md'
    ],
    metricsBadge: 'v3.6.2 • SP/SDP Plates & Calculator • 0 Drift'
  },
  {
    version: 'v3.6.1',
    date: '2026-10-18',
    author: 'Antigravity',
    phase: 'Codex',
    category: 'Combat HUD Optimization & Modular Layout Architecture',
    title: 'Optimización de Columna Central y Bandeja Táctica Lateral',
    summary: 'Mejoras en la disposición de módulos modulares en el HUD de combate, desacoplamiento de paneles de telemetría y consolidación de presets tácticos.',
    highlights: [
      'Persistencia optimizada de posiciones de módulos centrales y bandeja lateral.',
      'Docking avanzado de consola de telemetría (inline, split lateral y ventana flotante mini-HUD PIP).',
      'Integración con drawer de Bestiario y Encuentros GM sin bloquear el flujo táctico.'
    ],
    filesTouched: [
      'frontend/src/features/combat/CombatHudView.tsx'
    ],
    metricsBadge: 'v3.6.1 • HUD Layout & Docking • Operativo'
  },
  {
    version: 'v3.6.0',
    date: '2026-10-18',
    author: 'Antigravity',
    phase: 'Codex',
    category: 'Modular Combat HUD 3-Zone Architecture & Tactical Presets',
    title: 'Arquitectura Modular de Combate en 3 Zonas y Presets Tácticos',
    summary: 'Reestructuración completa del HUD de Combate en 3 columnas maestras reordenables: Bio & Defensas a la izquierda, Zona Central configurable por drag-and-drop, y Bandeja Lateral plegable de módulos tácticos.',
    highlights: [
      'Drag and drop completo para reordenar módulos tanto en la columna izquierda como en el centro.',
      'Presets de configuración rápida en 1 clic (Esencial Tiro, Melee & Brawl, Netrunner Táctico, Maestro GM).',
      'Persistencia total en localStorage de colapsos, orden de módulos y paneles anclados.'
    ],
    filesTouched: [
      'frontend/src/features/combat/CombatHudView.tsx'
    ],
    metricsBadge: 'v3.6.0 • 3-Zone HUD • Modular Drag & Drop'
  }
];

const FULL_VERSION_CHANGELOG: VersionChangelogEntry[] = [
  ...LOCAL_CHANGELOG_EXTENSIONS,
  ...VERSION_CHANGELOG_HISTORY
];

type ActiveDocsTab = 'changelog' | 'inventory' | 'roadmap' | 'architecture';

export function SystemChangelogAndDocsView() {
  const [activeTab, setActiveTab] = useState<ActiveDocsTab>('changelog');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState<string>('Todas');
  const [expandedVersions, setExpandedVersions] = useState<Record<string, boolean>>({
    'v5.56.0': true,
    'v5.55.0': true,
    'v5.54.0': true,
    'v5.53.0': true,
    'v5.52.0': true,
    'v5.51.1': true,
    'v5.51.0': true,
    'v5.50.0': true,
    'v5.49.3': true,
    'v5.49.2': true,
    'v5.49.1': true,
    'v5.49.0': true,
    'v5.48.0': true,
    'v5.47.1': true,
    'v5.47.0': true,
    'v5.46.0': true,
    'v5.45.0': true,
    'v5.44.0': true,
    'v5.43.0': true,
    'v5.42.0': true,
    'v5.41.0': true,
    'v5.40.0': true,
    'v5.39.0': true,
    'v5.38.0': true,
    'v5.37.0': true,
    'v5.36.0': true,
    'v5.35.1': true,
    'v5.35.0': true,
    'v5.34.0': true,
    'v5.33.0': true,
    'v5.32.0': true,
    'v5.31.0': true,
    'v5.30.0': true,
    'v5.29.0': true,
    'v5.28.0': true,
    'v5.27.0': true,
    'v5.26.0': true,
    'v5.25.0': true,
    'v5.24.0': true,
    'v5.23.0': true,
    'v5.22.0': true,
    'v5.21.0': true,
    'v5.20.0': true,
    'v5.19.0': true,
    'v5.18.0': true,
    'v5.17.0': true,
    'v5.16.0': true,
    'v5.15.0': true,
    'v5.14.1': true,
    'v5.14.0': true,
    'v5.13.0': true,
    'v5.12.0': true,
    'v5.11.1': true,
    'v5.11.0': true,
    'v5.10.0': true,
    'v5.9.3': true,
    'v5.9.2': true,
    'v5.9.1': true,
    'v5.9.0': true,
    'v5.8.0': true,
    'v5.7.1': true,
    'v5.7.0': true,
    'v5.6.0': true,
    'v5.5.0': true,
    'v5.4.0': true,
    'v5.3.2': true,
    'v5.3.1': true,
    'v5.3.0': true,
    'v5.2.0': true,
    'v5.1.0': true,
    'v5.0.2': true,
    'v5.0.1': true,
    'v5.0.0': true,
    'v4.9.7': true,
    'v4.9.6': true,
    'v4.9.5': true,
    'v4.9.4': true,
    'v4.9.3.1': true,
    'v4.9.3': true,
    'v4.9.2': true,
    'v4.9.1': true,
    'v4.9.0': true,
    'v4.8.2': true,
    'v4.8.1': true,
    'v4.8.0': true,
    'v4.7.0': true,
    'v4.6.2': true,
    'v4.6.1': true,
    'v4.6.0': true,
    'v4.5.0': true,
    'v4.4.0': true,
    'v4.3.1': true,
    'v4.3.0': true,
    'v4.2.1': true,
    'v4.2.0': true,
    'v4.1.1': true,
    'v4.1.0': true,
    'v4.0.3': true,
    'v4.0.2': true,
    'v4.0.1': true,
    'v4.0.0': true,
    'v3.9.0': true,
    'v3.8.0': true,
    'v3.7.0': true,
    'v3.6.2': true,
    'v3.6.1': true,
    'v3.6.0': true,
    'v3.5.0': true,
    'v3.4.5': true,
    'v3.4.0': true
  });
  const [expandedInventoryCards, setExpandedInventoryCards] = useState<Record<string, boolean>>({
    combat_engine: true,
    character_creator: true
  });

  const toggleVersionExpand = (version: string) => {
    setExpandedVersions((prev) => ({
      ...prev,
      [version]: !prev[version]
    }));
  };

  const toggleInventoryExpand = (id: string) => {
    setExpandedInventoryCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Filtrado reactivo de versiones
  const filteredChangelogs = useMemo(() => {
    return FULL_VERSION_CHANGELOG.filter((item) => {
      const matchesPhase = selectedPhaseFilter === 'Todas' || item.phase === selectedPhaseFilter;
      if (!matchesPhase) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase();
      return (
        item.version.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.author ?? '').toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q)) ||
        item.filesTouched.some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [selectedPhaseFilter, searchQuery]);

  // Filtrado de inventario
  const filteredInventory = useMemo(() => {
    if (!searchQuery.trim()) return ADDED_FEATURES_INVENTORY;
    const q = searchQuery.toLowerCase();
    return ADDED_FEATURES_INVENTORY.filter(
      (sys) =>
        sys.title.toLowerCase().includes(q) ||
        sys.summary.toLowerCase().includes(q) ||
        sys.componentView.toLowerCase().includes(q) ||
        (sys.engineModule && sys.engineModule.toLowerCase().includes(q)) ||
        sys.subsystems.some((sub) => sub.name.toLowerCase().includes(q) || sub.description.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const phaseTabs: Array<{ id: string; label: string }> = [
    { id: 'Todas', label: 'Todas las Fases' },
    { id: 'Codex', label: 'v3.5.0 Codex' },
    { id: 'Oneshot', label: 'v3.4.5 Oneshot' },
    { id: 'Fase 3', label: 'Fase 3' },
    { id: 'Fase 2', label: 'Fase 2' },
    { id: 'Fase 1', label: 'Fase 1' },
    { id: 'Fase 0', label: 'Fase 0' }
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* CABECERA PRINCIPAL ESTILO CODEX TÁCTICO */}
      <div className="relative border border-[#1f2438] bg-[#0d0e15] p-6 chamfer-4 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold tracking-widest uppercase bg-cyan-950/80 text-cyan-400 border border-cyan-500/30">
                SYSTEM CODEX // DOCUMENTACIÓN MAESTRA
              </span>
              <span className="px-2 py-0.5 text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> v4.0.0 OPERATIVO
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-tech font-bold text-white tracking-wider flex items-center gap-3">
              <BookOpen className="w-7 h-7 text-cyan-400" />
              SISTEMA, ARQUITECTURA & CHANGELOG MAESTRO
            </h1>
            <p className="text-sm text-[#94a3b8] max-w-3xl leading-relaxed">
              Auditoría integral versión por versión de CPR Omni-Deck (v1.0.0 a v4.0.0), inventario de los 8 grandes
              módulos interactivos, estado del roadmap de Fases (0 a 5) con paridad de la Companion App, y especificación técnica de contratos.
            </p>
          </div>

          {/* TARJETA DE MÉTRICAS RÁPIDAS EN VIVO */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#12141f] border border-[#1f2438] p-3 chamfer-2">
            <div className="text-center px-2 py-1">
              <div className="text-xs text-[#64748b] font-mono uppercase">Ítems Pack</div>
              <div className="text-lg font-mono font-bold text-cyan-400">{SYSTEM_METRICS_SUMMARY.totalPackItems}</div>
            </div>
            <div className="text-center px-2 py-1 border-l border-[#1f2438]">
              <div className="text-xs text-[#64748b] font-mono uppercase">PNJs & Bosses</div>
              <div className="text-lg font-mono font-bold text-rose-400">{SYSTEM_METRICS_SUMMARY.totalEnemies}</div>
            </div>
            <div className="text-center px-2 py-1 border-l border-[#1f2438]">
              <div className="text-xs text-[#64748b] font-mono uppercase">Artes Marciales</div>
              <div className="text-lg font-mono font-bold text-amber-400">{SYSTEM_METRICS_SUMMARY.totalMartialArtsForms}</div>
            </div>
            <div className="text-center px-2 py-1 border-l border-[#1f2438]">
              <div className="text-xs text-[#64748b] font-mono uppercase">Cuerpos FBC</div>
              <div className="text-lg font-mono font-bold text-emerald-400">{SYSTEM_METRICS_SUMMARY.totalFbcBodies}</div>
            </div>
          </div>
        </div>

        {/* BARRA DE BÚSQUEDA INSTANTÁNEA GLOBAL */}
        <div className="mt-6 pt-4 border-t border-[#1f2438] flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por versión, mecánica, arma, FBC, Quickhack o PNJ..."
              className="w-full bg-[#12141f] border border-[#23283b] text-sm text-[#e2e8f0] pl-9 pr-4 py-2 chamfer-2 focus:outline-none focus:border-cyan-500 transition-colors placeholder:text-[#475569]"
            />
          </div>

          <div className="text-xs text-[#64748b] font-mono flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-cyan-500" />
            <span>Filtro activo sobre {filteredChangelogs.length} versiones y {filteredInventory.length} módulos</span>
          </div>
        </div>
      </div>

      {/* PESTAÑAS NAVEGABLES DEL PORTAL */}
      <div className="flex border-b border-[#1f2438] gap-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('changelog')}
          className={`flex items-center gap-2 px-5 py-3 font-tech text-sm tracking-wider uppercase border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'changelog'
              ? 'border-cyan-400 text-cyan-300 bg-cyan-950/20 font-bold'
              : 'border-transparent text-[#64748b] hover:text-[#e2e8f0] hover:bg-[#12141f]'
          }`}
        >
          <GitCommit className="w-4 h-4" />
          <span>HISTORIAL DE VERSIONES (CHANGELOG v1.0 – v3.5)</span>
          <span className="px-1.5 py-0.2 text-[10px] font-mono bg-[#1c2235] rounded text-cyan-400">
            {VERSION_CHANGELOG_HISTORY.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('inventory')}
          className={`flex items-center gap-2 px-5 py-3 font-tech text-sm tracking-wider uppercase border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'inventory'
              ? 'border-amber-400 text-amber-300 bg-amber-950/20 font-bold'
              : 'border-transparent text-[#64748b] hover:text-[#e2e8f0] hover:bg-[#12141f]'
          }`}
        >
          <Boxes className="w-4 h-4" />
          <span>INVENTARIO COMPLETO DE SISTEMAS</span>
          <span className="px-1.5 py-0.2 text-[10px] font-mono bg-[#1c2235] rounded text-amber-400">
            {ADDED_FEATURES_INVENTORY.length} Módulos
          </span>
        </button>

        <button
          onClick={() => setActiveTab('roadmap')}
          className={`flex items-center gap-2 px-5 py-3 font-tech text-sm tracking-wider uppercase border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'roadmap'
              ? 'border-emerald-400 text-emerald-300 bg-emerald-950/20 font-bold'
              : 'border-transparent text-[#64748b] hover:text-[#e2e8f0] hover:bg-[#12141f]'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>ROADMAP DE FASES (0–5) & MÓDULOS PREMIUM</span>
          <span className="px-1.5 py-0.2 text-[10px] font-mono bg-[#1c2235] rounded text-emerald-400">
            Fases 0..3 OK
          </span>
        </button>

        <button
          onClick={() => setActiveTab('architecture')}
          className={`flex items-center gap-2 px-5 py-3 font-tech text-sm tracking-wider uppercase border-b-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'architecture'
              ? 'border-rose-400 text-rose-300 bg-rose-950/20 font-bold'
              : 'border-transparent text-[#64748b] hover:text-[#e2e8f0] hover:bg-[#12141f]'
          }`}
        >
          <Code2 className="w-4 h-4" />
          <span>ARQUITECTURA & CONTRATOS TÉCNICOS</span>
        </button>
      </div>

      {/* CONTENIDO 1: HISTORIAL DE VERSIONES (CHANGELOG) */}
      {activeTab === 'changelog' && (
        <div className="space-y-4">
          {/* Subfiltro de Fases */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#0e1017] border border-[#1f2438] p-2.5 chamfer-2">
            <span className="text-xs text-[#64748b] font-mono uppercase mr-2 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-cyan-400" /> Filtrar Fase:
            </span>
            {phaseTabs.map((phase) => (
              <button
                key={phase.id}
                onClick={() => setSelectedPhaseFilter(phase.id)}
                className={`px-3 py-1 text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  selectedPhaseFilter === phase.id
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold'
                    : 'bg-[#151824] text-[#64748b] border border-transparent hover:text-[#cbd5e1] hover:bg-[#1a1e2d]'
                }`}
              >
                {phase.label}
              </button>
            ))}
          </div>

          {/* Línea de tiempo de versiones */}
          <div className="space-y-3">
            {filteredChangelogs.length === 0 ? (
              <div className="p-8 text-center border border-[#1f2438] bg-[#0d0e15] chamfer-2 text-[#64748b]">
                No se encontraron versiones que coincidan con la búsqueda "{searchQuery}".
              </div>
            ) : (
              filteredChangelogs.map((item) => {
                const isExpanded = expandedVersions[item.version] ?? false;
                return (
                  <div
                    key={item.version}
                    className="border border-[#1f2438] bg-[#0e1018] chamfer-2 hover:border-[#2d354e] transition-all overflow-hidden"
                  >
                    {/* Fila de cabecera de versión */}
                    <div
                      onClick={() => toggleVersionExpand(item.version)}
                      className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer hover:bg-[#131722] transition-colors"
                    >
                      <div className="flex items-start md:items-center gap-3">
                        <span className="px-2.5 py-1 text-xs font-mono font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-500/40">
                          {item.version}
                        </span>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm md:text-base font-tech font-bold text-white tracking-wide">
                              {item.title}
                            </span>
                            <span className="px-2 py-0.2 text-[11px] font-mono bg-[#181c2b] text-[#94a3b8] border border-[#262c42]">
                              {item.phase}
                            </span>
                          </div>
                          <div className="text-xs text-[#64748b] font-mono flex items-center gap-2 mt-0.5">
                            <Calendar className="w-3 h-3" />
                            <span>{item.date}</span>
                            {item.author && (
                              <span className={`px-2 py-0.2 text-[11px] font-mono bg-[#181c2b] border ${item.author === 'Claude Code' ? 'text-cyan-300 border-cyan-500/40' : 'text-amber-300 border-amber-500/40'}`}>
                                ✍ {item.author}
                              </span>
                            )}
                            <span>•</span>
                            <span>{item.category}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end md:self-center">
                        <span className="text-xs font-mono px-2 py-0.5 bg-[#161a29] text-cyan-400 border border-[#232a3f]">
                          {item.metricsBadge}
                        </span>
                        <button className="text-[#64748b] hover:text-cyan-400 p-1">
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Detalle expandible */}
                    {isExpanded && (
                      <div className="p-4 pt-0 border-t border-[#181c2b] bg-[#0b0c13] space-y-3">
                        <p className="text-xs md:text-sm text-[#cbd5e1] leading-relaxed pt-3">
                          {item.summary}
                        </p>

                        <div className="space-y-1.5">
                          <div className="text-xs font-mono font-bold text-[#64748b] uppercase tracking-wider">
                            Puntos Destacados & Novedades Mecánicas:
                          </div>
                          <ul className="space-y-1">
                            {item.highlights.map((h, idx) => (
                              <li key={idx} className="text-xs text-[#94a3b8] flex items-start gap-2">
                                <span className="text-cyan-400 mt-0.5">•</span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Archivos tocados */}
                        <div className="pt-2 border-t border-[#151926]">
                          <div className="text-[11px] font-mono text-[#64748b] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                            <Folder className="w-3 h-3 text-cyan-500" /> Archivos Modificados / Creados:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {item.filesTouched.map((f, fIdx) => (
                              <span
                                key={fIdx}
                                className="px-2 py-0.5 text-[10px] font-mono bg-[#141724] border border-[#20273c] text-[#cbd5e1]"
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* CONTENIDO 2: INVENTARIO COMPLETO DE SISTEMAS */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          <div className="p-4 bg-[#0e1017] border border-[#1f2438] chamfer-2 text-xs text-[#94a3b8] flex items-center justify-between">
            <span>
              Inventario de los <strong>8 grandes bloques arquitectónicos</strong> construidos en la aplicación. Cada
              bloque enumera sus subsistemas con estado oficial y libro de referencia.
            </span>
            <span className="font-mono text-cyan-400 font-bold">{filteredInventory.length} Módulos Activos</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredInventory.map((sys) => {
              const isExpanded = expandedInventoryCards[sys.id] ?? false;
              return (
                <div
                  key={sys.id}
                  className="border border-[#1f2438] bg-[#0d0f17] chamfer-2 hover:border-[#2f3752] transition-all overflow-hidden"
                >
                  <div
                    onClick={() => toggleInventoryExpand(sys.id)}
                    className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer hover:bg-[#121522] transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-lg font-tech font-bold text-white tracking-wider">
                          {sys.title}
                        </h2>
                        <span className="px-2 py-0.5 text-xs font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                          {sys.componentView}
                        </span>
                        {sys.engineModule && (
                          <span className="px-2 py-0.5 text-xs font-mono bg-[#181c2c] text-[#94a3b8] border border-[#252c44]">
                            {sys.engineModule}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#94a3b8] max-w-4xl line-clamp-2 md:line-clamp-none">
                        {sys.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-end md:self-center">
                      <span className="px-2.5 py-1 text-xs font-mono font-bold bg-[#141827] text-amber-300 border border-amber-500/30">
                        {sys.liveMetricBadge}
                      </span>
                      <button className="text-[#64748b] hover:text-cyan-400 p-1">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="p-5 pt-0 border-t border-[#181d2d] bg-[#090b10] space-y-3">
                      <div className="text-xs font-mono font-bold text-[#64748b] uppercase tracking-wider pt-3">
                        Subsistemas y Mecánicas Reglamentarias Integradas ({sys.subsystems.length}):
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {sys.subsystems.map((sub, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-3 bg-[#0f111a] border border-[#1b2030] chamfer-1 space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-tech font-bold text-[#e2e8f0] flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                                {sub.name}
                              </span>
                              <span className="text-[10px] font-mono px-1.5 py-0.2 bg-emerald-950/60 text-emerald-400 border border-emerald-500/20 uppercase">
                                {sub.status}
                              </span>
                            </div>
                            <p className="text-xs text-[#94a3b8] leading-relaxed">
                              {sub.description}
                            </p>
                            <div className="text-[10px] font-mono text-[#64748b] pt-1 border-t border-[#161a29]">
                              Fuente: {sub.sourceRulebook}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CONTENIDO 3: ROADMAP DE FASES (0–5) & MÓDULOS PREMIUM */}
      {activeTab === 'roadmap' && (
        <div className="space-y-6">
          {/* Fases del Omni-Deck */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold uppercase bg-emerald-950/80 text-emerald-400 border border-emerald-500/30">
                PLAN MAESTRO // 6 FASES ARQUITECTÓNICAS
              </span>
              <span className="text-xs text-[#64748b] font-mono">Fases 0 a 3 Completadas al 100%</span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {PHASES_ROADMAP_OVERVIEW.map((phase) => (
                <div
                  key={phase.phaseId}
                  className="border border-[#1f2438] bg-[#0d0f17] p-5 chamfer-2 space-y-3"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-base font-tech font-bold text-white tracking-wide">
                        {phase.name}
                      </h3>
                      <span className="px-2 py-0.5 text-xs font-mono bg-[#181c2c] text-[#cbd5e1] border border-[#272e45]">
                        {phase.versionSpan}
                      </span>
                    </div>

                    <span className={`px-2.5 py-0.5 text-xs font-mono font-bold border ${phase.badgeColor}`}>
                      {phase.status}
                    </span>
                  </div>

                  <p className="text-xs md:text-sm text-[#94a3b8] leading-relaxed">
                    {phase.description}
                  </p>

                  <div className="pt-2 border-t border-[#181d2e]">
                    <div className="text-[11px] font-mono font-bold text-[#64748b] uppercase tracking-wider mb-1.5">
                      Entregables y Metas Clave:
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                      {phase.keyDeliverables.map((d, dIdx) => (
                        <li key={dIdx} className="text-xs text-[#cbd5e1] flex items-start gap-2">
                          <span className={phase.status === 'COMPLETADO' ? 'text-emerald-400' : 'text-amber-400'}>
                            {phase.status === 'COMPLETADO' ? '✓' : '○'}
                          </span>
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Módulos Premium Companion App */}
          <div className="space-y-3 pt-4 border-t border-[#1f2438]">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-xs font-mono font-bold uppercase bg-amber-950/80 text-amber-400 border border-amber-500/30">
                💎 PARIDAD COMPANION APP // 5 MÓDULOS PREMIUM
              </span>
              <span className="text-xs text-[#64748b] font-mono">3 Integrados • 2 Planeados (Fase 5 / Premium Expansion)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PREMIUM_MODULES_STATUS.map((mod, mIdx) => (
                <div
                  key={mIdx}
                  className="border border-[#1f2438] bg-[#0c0e15] p-4 chamfer-2 space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-tech font-bold text-white tracking-wide">
                        {mod.name}
                      </h4>
                      <span className={`px-2 py-0.5 text-[10px] font-mono font-bold border ${mod.badgeColor}`}>
                        {mod.status}
                      </span>
                    </div>

                    <div className="text-[11px] font-mono text-cyan-400">
                      Fuente: {mod.sourceBook}
                    </div>

                    <p className="text-xs text-[#94a3b8] leading-relaxed">
                      {mod.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#181d2e] space-y-1">
                    {mod.features.map((feat, fIdx) => (
                      <div key={fIdx} className="text-[11px] text-[#cbd5e1] flex items-start gap-1.5">
                        <span className="text-amber-400">•</span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CONTENIDO 4: ARQUITECTURA TÉCNICA & CONTRATOS */}
      {activeTab === 'architecture' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {[
              {
                title: 'FASE 4 // ARQUITECTURA DEL GM ROLE MASTER CONTROL DECK',
                badge: 'FASE 4 • ROADMAP & SPECS TÉCNICAS',
                description: 'Especificación de ingeniería para la consola de mando del Árbitro: orquestación de las 10 Habilidades de Rol oficiales de Cyberpunk RED, combinada con Tracker Táctico de Iniciativa multi-participante, inyección reactiva de amenazas desde Danger Gal Dossier y control de cronogramas de fabricación y terapia.',
                codeSnippet: `// Contrato de Integración de Habilidades de Rol en Consola GM (Fase 4)
export interface GmRoleMasterControlState {
  // Solo: Detección y priorización de amenazas en telemetría
  soloCombatAwareness: { activeThreats: string[]; spotterBonus: number };
  // Netrunner: Arquitectura de Red activa, topología de pisos y Black ICE
  netrunnerTopology: { activeArchitectureId: string; currentFloor: number; iceAlertLevel: 'low' | 'alert' | 'lockdown' };
  // Tech: Tiempos de fabricación Maker (Jury Rig, Field Upgrade, Fabrication, Invention)
  techTimers: Array<{ itemId: string; daysRemaining: number; techDv: number; projectType: string }>;
  // Medtech: Lotes de fármacos y crioterapia activa
  medtechBatches: Array<{ patientName: string; therapyDaysLeft: number; pharmaceuticals: string[] }>;
  // Lawman & Exec: Backup response timers y nóminas de operativos corporativos
  lawmanBackupTimer: { turnsUntilArrival: number; backupTier: number } | null;
  execTeamLoyalty: Array<{ memberId: string; loyaltyScore: number; monthlyCost: number }>;
  // Fixer & Rockerboy: Arbitraje de alcance de mercado negro y favor de multitudes
  fixerOperatorMarket: { availableTiers: string[]; haggleMargin: number };
  rockerboyCrowdFavor: { audienceSize: number; currentVenueTier: number; activeFavor: string };
}`,
                details: [
                  'Orquestación de las 10 Habilidades de Rol: Arbitraje centralizado de Combat Awareness (Solo), Interface (Netrunner), Maker (Tech), Medicine (Medtech), Credibility (Media), Teamwork (Exec), Backup (Lawman), Operator (Fixer), Moto (Nomad) y Charismatic Impact (Rockerboy).',
                  'Tracker Táctico de Iniciativa Multi-Participante: Integración fluida entre personajes de jugadores, goons procedurales y bosses de Danger Gal Dossier.',
                  'Generador de Encuentros & Peligro Urbano: Tablas de calor por zona de Night City (Executive Zone, Upper Marina, Watson Sub-Districts, Combat Zone) con tiradas climáticas y de radiación.',
                  'Gestor de Deuda, Alquiler y Estilo de Vida: Cobro automatizado de rentas (Cargo Container, Cube Hotel, Studio, Penthouse) y liquidación de cuotas corporativas.'
                ]
              },
              ...ARCHITECTURE_AND_GUIDE_DOCS
            ].map((doc, idx) => (
              <div
                key={idx}
                className="border border-[#1f2438] bg-[#0d0f17] p-5 chamfer-2 space-y-3"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <h3 className="text-base font-tech font-bold text-white tracking-wide">
                    {doc.title}
                  </h3>
                  <span className="px-2.5 py-0.5 text-xs font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                    {doc.badge}
                  </span>
                </div>

                <p className="text-xs md:text-sm text-[#94a3b8] leading-relaxed">
                  {doc.description}
                </p>

                {doc.codeSnippet && (
                  <pre className="p-3 bg-[#08090e] border border-[#1a1f30] text-xs font-mono text-emerald-400 overflow-x-auto rounded">
                    <code>{doc.codeSnippet}</code>
                  </pre>
                )}

                <ul className="space-y-1.5 pt-2 border-t border-[#181d2e]">
                  {doc.details.map((detail, dIdx) => (
                    <li key={dIdx} className="text-xs text-[#cbd5e1] flex items-start gap-2">
                      <span className="text-cyan-400 mt-0.5">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
