import { lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react';
import { 
  Crosshair, 
  User, 
  BookOpen, 
  FolderArchive, 
  Terminal, 
  Cpu,
  UserPlus,
  Network,
  Train,
  FileText,
  Users,
  Dices,
  SlidersHorizontal,
  MoreHorizontal
} from 'lucide-react';
import { useCharacterStore } from './store/useCharacterStore';
import { TopHudBar } from './features/layout/TopHudBar';
import { RulesCheatSheetDrawer } from './features/rules/RulesCheatSheetDrawer';
import { PersistenceBanner } from './components/PersistenceBanner';
import { Popover } from './components/Popover';
import { GO_TAB_EVENT, useUiLayoutStore } from './store/uiLayoutStore';
import { SheetStyleSwitch } from './features/nightcity/SheetStyleSwitch';
import './features/nightcity/nightcity.css';
import { CloudStatusChip } from './components/CloudStatusChip';
import { useAuthStore } from './sync/authStore';
import { useRollRequests } from './sync/rollRequests';
import { initCloudSync } from './sync/cloudCharacters';
import { startTableSync } from './sync/tableSync';
import { initGmActorsSync } from './store/gmActorsStore';
import { captureInviteFromUrl } from './sync/inviteLink';
import { canSeeGmOnly, useGmAccess } from './store/gmAccess';

// Cada vista se carga al abrir su pestaña para no meter toda la app en un solo bundle.
// v5.23.0 (plan 28): aviso de tirada pedida por el GM; se carga solo cuando hay un pedido para mí. [Claude Code · 2026-11-12]
const RollRequestPrompt = lazy(() => import('./features/gmmode/RollRequestPrompt'));
const CombatHudView = lazy(() => import('./features/combat/CombatHudView').then((m) => ({ default: m.CombatHudView })));
const NightCitySheet = lazy(() => import('./features/nightcity/NightCitySheet').then((m) => ({ default: m.NightCitySheet })));
const StreetLabView = lazy(() => import('./features/sheet/StreetLabView').then((m) => ({ default: m.StreetLabView })));
const CharacterCreatorWizard = lazy(() => import('./features/creator/CharacterCreatorWizard').then((m) => ({ default: m.CharacterCreatorWizard })));
const CyberwareRipperdocView = lazy(() => import('./features/cyberware/CyberwareRipperdocView').then((m) => ({ default: m.CyberwareRipperdocView })));
const CompendiumView = lazy(() => import('./features/compendium/CompendiumView').then((m) => ({ default: m.CompendiumView })));
const DataPackManagerView = lazy(() => import('./features/datapacks/DataPackManagerView').then((m) => ({ default: m.DataPackManagerView })));
const FixerDeckView = lazy(() => import('./features/gm/FixerDeckView').then((m) => ({ default: m.FixerDeckView })));
// [Claude Code · 2026-10-24] v5.0.0 (plan 16): mesa online.
const CloudTableView = lazy(() => import('./features/cloud/CloudTableView').then((m) => ({ default: m.CloudTableView })));
const NetAndRolesDeckView = lazy(() => import('./features/netroles/NetAndRolesDeckView').then((m) => ({ default: m.NetAndRolesDeckView })));
const RedChromeCargoView = lazy(() => import('./features/oneshot/RedChromeCargoView').then((m) => ({ default: m.RedChromeCargoView })));
// v5.19.0 [Claude Code · 2026-11-11]: tablas del GM de los Interface RED (plan 27).
const GmModeView = lazy(() => import('./features/gmmode/GmModeView').then((m) => ({ default: m.GmModeView })));
const GmTablesView = lazy(() => import('./features/gmtables/GmTablesView').then((m) => ({ default: m.GmTablesView })));
const SystemChangelogAndDocsView = lazy(() => import('./features/docs/SystemChangelogAndDocsView').then((m) => ({ default: m.SystemChangelogAndDocsView })));

type TabKey = 'combat' | 'sheet' | 'cyberware' | 'netroles' | 'compendium' | 'packs' | 'gm' | 'mesa' | 'oneshot' | 'gmtables' | 'gmmode' | 'creator' | 'docs';
/** Pestañas que solo ve el GM (canSeeGmOnly). */
const GM_ONLY_TABS: TabKey[] = ['oneshot', 'gmtables', 'gmmode'];

export default function App() {
  // [Claude Code · 2026-10-24] Plan 18: con un link ?unirse=… se abre directo la pestaña MESA.
  const sheetStyle = useUiLayoutStore((s) => s.sheetStyle);
  const [activeTab, setActiveTab] = useState<TabKey>(() => (captureInviteFromUrl() ? 'mesa' : 'combat'));
  const nightCity = sheetStyle === 'nightcity';
  // La marca va en body, así también llega a los carteles, que se dibujan fuera de #root. [Claude Code · 2026-12-04]
  useLayoutEffect(() => { document.body.toggleAttribute('data-nc', nightCity); }, [nightCity]);
  const appTheme = useCharacterStore((state) => state.appTheme);
  // v5.7.1 [Claude Code · 2026-10-30]: Red Chrome Cargo es una misión: solo la ve el GM (pedido de Giuliano).
  const gmOnlyVisible = canSeeGmOnly(useGmAccess().mode);
  useEffect(() => {
    if (!gmOnlyVisible && GM_ONLY_TABS.includes(activeTab)) setActiveTab('combat');
  }, [gmOnlyVisible, activeTab]);

  const myUid = useAuthStore((s) => s.user?.uid);
  const hasRollRequest = useRollRequests((s) => !!myUid && s.requests.some((r) => r.status === 'pending' && r.targetUid === myUid));
  // [Claude Code · 2026-10-24] v5.0.0 (plan 16): si ya había entrado a la nube, retoma la sesión.
  useEffect(() => { initCloudSync(); startTableSync(); initGmActorsSync(); void useAuthStore.getState().initAuth(); }, []);

  // [Claude Code · 2026-12-03] Los colores de cada tema salen de plugins/themeColors.ts; acá solo se elige cuál.
  useEffect(() => { document.documentElement.dataset.appTheme = appTheme || 'edgerunners_2077'; }, [appTheme]);
  useEffect(() => {
    const onGo = (e: Event) => setActiveTab((e as CustomEvent<TabKey>).detail);
    window.addEventListener(GO_TAB_EVENT, onGo);
    return () => window.removeEventListener(GO_TAB_EVENT, onGo);
  }, []);

  const themeConfig = nightCity ? {
    activeTab: 'border-[#38bdf8] text-[#38bdf8] font-bold',
    activeIcon: 'text-[#38bdf8]',
    selection: 'selection:bg-[#38bdf8] selection:text-black'
  } : {
    neo_red: {
      activeTab: 'border-[#dc2626] text-white bg-[#dc2626]/10 font-bold',
      activeIcon: 'text-[#dc2626]',
      selection: 'selection:bg-[#dc2626] selection:text-white'
    },
    edgerunners_2077: {
      activeTab: 'border-[#fcee0a] text-white font-bold',
      activeIcon: 'text-[#fcee0a]',
      selection: 'selection:bg-[#fcee0a] selection:text-black'
    },
    danger_gal_pink: {
      activeTab: 'border-[#ff2a85] text-white font-bold',
      activeIcon: 'text-[#ff2a85]',
      selection: 'selection:bg-[#ff2a85] selection:text-white'
    }
  }[appTheme || 'edgerunners_2077'];

  // [Claude Code · 2026-12-03] Retoque visual: 6 pestañas a la vista y el resto en "Más", con nombres cortos.
  const mainTabs: Array<{ id: TabKey; label: string; icon: React.ReactNode }> = [
    { id: 'combat', label: 'Combate', icon: <Crosshair className="w-4 h-4" /> },
    { id: 'sheet', label: 'Ficha', icon: <User className="w-4 h-4" /> },
    { id: 'cyberware', label: 'Cyber', icon: <Cpu className="w-4 h-4" /> },
    { id: 'netroles', label: 'Net y rol', icon: <Network className="w-4 h-4" /> },
    { id: 'compendium', label: 'Tienda', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'mesa', label: 'Mesa', icon: <Users className="w-4 h-4" /> }
  ];
  const moreGroups: Array<{ title: string; tabs: Array<{ id: TabKey; label: string; hint: string; icon: React.ReactNode }> }> = [
    {
      title: 'Personaje y datos',
      tabs: [
        { id: 'creator', label: 'Crear personaje', hint: 'Paso a paso', icon: <UserPlus className="w-4 h-4" /> },
        { id: 'packs', label: 'Paquetes de datos', hint: 'Importar y exportar .cprpack', icon: <FolderArchive className="w-4 h-4" /> },
        { id: 'docs', label: 'Novedades', hint: 'Cambios y documentación', icon: <FileText className="w-4 h-4" /> }
      ]
    },
    {
      title: 'Para el GM',
      tabs: [
        // v5.21.0 (plan 28): panel del GM. [Claude Code · 2026-11-12]
        { id: 'gmmode', label: 'Modo GM', hint: 'Toda la mesa de un vistazo', icon: <SlidersHorizontal className="w-4 h-4" /> },
        { id: 'gm', label: 'Fixer Deck', hint: 'Herramientas del GM', icon: <Terminal className="w-4 h-4" /> },
        { id: 'gmtables', label: 'Tablas del GM', hint: 'Generadores de los libros', icon: <Dices className="w-4 h-4" /> },
        { id: 'oneshot', label: 'Red Chrome Cargo', hint: 'Aventura lista para dirigir', icon: <Train className="w-4 h-4" /> }
      ]
    }
  ];
  const visibleGroups = moreGroups
    .map((g) => ({ ...g, tabs: g.tabs.filter((t) => !GM_ONLY_TABS.includes(t.id) || gmOnlyVisible) }))
    .filter((g) => g.tabs.length > 0);
  const activeMore = visibleGroups.flatMap((g) => g.tabs).find((t) => t.id === activeTab);
  const tabClass = (on: boolean) =>
    `flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 w-full h-13 md:h-14 md:px-3 border-b-2 font-tech text-xs md:text-base whitespace-nowrap cursor-pointer ${
      on ? themeConfig.activeTab : 'border-transparent text-[#94a3b8] hover:text-white'
    }`;

  return (
    <div className={`min-h-screen bg-[#0a0b0e] text-[#cbd5e1] flex flex-col font-sans ${themeConfig.selection}`}>
      <TopHudBar onOpenStreetLab={() => setActiveTab('sheet')}>
        {/* En el celular las pestañas quedan fijas arriba de todo; en md+ comparten renglón con el encabezado. */}
        <nav aria-label="Secciones" className="sticky top-0 z-40 md:static border-y border-[#1f222e] md:border-0 bg-[#0d0e13] md:bg-transparent md:order-1">
          <ul className="grid grid-cols-7 md:flex m-0 p-0 list-none">
            {mainTabs.map((tab) => (
              <li key={tab.id} className="min-w-0">
                <button type="button" onClick={() => setActiveTab(tab.id)} aria-current={activeTab === tab.id ? 'page' : undefined} className={tabClass(activeTab === tab.id)}>
                  <span className={`md:hidden ${activeTab === tab.id ? themeConfig.activeIcon : ''}`}>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              </li>
            ))}
            <li className="min-w-0">
              <Popover
                buttonClass={tabClass(!!activeMore)}
                label={<><MoreHorizontal className="w-4 h-4 md:hidden" /><span className="truncate max-w-full">{activeMore ? activeMore.label : 'Más'}</span></>}
                title="Más secciones"
                panelClass="w-72 md:right-auto md:left-0 space-y-3"
              >
                {(close) => visibleGroups.map((g) => (
                  <section key={g.title}>
                    <h2 className="m-0 mb-1 px-2 text-xs font-bold text-[#94a3b8]">{g.title}</h2>
                    {g.tabs.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => { setActiveTab(t.id); close(); }}
                        aria-current={activeTab === t.id ? 'page' : undefined}
                        className={`w-full flex items-center gap-3 px-2 py-2 text-left rounded-xs hover:bg-[#1c1e28] ${activeTab === t.id ? 'text-white bg-[#1c1e28]' : 'text-[#cbd5e1]'}`}
                      >
                        <span className={activeTab === t.id ? themeConfig.activeIcon : 'text-[#94a3b8]'}>{t.icon}</span>
                        <span>
                          <span className="block text-sm font-bold">{t.label}</span>
                          <span className="block text-xs text-[#94a3b8]">{t.hint}</span>
                        </span>
                      </button>
                    ))}
                  </section>
                ))}
              </Popover>
            </li>
            <li className="hidden md:flex items-center"><CloudStatusChip onClick={() => setActiveTab('mesa')} /></li>
          </ul>
        </nav>
      </TopHudBar>

      {/* Contenedor Principal de Vistas Modulares */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        {hasRollRequest && <Suspense fallback={null}><RollRequestPrompt /></Suspense>}
        <Suspense fallback={<div className="font-mono-code text-xs text-[#64748b] p-4">Cargando módulo...</div>}>
        <SheetStyleSwitch />
        {activeTab === 'sheet' && (nightCity ? <NightCitySheet /> : <StreetLabView />)}
        {/* Las demás secciones son las mismas en las dos versiones: en Night City, este marco les cambia letra y formas. */}
        {activeTab !== 'sheet' && <div className={nightCity ? 'nc nc-view' : undefined}><div className={nightCity ? 'sheet-root' : undefined}>
        {activeTab === 'combat' && <CombatHudView />}
        {activeTab === 'gmtables' && gmOnlyVisible && <GmTablesView />}
        {activeTab === 'gmmode' && gmOnlyVisible && <GmModeView />}
        {activeTab === 'creator' && (
          <CharacterCreatorWizard
            onClose={() => setActiveTab('sheet')}
            onComplete={() => setActiveTab('sheet')}
          />
        )}
        {activeTab === 'cyberware' && <CyberwareRipperdocView />}
        {activeTab === 'netroles' && <NetAndRolesDeckView />}
        {activeTab === 'compendium' && <CompendiumView />}
        {activeTab === 'packs' && <DataPackManagerView onNavigateTab={(tab) => setActiveTab(tab)} />}
        {activeTab === 'gm' && <FixerDeckView />}
        {activeTab === 'mesa' && <CloudTableView />}
        {activeTab === 'oneshot' && gmOnlyVisible && <RedChromeCargoView />}
        {activeTab === 'docs' && <SystemChangelogAndDocsView />}
        </div></div>}
        </Suspense>
      </main>

      {/* Rules Cheat Sheet Drawer persistente */}
      <RulesCheatSheetDrawer />
      <PersistenceBanner />
    </div>
  );
}
