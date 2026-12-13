import React, { useState, useMemo, useCallback } from 'react';
import coreData from '../../data/core-rules.cprpack.json';
import { useCharacterStore } from '../../store/useCharacterStore';
import { CyberwareIcon } from '../cyberware/CyberwareIcon';
import { WeaponImage } from '../combat/WeaponImage';
import { GearImage } from './GearImage';
import { HomebrewPicture } from '../../components/HomebrewPicture';
import { ItemVisualPlaceholder } from '../../components/ItemVisualPlaceholder';
import type { WeaponItem, ArmorItem } from '../../types/cyberpunk';
import { RANGE_BRACKETS, getWeaponRangeProfile } from '../../data/rangeTables';
import { getAutofireRulesSummary, parseHumanityLossAverage } from '../../engine/characterEngine';
import { canInstallAnother, countInstalls } from '../../engine/cyberwareEffects';
import { ammoUnitsPerPurchase } from '../../engine/ammoUnits';
import { SOURCEBOOKS_CATALOG, EXPANSION_RULE_SYSTEMS } from '../../data/expansionRulesData';
import { pdfInfo } from '../../data/catalogSources';
import { CORGO77_TITLE, isHomebrewId } from '../../data/homebrew/homebrewIds';
import { HomebrewBadge } from '../../components/HomebrewBadge';
import {
  CATALOG, CATALOG_CATEGORIES, EMPTY_FILTER, OFFICIAL_CATALOG, canBuyItem, catalogSections, countCatalog, filterCatalog, groupLabel,
  type Catalog, type CatalogCategory, type CatalogFilter, type CatalogSection
} from '../../engine/catalogFilter';
import { CatalogSidebar, type SidebarCategory } from './CatalogSidebar';
import { cyberwareNotices } from '../../engine/cyberwareNeeds';
import { VehicleCard } from './VehicleCatalogList';
import { AcpaCatalog } from './AcpaCatalog';
import {
  getWeaponClassAndRebuildInfo,
  getAmmoTypeTooltip as getAmmoTooltipInfo,
  getCyberwareCategoryTooltip,
  type WeaponClassAndRebuildInfo
} from '../../data/weaponAndCyberwareTooltips';
import type { SourceBookId } from '../../data/enemiesCatalog';
import { 
  Search, 
  Crosshair, 
  Shield, 
  Cpu, 
  Terminal, 
  Disc, 
  Wrench, 
  Pill, 
  Package, 
  Check, 
  Plus, 
  LayoutGrid,
  List,
  Coins, 
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Info,
  Layers,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Car,
  Bot
} from 'lucide-react';


// v5.53.0 (plan 37): un casco homebrew solo va en la cabeza; el traje de buceo, siempre en las dos partes. [Claude Code · 2026-12-12]
const wearsOn = (a: { wearOn?: string }, loc: 'head' | 'body' | 'both'): boolean => !a.wearOn || a.wearOn === 'any' || a.wearOn === loc;
/** La ficha guarda "Flak (Head)"; con `includes`, "Heavy Flak Armor" marcaba también a Flak. */
const isWorn = (worn: string, name: string): boolean => worn === name || worn.startsWith(`${name} (`);

/** v5.25.0: el Metalgear de IR5 p.123 penaliza distinto a REF, DEX y MOVE. [Claude Code · 2026-11-12] */
function armorPenaltyLabel(a: { penalty: number; penaltyDex?: number; penaltyMove?: number }): string {
  const dex = a.penaltyDex ?? a.penalty;
  const move = a.penaltyMove ?? a.penalty;
  return dex === a.penalty && move === a.penalty ? String(a.penalty) : `REF ${a.penalty} / DEX ${dex} / MOVE ${move}`;
}

export type CompendiumCategory = 
  | 'all' 
  | 'weapons' 
  | 'armor' 
  | 'cyberware' 
  | 'programs' 
  | 'ammunition' 
  | 'attachments' 
  | 'drugs' 
  | 'gear';

/** Ítems por tipo en la vista "Todo". */
const PREVIEW_ITEMS = 6;

const CATEGORY_LABELS: Record<CatalogCategory, string> = {
  weapons: 'Armas', armor: 'Blindajes', cyberware: 'Ciberware', programs: 'Programas',
  ammunition: 'Munición', attachments: 'Accesorios', drugs: 'Drogas', gear: 'Equipo', vehicles: 'Vehículos', acpa: 'ACPA'
};
const CATEGORY_ICONS: Record<CatalogCategory, React.ReactNode> = {
  weapons: <Crosshair className="w-3.5 h-3.5 shrink-0" />, armor: <Shield className="w-3.5 h-3.5 shrink-0" />,
  cyberware: <Cpu className="w-3.5 h-3.5 shrink-0" />, programs: <Terminal className="w-3.5 h-3.5 shrink-0" />,
  ammunition: <Disc className="w-3.5 h-3.5 shrink-0" />, attachments: <Wrench className="w-3.5 h-3.5 shrink-0" />,
  drugs: <Pill className="w-3.5 h-3.5 shrink-0" />, gear: <Package className="w-3.5 h-3.5 shrink-0" />,
  vehicles: <Car className="w-3.5 h-3.5 shrink-0" />, acpa: <Bot className="w-3.5 h-3.5 shrink-0" />
};
const categoriesConfig: SidebarCategory[] = [
  { key: 'all', label: 'Todo', icon: <LayoutGrid className="w-3.5 h-3.5 shrink-0" /> },
  ...CATALOG_CATEGORIES.map((key) => ({ key, label: CATEGORY_LABELS[key], icon: CATEGORY_ICONS[key] }))
];

/** Libros con sinopsis propia en SOURCEBOOKS_CATALOG. */
const PDF_SYNOPSIS: Record<string, SourceBookId> = {
  'Cyberpunk RED Core Rulebook': 'core',
  'Black Chrome Tech & Style Guide': 'black_chrome',
  'Cyberpunk: Edgerunners Mission Kit': 'cemk_2077',
  'Danger Gal Dossier': 'danger_gal'
};

type ViewMode = 'cards' | 'table';

interface FeedbackState {
  id: string;
  message: string;
  isError?: boolean;
}

/* Tactical Cyberpunk Tooltip Helper */
export const TacticalTooltip: React.FC<{
  term: 'ROF' | 'SP' | 'HL' | 'MAG' | 'HANDS' | 'DV';
  children: React.ReactNode;
  className?: string;
}> = ({ term, children, className = '' }) => {
  const descriptions: Record<string, string> = {
    ROF: 'ROF (Rate of Fire / Cadencia de Fuego): Número de ataques que puedes hacer con esta arma en una sola Acción de Ataque por turno (ej. ROF 2 = 2 ataques por turno).',
    SP: 'SP (Stopping Power): Poder de parada del blindaje. Se resta al daño de cada ataque que te impacte.',
    HL: 'HL (Humanity Loss): Pérdida de Humanidad al instalar este implante de Cyberware.',
    MAG: 'MAG (Cargador): Cantidad de balas que caben en el cargador estándar antes de tener que usar una Acción para recargar.',
    HANDS: 'Manos requeridas para empuñar y atacar con el arma.',
    DV: 'DV (Difficulty Value): Número objetivo que debes igualar o superar con tu tirada (STAT + SKILL + 1d10).'
  };
  const text = descriptions[term] || '';

  return (
    <span
      className={`group/tip relative inline-flex items-center cursor-help underline decoration-dotted underline-offset-2 ${className}`}
      title={text}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
      <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/tip:flex flex-col items-center z-50 w-64 text-left">
        <span className="bg-[#0b0e17] text-[#e2e8f0] text-[10px] font-mono-code font-normal leading-relaxed p-2.5 rounded-xs border border-[#38bdf8]/60 shadow-xl shadow-black/90">
          {text}
        </span>
        <span className="w-1.5 h-1.5 bg-[#0b0e17] border-r border-b border-[#38bdf8]/60 rotate-45 -mt-1" />
      </span>
    </span>
  );
};

/** v5.52.0 (plan 37): botón de compra. Sin precio o Iconic no se compra; en modo Loot se obtiene igual. [Claude Code · 2026-12-12] */
const AcquireButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { blocked: boolean }> = ({ blocked, children, ...rest }) =>
  blocked
    ? <span className="px-2 py-0.5 text-[10px] font-mono-code text-[#94a3b8] shrink-0" title="No se compra: se obtiene en modo Loot o lo da el GM">No se vende</span>
    : <button {...rest}>{children}</button>;

const priceText = (item: { cost: number; notForSale?: boolean; iconic?: boolean; costTier?: string }): string =>
  canBuyItem(item) ? `${item.cost} eb` : item.iconic ? ['⭐ Iconic', item.costTier].filter(Boolean).join(' · ') : 'Sin precio';

/* Origin SourceBook Badge Helper */
// v5.50.0 (plan 36): el sello dice el PDF real y la página, cuando está cargada. [Claude Code · 2026-12-11]
const renderPdfBadge = (title?: string, page?: number) => {
  if (title === CORGO77_TITLE) return <HomebrewBadge page={page} />;
  const info = pdfInfo(title);
  const color = info?.family.color ?? '#94a3b8';
  return (
    <span className="inline-flex flex-wrap items-center gap-x-1 min-w-0">
      <span
        className="px-1.5 py-0.5 rounded-xs text-[9px] font-mono-code font-bold border"
        style={{ color, borderColor: `${color}66`, backgroundColor: `${color}26` }}
        title={title}
      >
        {info?.pdf.short ?? title ?? 'Sin libro'}
      </span>
      {page ? <span className="text-[9px] font-mono-code text-[#94a3b8]" title="Página del libro">p.{page}</span> : null}
    </span>
  );
};

/** Sello del libro en "Sistemas y reglas nuevas", que se ordena por libro y no por PDF. */
const renderBookBadge = (bookId?: string) => {
  const book = SOURCEBOOKS_CATALOG.find((b) => b.id === bookId);
  const color = book?.accentColor ?? '#94a3b8';
  return (
    <span
      className="px-1.5 py-0.5 rounded-xs text-[9px] font-mono-code font-bold border shrink-0"
      style={{ color, borderColor: `${color}66`, backgroundColor: `${color}26` }}
      title={book?.title}
    >
      {book?.shortBadge ?? bookId}
    </span>
  );
};

const QUICK_AMMO_TYPES = [
  'Basic',
  'Armor-Piercing',
  'Expansive',
  'Incendiary',
  'Smart',
  'Rubber',
  'EMP',
  'Biotoxin',
  'Poison',
  'Sleep'
];

const WeaponClassTooltip: React.FC<{
  weaponInfo: WeaponClassAndRebuildInfo;
  notes?: string;
  children: React.ReactNode;
  className?: string;
}> = ({ weaponInfo, notes, children, className = '' }) => {
  return (
    <span className={`group/wtip relative inline-flex items-center cursor-help ${className}`}>
      {children}
      <span className="pointer-events-none absolute bottom-full left-0 mb-2 hidden group-hover/wtip:flex flex-col z-50 w-72 text-left">
        <span className="bg-[#0b0e17] text-[#e2e8f0] text-[10px] font-mono-code p-2.5 rounded-xs border border-cyan-500/70 shadow-2xl space-y-1">
          <div className="font-tech text-xs font-bold text-cyan-300 uppercase flex items-center justify-between border-b border-[#1f2638] pb-1">
            <span>{weaponInfo.weaponClass}</span>
            {weaponInfo.rebuildBadge && (
              <span className="text-[9px] text-amber-300">{weaponInfo.rebuildBadge}</span>
            )}
          </div>
          <p className="text-[10px] text-slate-300 leading-relaxed font-sans">
            {weaponInfo.weaponClassTooltip}
          </p>
          {weaponInfo.rebuildTooltip && (
            <div className="pt-1 border-t border-[#1f2638] text-[9px] text-amber-300/90 leading-tight">
              <strong>Regla Especial:</strong> {weaponInfo.rebuildTooltip}
            </div>
          )}
          {notes && (
            <div className="pt-1 border-t border-[#1f2638] text-[9px] text-slate-400 italic">
              <strong>Notas:</strong> {notes}
            </div>
          )}
        </span>
        <span className="w-1.5 h-1.5 bg-[#0b0e17] border-r border-b border-cyan-500/70 rotate-45 -mt-1 ml-4" />
      </span>
    </span>
  );
};

const AmmoHoverTooltip: React.FC<{
  ammoIdOrName: string;
  /** El texto oficial no vale para la munición homebrew, aunque el nombre se parezca. */
  homebrew?: boolean;
  children: React.ReactNode;
  className?: string;
}> = ({ ammoIdOrName, homebrew = false, children, className = '' }) => {
  const ammoInfo = homebrew ? null : getAmmoTooltipInfo(ammoIdOrName);
  if (!ammoInfo) return <>{children}</>;

  return (
    <span className={`group/atip relative inline-flex items-center cursor-help ${className}`}>
      {children}
      <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/atip:flex flex-col items-center z-50 w-72 text-left">
        <span className="bg-[#0b0e17] text-[#e2e8f0] text-[10px] font-mono-code p-2.5 rounded-xs border border-amber-500/70 shadow-2xl space-y-1">
          <div className="flex items-center justify-between border-b border-[#252016] pb-1">
            <span className="font-tech text-xs font-bold text-amber-300 uppercase">
              {ammoInfo.name}
            </span>
            <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950/60 px-1 rounded border border-emerald-500/30">
              {ammoInfo.costEb} eb / {ammoInfo.perUnits}u
            </span>
          </div>
          <div className="text-[10px] text-cyan-300 font-bold">
            ⚡ {ammoInfo.combatEffect}
          </div>
          <p className="text-[10px] text-slate-300 leading-relaxed font-sans">
            {ammoInfo.ruleExplanation}
          </p>
          <div className="text-[9px] text-[#64748b] pt-0.5 border-t border-[#1f2638]">
            Fuente: {ammoInfo.source}
          </div>
        </span>
        <span className="w-1.5 h-1.5 bg-[#0b0e17] border-r border-b border-amber-500/70 rotate-45 -mt-1" />
      </span>
    </span>
  );
};

const CyberCategoryTooltip: React.FC<{
  category: string;
  children: React.ReactNode;
  className?: string;
}> = ({ category, children, className = '' }) => {
  const catInfo = getCyberwareCategoryTooltip(category);
  if (!catInfo) return <>{children}</>;

  return (
    <span className={`group/ctip relative inline-flex items-center cursor-help ${className}`}>
      {children}
      <span className="pointer-events-none absolute bottom-full left-0 mb-2 hidden group-hover/ctip:flex flex-col z-50 w-72 text-left">
        <span className="bg-[#0b0e17] text-[#e2e8f0] text-[10px] font-mono-code p-2.5 rounded-xs border border-purple-500/70 shadow-2xl space-y-1">
          <div className="flex items-center justify-between border-b border-[#231b30] pb-1">
            <span className="font-tech text-xs font-bold text-purple-300 uppercase">
              {catInfo.categoryName}
            </span>
            <span className="text-[9px] text-purple-400 font-bold bg-purple-950/60 px-1 rounded border border-purple-500/30">
              {catInfo.installationSite}
            </span>
          </div>
          <p className="text-[10px] text-slate-300 leading-relaxed font-sans">
            {catInfo.description}
          </p>
          <div className="text-[9px] text-amber-300 pt-0.5 border-t border-[#1f2638]">
            <strong>Requisito:</strong> {catInfo.baseRequirement}
          </div>
          <div className="text-[9px] text-cyan-300">
            <strong>Ranuras:</strong> {catInfo.slotsInfo}
          </div>
          <div className="text-[9px] text-rose-300">
            <strong>Pérdida HL:</strong> {catInfo.humanityLossRule}
          </div>
        </span>
        <span className="w-1.5 h-1.5 bg-[#0b0e17] border-r border-b border-purple-500/70 rotate-45 -mt-1 ml-4" />
      </span>
    </span>
  );
};

const CorgoRulesPanel = React.lazy(() => import('./CorgoRulesPanel')); // v5.54.0 (plan 37) [Claude Code · 2026-12-12]

// v5.8.0 (plan 23): `initialCategory` para abrirlo desde Street Lab en la categoría de donde viene. [Claude Code · 2026-10-30]
// v5.14.0 (plan 26): `initialSearch` para abrirlo desde un Night Market con el ítem ya buscado. [Claude Code · 2026-11-06]
export const CompendiumView: React.FC<{ initialCategory?: CompendiumCategory; initialSearch?: string }> = ({ initialCategory = 'all', initialSearch = '' }) => {
  const [compendiumMode, setCompendiumMode] = useState<'items' | 'systems'>('items'); // [Claude Code · 2026-11-06] v5.13.0: + vehículos; v5.26.0 [Claude Code · 2026-11-12]: + ACPA
  // v5.52.0 (plan 37): tienda homebrew aparte. Siempre abre en la oficial; la homebrew se descarga al tocarla. [Claude Code · 2026-12-12]
  const [homebrew, setHomebrew] = useState<Catalog | null>(null);
  const [rulesOpen, setRulesOpen] = useState(false); // v5.54.0
  const [homebrewState, setHomebrewState] = useState<'idle' | 'loading' | 'error'>('idle');
  // v5.55.0: las Iconics van en su propio apartado de la tienda homebrew. [Claude Code · 2026-12-12]
  const [iconics, setIconics] = useState<{ catalog: Catalog; on: boolean } | null>(null);
  const iconicsOn = !!homebrew && !!iconics?.on;
  const catalog = homebrew ? (iconics?.on ? iconics.catalog : homebrew) : OFFICIAL_CATALOG;
  const [isBookSummaryExpanded, setIsBookSummaryExpanded] = useState<boolean>(false);

  // Search & Filters for Items
  // v5.50.0 (plan 36): filtros del panel lateral. [Claude Code · 2026-12-11]
  const [savedFilter, setFilter] = useState<CatalogFilter>({ ...EMPTY_FILTER, category: initialCategory, query: initialSearch });
  const patchFilter = (patch: Partial<CatalogFilter>) => setFilter((f) => ({ ...f, ...patch }));
  const [filtersOpen, setFiltersOpen] = useState(false);
  const openShop = async (which: 'official' | 'homebrew') => {
    setCompendiumMode('items');
    if ((which === 'homebrew') === (homebrew !== null)) return;
    if (which === 'official') {
      setHomebrew(null);
    } else {
      setHomebrewState('loading');
      try {
        const { HOMEBREW_CATALOG, ICONICS_CATALOG } = await import('../../engine/homebrewCatalog');
        setHomebrew(HOMEBREW_CATALOG);
        setIconics({ catalog: ICONICS_CATALOG, on: false });
      } catch {
        setHomebrewState('error');
        return;
      }
    }
    setHomebrewState('idle');
    setFilter(EMPTY_FILTER);
    setExpandedItemId(null);
  };
  const showIconics = (on: boolean) => {
    setIconics((i) => (i ? { ...i, on } : i));
    // Se conserva lo que estabas buscando.
    setFilter((f) => ({ ...EMPTY_FILTER, query: f.query }));
    setExpandedItemId(null);
  };
  const [viewMode, setViewMode] = useState<ViewMode>('cards');
  const [expandedItemId, setExpandedItemId] = useState<string | null>(null);
  const [spendMoneyMode, setSpendMoneyMode] = useState<boolean>(true);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);

  // Sorting Controls
  const [sortBy, setSortBy] = useState<'name' | 'cost' | 'sourceBook' | 'category'>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Search & Filters for Systems
  const [systemSearchQuery, setSystemSearchQuery] = useState<string>('');
  const [systemSourceFilter, setSystemSourceFilter] = useState<string>('all');
  const [expandedSystemIds, setExpandedSystemIds] = useState<Record<string, boolean>>({ 'fbc-rules': true });

  const getActiveCharacter = useCharacterStore((state) => state.getActiveCharacter);
  const equipWeaponFromCatalog = useCharacterStore((state) => state.equipWeaponFromCatalog);
  const equipArmorFromCatalog = useCharacterStore((state) => state.equipArmorFromCatalog);
  const toggleCyberwareInstall = useCharacterStore((state) => state.toggleCyberwareInstall);
  const installCyberwareAdvanced = useCharacterStore((state) => state.installCyberwareAdvanced);
  const addEurodollarTransaction = useCharacterStore((state) => state.addEurodollarTransaction);
  const purchaseOrAcquireItem = useCharacterStore((state) => state.purchaseOrAcquireItem);

  const activeChar = getActiveCharacter();

  const showFeedback = (id: string, message: string, isError = false) => {
    setFeedback({ id, message, isError });
    setTimeout(() => {
      setFeedback((prev) => (prev?.id === id ? null : prev));
    }, 2200);
  };

  const toggleExpand = (id: string) => {
    setExpandedItemId((prev) => (prev === id ? null : id));
  };

  const toggleSystemExpand = (id: string) => {
    setExpandedSystemIds((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleAcquire = (
    itemId: string,
    itemName: string,
    cost: number,
    mode: 'buy' | 'loot',
    callback: () => void
  ): boolean => {
    const currentEb = activeChar.eurodollars ?? 0;
    // v5.49.3: no cobrar un implante que no se puede instalar (tope de BODY, Core p.114). [Claude Code · 2026-12-11]
    if (itemId.startsWith('c77-cw-') || coreData.cyberware.some((c) => c.id === itemId)) {
      const check = canInstallAnother(activeChar.installedCyberwareIds, itemId, activeChar.stats);
      if (!check.ok) {
        showFeedback(itemId, check.reason ?? 'No se puede instalar', true);
        return false;
      }
    }
    if (mode === 'buy' && cost > 0) {
      if (currentEb < cost) {
        showFeedback(itemId, `Fondos insuficientes: tienes ${currentEb} €$, necesitas ${cost} €$`, true);
        return false;
      }
      addEurodollarTransaction(`Compra: ${itemName}`, -cost);
    }
    callback();
    showFeedback(
      itemId,
      mode === 'buy' && cost > 0
        ? `¡${itemName} adquirido (-${cost} €$)! Saldo: ${currentEb - cost} €$`
        : `¡${itemName} obtenido (Loot / 0 €$)!`
    );
    return true;
  };

  // v5.49.3 (plan 36): programas, munición, accesorios, drogas y equipo van al inventario.
  // Antes se cobraban y no llegaban a la ficha. [Claude Code · 2026-12-11]
  const acquireStock = (item: any, category: CompendiumCategory, mode: 'buy' | 'loot') => {
    if (category === 'all') return;
    const res = purchaseOrAcquireItem({ item, category, spendMoney: mode === 'buy' });
    const units = category === 'ammunition' ? ammoUnitsPerPurchase(item) : 1;
    showFeedback(item.id, res.success ? `${units > 1 ? `x${units} ` : ''}${res.message} Está en tu Inventario.` : res.message, !res.success);
  };

  const getVisualTypeForWeapon = (w: any): 'pistol' | 'rifle' | 'smg' | 'shotgun' | 'melee' | 'heavy' => {
    if (w.type === 'Melee') return 'melee';
    if (w.homebrew) {
      const c = String(w.weaponClass ?? '');
      return /SMG/.test(c) ? 'smg' : /Pistol/.test(c) ? 'pistol' : /Shotgun/.test(c) ? 'shotgun' : /Launcher/.test(c) ? 'heavy' : 'rifle';
    }
    if (w.skill === 'Handgun') {
      return w.id.includes('smg') ? 'smg' : 'pistol';
    }
    if (w.skill === 'Heavy Weapons') return 'heavy';
    if (w.skill === 'Shoulder Arms') {
      return (w.id.includes('shotgun') || w.ammoType?.toLowerCase().includes('slug')) ? 'shotgun' : 'rifle';
    }
    return 'rifle';
  };

  const parseItemCost = (cost: any): number => {
    if (typeof cost === 'number') return cost;
    if (!cost) return 0;
    const num = parseFloat(String(cost).replace(/[^\d.]/g, ''));
    return isNaN(num) ? 0 : num;
  };

  const getItemCategoryName = (item: any, defaultCat: string): string => {
    if (item.type) return String(item.type);
    if (item.category) return String(item.category);
    if (item.class) return String(item.class);
    return defaultCat;
  };

  const sortItems = useCallback(<T extends Record<string, any>>(items: T[], categoryName: string): T[] => {
    return [...items].sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'name') {
        const nameA = (a.name || '').toLowerCase();
        const nameB = (b.name || '').toLowerCase();
        comparison = nameA.localeCompare(nameB);
      } else if (sortBy === 'cost') {
        const costA = parseItemCost(a.cost);
        const costB = parseItemCost(b.cost);
        comparison = costA - costB;
      } else if (sortBy === 'sourceBook') {
        const srcA = (a.sourceBookTitle || '').toLowerCase();
        const srcB = (b.sourceBookTitle || '').toLowerCase();
        comparison = srcA.localeCompare(srcB);
      } else if (sortBy === 'category') {
        const catA = getItemCategoryName(a, categoryName).toLowerCase();
        const catB = getItemCategoryName(b, categoryName).toLowerCase();
        comparison = catA.localeCompare(catB);
      }
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [sortBy, sortDirection]);

  const handleHeaderSortClick = (field: 'name' | 'cost' | 'sourceBook' | 'category') => {
    if (sortBy === field) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDirection('asc');
    }
  };

  // "Lo que puedo pagar" sigue al saldo: después de una compra se vuelve a calcular.
  const balance = activeChar.eurodollars ?? 0;
  const filter = useMemo<CatalogFilter>(
    () => (savedFilter.budget === null ? savedFilter : { ...savedFilter, budget: balance }),
    [savedFilter, balance]
  );
  const results = useMemo(() => filterCatalog(filter, catalog), [filter, catalog]);
  const counts = useMemo(() => countCatalog(filter, catalog), [filter, catalog]);
  const sections = useMemo(
    () => catalogSections(results, filter.category, CATEGORY_LABELS, (items, category) => sortItems(items, CATEGORY_LABELS[category]), catalog),
    [results, filter.category, sortItems, catalog]
  );
  const activeFilters = (filter.category !== 'all' ? 1 : 0) + (filter.group ? 1 : 0) + filter.pdfs.length + filter.tiers.length +
    (filter.era !== 'all' ? 1 : 0) + (filter.budget !== null ? 1 : 0) + (filter.query ? 1 : 0);

  // En "Todo", cada tipo muestra una fila de muestra y un botón para verlo entero: 815 tarjetas juntas tardan en abrir.
  const shownItems = (s: CatalogSection) => (filter.category === 'all' && results.length > 120 ? s.items.slice(0, PREVIEW_ITEMS) : s.items);
  const sectionTitle = (s: CatalogSection) => (
    <h3 className="text-xs font-bold text-[#38bdf8] font-mono-code flex items-center gap-1.5 uppercase tracking-wider">
      {CATEGORY_ICONS[s.category]} {s.label}{s.role ? <span className="text-[#f1f5f9]"> · {s.role}</span> : null} ({s.items.length})
    </h3>
  );
  const seeAll = (s: CatalogSection) =>
    s.items.length > shownItems(s).length && (
      <button
        type="button"
        onClick={() => patchFilter({ category: s.category, group: null })}
        className="min-h-[40px] px-3 rounded-xs border border-[#38bdf8]/60 text-[#38bdf8] hover:bg-[#38bdf8]/20 text-xs font-bold cursor-pointer"
      >
        Ver los {s.items.length} de {s.label}
      </button>
    );

  // Filter for Expansion Rule Systems
  const filteredRuleSystems = useMemo(() => {
    const q = systemSearchQuery.toLowerCase().trim();
    return EXPANSION_RULE_SYSTEMS.filter((sys) => {
      if (systemSourceFilter !== 'all' && sys.sourceBook !== systemSourceFilter) {
        return false;
      }
      if (!q) return true;
      return (
        sys.title.toLowerCase().includes(q) ||
        sys.subtitle.toLowerCase().includes(q) ||
        sys.introDescription.toLowerCase().includes(q) ||
        sys.categoryBadge.toLowerCase().includes(q) ||
        sys.howItWorksSteps.some((s) => s.toLowerCase().includes(q)) ||
        sys.keyBenefits.some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [systemSearchQuery, systemSourceFilter]);

  // La sinopsis aparece con un solo PDF elegido, si su libro tiene una.
  const activeBookMeta = useMemo(() => {
    const bookId = filter.pdfs.length === 1 ? PDF_SYNOPSIS[filter.pdfs[0]] : undefined;
    return bookId ? SOURCEBOOKS_CATALOG.find((b) => b.id === bookId) : undefined;
  }, [filter.pdfs]);

  /* Helper to render rich mechanical details */
  const renderItemDetails = (item: any, category: CompendiumCategory) => (
    <div className="space-y-2">
      {item.homebrew && (
        <p className="text-[11px] text-violet-300">
          Homebrew de Corgopolis, no oficial. Los efectos especiales se aplican a mano en la mesa.
        </p>
      )}
      {item.homebrew && <HomebrewPicture id={item.id} name={item.name} />}
      {item.priceNote && <p className="text-[11px] text-[#f59e0b]">{item.priceNote}</p>}
      {renderTypeDetails(item, category)}
    </div>
  );

  const renderTypeDetails = (item: any, category: CompendiumCategory) => {
    if (category === 'weapons') {
      const isMelee = item.type === 'Melee' || !item.standardMag;
      const profile = getWeaponRangeProfile(item);
      const autofireRules = getAutofireRulesSummary(item as WeaponItem);
      const weaponInfo = getWeaponClassAndRebuildInfo(item);

      // Sweet spots
      let minDv: number | null = null;
      if (profile?.dvs) {
        let currentMin = 999;
        for (const val of Object.values(profile.dvs)) {
          if (val !== null && val < currentMin) currentMin = val;
        }
        if (currentMin !== 999) minDv = currentMin;
      }

      let minAutofireDv: number | null = null;
      if (profile?.autofireDvs) {
        let currentMin = 999;
        for (const val of Object.values(profile.autofireDvs)) {
          if (val !== null && val < currentMin) currentMin = val;
        }
        if (currentMin !== 999) minAutofireDv = currentMin;
      }

      const equippedCount = activeChar.equippedWeapons.filter((w) => w.id === item.id).length;
      const isEquipped = equippedCount > 0;

      return (
        <div className="space-y-2.5 font-mono-code text-xs">
          {/* Clasificación de Subtipo & Rebuild 2077 */}
          <div className="flex items-center gap-2 flex-wrap bg-[#0e111a] p-2 rounded-xs border border-[#1e2538]">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Clasificación:</span>
            <WeaponClassTooltip weaponInfo={weaponInfo} notes={item.notes}>
              <span className="text-[9px] font-mono-code px-1.5 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/40 font-bold hover:border-cyan-400">
                {weaponInfo.weaponClass}
              </span>
            </WeaponClassTooltip>
            {weaponInfo.rebuildBadge && (
              <WeaponClassTooltip weaponInfo={weaponInfo} notes={item.notes}>
                <span className="text-[9px] font-mono-code px-1.5 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-500/40 font-bold hover:border-amber-400">
                  {weaponInfo.rebuildBadge}
                </span>
              </WeaponClassTooltip>
            )}
            <span className="text-[10px] text-slate-400">
              Skill: <strong className="text-white">{weaponInfo.skillDisplayName}</strong>
            </span>
          </div>

          {/* Explicación de Regla de Subtipo / Rebuild */}
          <div className="text-[10px] text-slate-300 bg-[#0a0d14] p-2 rounded-xs border border-[#1a2133] leading-relaxed">
            <p>{weaponInfo.weaponClassTooltip}</p>
            {weaponInfo.rebuildTooltip && (
              <p className="mt-1 pt-1 border-t border-[#1a2133] text-amber-300/90">
                <strong>Regla Especial 2077:</strong> {weaponInfo.rebuildTooltip}
              </p>
            )}
          </div>

          {/* Notes / Description */}
          {item.notes && (
            <p className="text-[#cbd5e1] text-[11px] leading-relaxed bg-[#0b0e17] p-2 rounded-xs border border-[#1e2337]">
              {item.notes}
            </p>
          )}

          {/* Compatibilidad de Munición Táctica (solo a distancia) */}
          {!isMelee && (
            <div className="bg-[#0b0e17] border border-[#262c3e] rounded-xs p-2 space-y-1.5">
              <span className="font-bold text-[#f59e0b] text-[10px] uppercase block">
                ⚡ Compatibilidad de Munición Táctica:
              </span>
              <div className="flex items-center gap-1 flex-wrap">
                {QUICK_AMMO_TYPES.map((ammo) => (
                  <AmmoHoverTooltip key={ammo} ammoIdOrName={ammo}>
                    <span className="text-[8.5px] font-mono-code px-1.5 py-0.5 rounded bg-[#131622] text-amber-300/90 border border-[#262d40] hover:border-amber-500/60 cursor-help">
                      {ammo}
                    </span>
                  </AmmoHoverTooltip>
                ))}
              </div>
            </div>
          )}

          {/* MELEE MECHANICS */}
          {isMelee ? (
            <div className="bg-[#f43f5e]/10 border border-[#f43f5e]/30 rounded-xs p-2 text-[10px] space-y-1">
              <div className="font-bold text-[#f43f5e] flex items-center gap-1.5">
                <span>⚔️ REGLA CANÓNICA: ATAQUE CUERPO A CUERPO (MELEE)</span>
              </div>
              <p className="text-[#cbd5e1] leading-relaxed">
                Los ataques con armas cuerpo a cuerpo <strong>ignoran el 50% del SP (blindaje)</strong> del defensor (redondeado hacia arriba). No sufren penalizaciones ni tiradas de alcance (rango melé 0-2 metros).
              </p>
              <div className="flex flex-wrap gap-2 text-[9px] text-[#94a3b8] pt-0.5">
                <span>Habilidad: <strong className="text-[#f1f5f9]">{item.skill}</strong></span>
                <span>•</span>
                <span>Manos: <strong className="text-[#f1f5f9]">{item.hands}H</strong></span>
                <span>•</span>
                <span>Ocultable: <strong className="text-[#f1f5f9]">{item.concealable ? 'Sí' : 'No'}</strong></span>
              </div>
            </div>
          ) : (
            <>
              {/* RANGED DV TABLE */}
              {profile && (
                <div className="bg-[#0b0e17] border border-[#262c3e] rounded-xs p-2 space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[#38bdf8] flex items-center gap-1">
                      <Crosshair className="w-3 h-3" /> TABLA DE ALCANCE Y DIFICULTADES (DV)
                    </span>
                    <span className="text-[9px] text-[#f59e0b] font-bold">
                      ★ = Sweet Spot (Distancia Óptima)
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-center text-[10px] border-collapse">
                      <thead>
                        <tr className="text-[#64748b] border-b border-[#1e2337]">
                          <th className="py-1 px-1.5 text-left text-[9px] text-[#94a3b8]">Modo</th>
                          {RANGE_BRACKETS.map((b) => (
                            <th key={b.range} className="py-1 px-1 text-[9px] whitespace-nowrap">{b.range}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-[#1e2337]/60 text-[#cbd5e1]">
                          <td className="py-1 px-1.5 text-left font-bold text-[#94a3b8] text-[9px]">Tiro Único</td>
                          {RANGE_BRACKETS.map((b) => {
                            const dv = profile.dvs[b.range] ?? null;
                            const isSweet = dv !== null && dv === minDv;
                            return (
                              <td 
                                key={b.range} 
                                className={`py-1 px-1 ${
                                  isSweet 
                                    ? 'bg-[#38bdf8]/20 text-[#38bdf8] font-bold border border-[#38bdf8]/40 rounded-xs' 
                                    : dv !== null ? 'text-[#cbd5e1]' : 'text-[#475569]'
                                }`}
                              >
                                {dv !== null ? (isSweet ? `${dv} ★` : dv) : '—'}
                              </td>
                            );
                          })}
                        </tr>
                        {profile.autofireDvs && (
                          <tr className="text-[#f59e0b]">
                            <td className="py-1 px-1.5 text-left font-bold text-[#f59e0b] text-[9px]">Autofire</td>
                            {RANGE_BRACKETS.map((b) => {
                              const dv = profile.autofireDvs?.[b.range] ?? null;
                              const isSweet = dv !== null && dv === minAutofireDv;
                              return (
                                <td 
                                  key={b.range} 
                                  className={`py-1 px-1 ${
                                    isSweet 
                                      ? 'bg-[#f59e0b]/25 text-[#f59e0b] font-bold border border-[#f59e0b]/50 rounded-xs' 
                                      : dv !== null ? 'text-[#f59e0b]' : 'text-[#475569]'
                                  }`}
                                >
                                  {dv !== null ? (isSweet ? `${dv} ★` : dv) : '—'}
                                </td>
                              );
                            })}
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* AUTOFIRE SUMMARY */}
              {autofireRules.supportsAutofire && (
                <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-xs p-2 text-[10px] space-y-1">
                  <div className="flex items-center justify-between font-bold text-[#f59e0b]">
                    <span>🔥 REGLAS DE FUEGO AUTOMÁTICO</span>
                    <span className="bg-[#f59e0b]/20 px-1.5 py-0.2 rounded-xs border border-[#f59e0b]/40">
                      Máx Mult: x{autofireRules.maxMultiplier}
                    </span>
                  </div>
                  <p className="text-[#cbd5e1] leading-relaxed">
                    {autofireRules.damageRule}
                  </p>
                  <div className="flex flex-wrap gap-2 text-[9px] text-[#94a3b8] pt-0.5">
                    <span>Consumo: <strong className="text-[#f1f5f9]">10 balas</strong></span>
                    <span>•</span>
                    <span>Tirada: <strong className="text-[#f1f5f9]">REF + Autofire (x2) + 1d10</strong></span>
                  </div>
                </div>
              )}
            </>
          )}

          {/* DUAL ACQUISITION BUTTONS */}
          <div className="pt-2 border-t border-[#1e2337] flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] text-[#64748b]">
              Estado: <strong className={isEquipped ? 'text-[#10b981]' : 'text-[#94a3b8]'}>{isEquipped ? `Equipada (${equippedCount})` : 'No equipada'}</strong>
            </span>
            <div className="flex items-center gap-1.5">
              <AcquireButton blocked={!canBuyItem(item)}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAcquire(item.id, item.name, item.cost, 'buy', () => equipWeaponFromCatalog(item as WeaponItem));
                }}
                className="px-2.5 py-1 bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                title={`Comprar por ${item.cost} €$ y equipar`}
              >
                💳 COMPRAR (-{item.cost} €$)
              </AcquireButton>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleAcquire(item.id, item.name, item.cost, 'loot', () => equipWeaponFromCatalog(item as WeaponItem));
                }}
                className="px-2.5 py-1 bg-[#38bdf8]/20 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                title="Obtener gratis como botín / loot"
              >
                🎁 GRATIS / LOOT (0 €$)
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (category === 'armor') {
      const isHeadEquipped = isWorn(activeChar.headArmor.name, item.name);
      const isBodyEquipped = isWorn(activeChar.bodyArmor.name, item.name);

      return (
        <div className="space-y-2.5 font-mono-code text-xs">
          <p className="text-[#cbd5e1] text-[11px] leading-relaxed bg-[#0b0e17] p-2 rounded-xs border border-[#1e2337]">
            {item.description}
          </p>
          <div className="bg-[#38bdf8]/10 border border-[#38bdf8]/30 rounded-xs p-2 text-[10px] space-y-1">
            <div className="flex items-center justify-between text-[#38bdf8] font-bold">
              <span>🛡️ ESPECIFICACIONES DE BLINDAJE</span>
              <span>SP {item.sp}</span>
            </div>
            <div className="flex flex-wrap gap-2 text-[9px] text-[#94a3b8]">
              <span>Penalización: <strong className={item.penalty < 0 ? 'text-[#f43f5e]' : 'text-[#10b981]'}>{armorPenaltyLabel(item as ArmorItem).replace(/^(-?\d+)$/, '$1 a REF/DEX/MOVE')}</strong></span>
              <span>•</span>
              <span>Nivel de costo: <strong className="text-[#f1f5f9]">{item.costTier}</strong></span>
              <span>•</span>
              <span>Equipado en: <strong className="text-[#38bdf8]">{isHeadEquipped && isBodyEquipped ? 'Cabeza y Cuerpo' : isHeadEquipped ? 'Cabeza' : isBodyEquipped ? 'Cuerpo' : 'Ninguno'}</strong></span>
            </div>
          </div>

          <div className="pt-2 border-t border-[#1e2337] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-[#10b981] font-bold text-[10px]">💳 COMPRAR (-{item.cost} €$):</span>
              <div className="flex gap-1">
                {wearsOn(item, 'head') && <AcquireButton blocked={!canBuyItem(item)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(item.id, `${item.name} (Cabeza)`, item.cost, 'buy', () => equipArmorFromCatalog(item as ArmorItem, 'head'));
                  }}
                  className="px-2 py-0.5 bg-[#10b981]/15 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] rounded-xs text-[9px] font-bold transition-all cursor-pointer"
                >
                  Cabeza
                </AcquireButton>}
                {wearsOn(item, 'body') && <AcquireButton blocked={!canBuyItem(item)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(item.id, `${item.name} (Cuerpo)`, item.cost, 'buy', () => equipArmorFromCatalog(item as ArmorItem, 'body'));
                  }}
                  className="px-2 py-0.5 bg-[#10b981]/15 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] rounded-xs text-[9px] font-bold transition-all cursor-pointer"
                >
                  Cuerpo
                </AcquireButton>}
                {wearsOn(item, 'both') && <AcquireButton blocked={!canBuyItem(item)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(item.id, `${item.name} (Ambos)`, item.cost, 'buy', () => equipArmorFromCatalog(item as ArmorItem, 'both'));
                  }}
                  className="px-2 py-0.5 bg-[#10b981]/25 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] rounded-xs text-[9px] font-bold transition-all cursor-pointer"
                >
                  Ambos
                </AcquireButton>}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-[#38bdf8] font-bold text-[10px]">🎁 GRATIS / LOOT (0 €$):</span>
              <div className="flex gap-1">
                {wearsOn(item, 'head') && <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(item.id, `${item.name} (Cabeza)`, item.cost, 'loot', () => equipArmorFromCatalog(item as ArmorItem, 'head'));
                  }}
                  className="px-2 py-0.5 bg-[#38bdf8]/15 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[9px] font-bold transition-all cursor-pointer"
                >
                  Cabeza
                </button>}
                {wearsOn(item, 'body') && <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(item.id, `${item.name} (Cuerpo)`, item.cost, 'loot', () => equipArmorFromCatalog(item as ArmorItem, 'body'));
                  }}
                  className="px-2 py-0.5 bg-[#38bdf8]/15 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[9px] font-bold transition-all cursor-pointer"
                >
                  Cuerpo
                </button>}
                {wearsOn(item, 'both') && <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(item.id, `${item.name} (Ambos)`, item.cost, 'loot', () => equipArmorFromCatalog(item as ArmorItem, 'both'));
                  }}
                  className="px-2 py-0.5 bg-[#38bdf8]/25 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[9px] font-bold transition-all cursor-pointer"
                >
                  Ambos
                </button>}
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (category === 'cyberware') {
      const installCount = countInstalls(activeChar.installedCyberwareIds, item.id);
      const isInstalled = installCount > 0;
      const anotherCheck = canInstallAnother(activeChar.installedCyberwareIds, item.id, activeChar.stats);

      return (
        <div className="space-y-2.5 font-mono-code text-xs">
          <p className="text-[#cbd5e1] text-[11px] leading-relaxed bg-[#0b0e17] p-2 rounded-xs border border-[#1e2337]">
            {item.description}
          </p>
          <div className="bg-[#a855f7]/10 border border-[#a855f7]/30 rounded-xs p-2 text-[10px] space-y-1.5">
            <div className="flex items-center justify-between text-[#a855f7] font-bold">
              <span>🦾 INSTALACIÓN & HUMANIDAD</span>
              <span className="bg-[#a855f7]/20 px-1.5 py-0.2 rounded-xs border border-[#a855f7]/40">
                Pérdida HL: {item.humanityLoss}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 text-[9px] text-[#94a3b8] pt-0.5">
              <span>Tipo: <CyberCategoryTooltip category={item.type || 'Cyberware'}><strong className="text-[#a855f7] bg-purple-950/40 px-1 py-0.5 rounded border border-purple-500/30 cursor-help hover:border-purple-400">{item.type || 'Cyberware'}</strong></CyberCategoryTooltip></span>
              <span>•</span>
              <span>
                Instalación requerida: <strong className="text-[#a855f7]">{item.install}</strong> (
                {item.install === 'N/A' ? 'no se instala en una clínica' :
                 item.install === 'Mall' ? 'Clínica ambulatoria de centro comercial' :
                 item.install === 'Clinic' ? 'Clínica médica especializada' :
                 'Hospital quirúrgico mayor'}
                )
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-[#1e2337] flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] text-[#64748b]">
              Estado: <strong className={isInstalled ? 'text-[#10b981]' : 'text-[#94a3b8]'}>{isInstalled ? (installCount > 1 ? `Instalado ×${installCount}` : 'Instalado') : 'No instalado'}</strong>
            </span>
            <div className="flex items-center gap-1.5">
              {isInstalled ? (
                <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCyberwareInstall(item.id, item.humanityLoss ? parseHumanityLossAverage(String(item.humanityLoss)) : undefined);
                    showFeedback(item.id, 'Ciberware desinstalado');
                  }}
                  className="px-2.5 py-1 bg-[#f43f5e]/20 hover:bg-[#f43f5e] border border-[#f43f5e] text-[#f43f5e] hover:text-white rounded-xs text-[10px] font-bold transition-all cursor-pointer active:scale-95"
                >
                  Desinstalar Ciberware
                </button>
                <AcquireButton blocked={spendMoneyMode && !canBuyItem(item)}
                  disabled={!anotherCheck.ok}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(item.id, item.name, item.cost, spendMoneyMode ? 'buy' : 'loot', () => {
                      installCyberwareAdvanced({
                        cyberwareId: item.id,
                        cyberwareName: item.name,
                        humanityLossAmount: item.humanityLoss ? parseHumanityLossAverage(String(item.humanityLoss)) : 7,
                        cost: 0,
                        spendMoney: false
                      });
                    });
                  }}
                  className="px-2.5 py-1 bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                  title={anotherCheck.ok ? 'Instalar otra copia' : anotherCheck.reason}
                >
                  Instalar otro
                </AcquireButton>
                </>
              ) : (
                <>
                  <AcquireButton blocked={!canBuyItem(item)}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAcquire(item.id, item.name, item.cost, 'buy', () => toggleCyberwareInstall(item.id, item.humanityLoss ? parseHumanityLossAverage(String(item.humanityLoss)) : undefined));
                    }}
                    className="px-2.5 py-1 bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                    title={`Comprar por ${item.cost} €$ e instalar`}
                  >
                    💳 COMPRAR (-{item.cost} €$)
                  </AcquireButton>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAcquire(item.id, item.name, item.cost, 'loot', () => toggleCyberwareInstall(item.id, item.humanityLoss ? parseHumanityLossAverage(String(item.humanityLoss)) : undefined));
                    }}
                    className="px-2.5 py-1 bg-[#38bdf8]/20 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
                    title="Instalar gratis (Loot / 0 €$)"
                  >
                    🎁 GRATIS / LOOT (0 €$)
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (category === 'drugs') {
      return (
        <div className="space-y-2.5 font-mono-code text-xs">
          <div className="bg-[#ec4899]/10 border border-[#ec4899]/30 rounded-xs p-2 text-[10px] space-y-1.5">
            <div className="flex items-center justify-between text-[#ec4899] font-bold">
              <span>{item.homebrew ? '💊 EFECTOS Y ADICCIÓN' : '💊 EFECTOS CANÓNICOS & ADICCIÓN'}</span>
              <span className="bg-[#ec4899]/20 px-1.5 py-0.2 rounded-xs border border-[#ec4899]/40">
                Duración: {item.duration}
              </span>
            </div>
            <div className="space-y-1 text-[#cbd5e1]">
              <p>
                <strong className="text-[#10b981]">Efecto Primario:</strong> {item.primaryEffect}
              </p>
              {item.secondaryEffect && (
                <p>
                  <strong className="text-[#f43f5e]">Efecto Secundario / Resaca:</strong> {item.secondaryEffect}
                </p>
              )}
            </div>
            {item.addictionDv > 0 && (
              <div className="bg-[#0b0e17] border border-[#ec4899]/30 p-1.5 rounded-xs text-[9px] text-[#ec4899]">
                ⚠️ <strong>Prueba de Adicción:</strong> Tirar <code>WILL + Resist Torture/Drugs + 1d10</code> contra <strong>DV {item.addictionDv}</strong>. Si se falla, el personaje sufre dependencia secundaria.
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-[#1e2337] flex flex-wrap items-center justify-end gap-1.5">
            <AcquireButton blocked={!canBuyItem(item)}
              onClick={(e) => {
                e.stopPropagation();
                acquireStock(item, category, 'buy');
              }}
              className="px-2.5 py-1 bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
              title={`Comprar dosis por ${item.cost} €$`}
            >
              💳 COMPRAR (-{item.cost} €$)
            </AcquireButton>
            <button
              onClick={(e) => {
                e.stopPropagation();
                acquireStock(item, category, 'loot');
              }}
              className="px-2.5 py-1 bg-[#38bdf8]/20 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
              title="Obtener dosis gratis (Loot / 0 €$)"
            >
              🎁 GRATIS / LOOT (0 €$)
            </button>
          </div>
        </div>
      );
    }

    if (category === 'ammunition') {
      return (
        <div className="space-y-2.5 font-mono-code text-xs">
          <p className="text-[#cbd5e1] text-[11px] leading-relaxed bg-[#0b0e17] p-2 rounded-xs border border-[#1e2337]">
            {item.description}
          </p>

          {!item.homebrew && (
          <div className="bg-[#fbbf24]/10 border border-[#fbbf24]/30 rounded-xs p-2 text-[10px] space-y-1.5">
            <div className="flex items-center justify-between text-[#fbbf24] font-bold">
              <span>🎯 BALÍSTICA & COMPATIBILIDAD CANÓNICA</span>
              <span className="bg-[#fbbf24]/20 px-1.5 py-0.2 rounded-xs border border-[#fbbf24]/40">
                {item.costTier || 'Básico'}
              </span>
            </div>
            <div>
              <AmmoHoverTooltip ammoIdOrName={item.name}>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#fef08a] bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/40 cursor-help hover:border-amber-400">
                  <span>ℹ️ REGLAS COMPLETAS DE MUNICIÓN: {item.name}</span>
                </span>
              </AmmoHoverTooltip>
            </div>
            <p className="text-[9px] text-[#94a3b8] leading-tight">
              Pasa el cursor sobre la insignia superior para consultar las reglas completas de daño, efectos de estado, blindaje y armas compatibles.
            </p>
          </div>
          )}

          <div className="pt-2 border-t border-[#1e2337] flex flex-wrap items-center justify-end gap-1.5">
            <AcquireButton blocked={!canBuyItem(item)}
              onClick={(e) => {
                e.stopPropagation();
                acquireStock(item, category, 'buy');
              }}
              className="px-2.5 py-1 bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
              title={`Comprar por ${item.cost} €$`}
            >
              💳 COMPRAR (-{item.cost} €$)
            </AcquireButton>
            <button
              onClick={(e) => {
                e.stopPropagation();
                acquireStock(item, category, 'loot');
              }}
              className="px-2.5 py-1 bg-[#38bdf8]/20 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
              title="Obtener gratis (Loot / 0 €$)"
            >
              🎁 GRATIS / LOOT (0 €$)
            </button>
          </div>
        </div>
      );
    }

    // Default for programs, attachments, gear
    return (
      <div className="space-y-2.5 font-mono-code text-xs">
        <p className="text-[#cbd5e1] text-[11px] leading-relaxed bg-[#0b0e17] p-2 rounded-xs border border-[#1e2337]">
          {item.description}
        </p>

        {category === 'programs' && (
          <div className="flex flex-wrap gap-2 text-[10px] text-[#94a3b8] bg-[#10b981]/10 border border-[#10b981]/30 p-2 rounded-xs">
            <span>Clase: <strong className="text-[#10b981]">{item.class}</strong></span>
            {item.atk !== undefined && <span>• ATK: <strong className="text-[#f43f5e]">{item.atk}</strong></span>}
            {item.def !== undefined && <span>• DEF: <strong className="text-[#38bdf8]">{item.def}</strong></span>}
            {item.rez !== undefined && <span>• REZ: <strong className="text-[#10b981]">{item.rez}</strong></span>}
          </div>
        )}

        {category === 'attachments' && item.slots !== undefined && (
          <div className="text-[10px] text-[#94a3b8] bg-[#38bdf8]/10 border border-[#38bdf8]/30 p-2 rounded-xs">
            Ranuras requeridas: <strong className="text-[#38bdf8]">{item.slots}</strong>
          </div>
        )}

        <div className="pt-2 border-t border-[#1e2337] flex flex-wrap items-center justify-end gap-1.5">
          <AcquireButton blocked={!canBuyItem(item)}
            onClick={(e) => {
              e.stopPropagation();
              acquireStock(item, category, 'buy');
            }}
            className="px-2.5 py-1 bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
            title={`Comprar por ${item.cost} €$`}
          >
            💳 COMPRAR (-{item.cost} €$)
          </AcquireButton>
          <button
            onClick={(e) => {
              e.stopPropagation();
              acquireStock(item, category, 'loot');
            }}
            className="px-2.5 py-1 bg-[#38bdf8]/20 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[10px] font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95"
            title="Obtener gratis (Loot / 0 €$)"
          >
            🎁 GRATIS / LOOT (0 €$)
          </button>
        </div>
      </div>
    );
  };

  // v5.51.0 (plan 36): qué pieza base pide un ciberware y si el personaje la tiene. No bloquea la compra. [Claude Code · 2026-12-11]
  const needsCharacter = { installedCyberwareIds: activeChar.installedCyberwareIds, stats: activeChar.stats, isFbc: !!activeChar.fbcState };
  const renderNotices = (id: string) => {
    const notices = cyberwareNotices(id, needsCharacter);
    return notices.length > 0 && (
      <ul className="space-y-0.5 text-[11px]">
        {notices.map((n) => (
          <li key={n.text} className={n.ok ? 'text-[#94a3b8]' : 'text-[#f59e0b] font-bold'}>{n.ok ? '' : '⚠ '}{n.text}</li>
        ))}
      </ul>
    );
  };

  // Tarjeta y fila de cada tipo. Son las de siempre, separadas para poder agruparlas (v5.50.0).
  const cardOf: Record<CatalogCategory, (item: any) => React.ReactNode> = {
    weapons: (weapon) => {
      const equippedCount = activeChar.equippedWeapons.filter((w) => w.id === weapon.id).length;
      const isEquipped = equippedCount > 0;
      const isMelee = weapon.type === 'Melee' || !weapon.standardMag;
      const isExpanded = expandedItemId === weapon.id;
      const visualType = getVisualTypeForWeapon(weapon);

      return (
        <div
          key={weapon.id}
          onClick={() => toggleExpand(weapon.id)}
          className={`group bg-[#12141f] border rounded-xs chamfer-card space-y-2 cursor-pointer select-none p-3.5 transition-all hover:border-cyan-400/70 hover:bg-slate-900/95 ${
            isExpanded ? 'border-cyan-400/80 bg-slate-900/90 shadow-lg shadow-cyan-950/30' : 'border-[#262c3e]'
          }`}
        >
          {/* Header (~26px) */}
          <div className="flex items-center justify-between gap-1.5 min-h-[26px]">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <WeaponImage id={weapon.id} className={weapon.homebrew ? 'w-14 h-10' : 'w-12 h-9 sm:w-20 sm:h-12'} fallback={<ItemVisualPlaceholder type={visualType} size="sm" className="w-6 h-6 shrink-0" />} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h4 className="text-xs font-bold text-[#f1f5f9] truncate font-tech" title={weapon.name}>
                    {weapon.name}
                  </h4>
                  {renderPdfBadge(weapon.sourceBookTitle, weapon.sourcePage)}
                </div>
                <span className="text-[10px] text-[#f59e0b] font-mono-code">
                  {priceText(weapon)}
                </span>
              </div>
            </div>

            {/* Top-Right Quick Action Button */}
            <AcquireButton blocked={spendMoneyMode && !canBuyItem(weapon)}
              onClick={(e) => {
                e.stopPropagation();
                handleAcquire(
                  weapon.id,
                  weapon.name,
                  weapon.cost,
                  spendMoneyMode ? 'buy' : 'loot',
                  () => equipWeaponFromCatalog(weapon as WeaponItem)
                );
              }}
              className={`px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold transition-all cursor-pointer chamfer-btn flex items-center gap-1 shrink-0 active:scale-95 ${
                isEquipped
                  ? 'bg-[#10b981]/20 border border-[#10b981] text-[#10b981] hover:bg-[#10b981]/30'
                  : spendMoneyMode
                    ? 'bg-[#10b981]/15 hover:bg-[#10b981] border border-[#10b981]/60 text-[#10b981] hover:text-[#0b0e17]'
                    : 'bg-[#f43f5e]/20 hover:bg-[#f43f5e] border border-[#f43f5e] text-[#f43f5e] hover:text-white'
              }`}
              title={spendMoneyMode ? `Comprar y equipar (-${weapon.cost} €$)` : 'Equipar gratis (Loot)'}
            >
              {isEquipped ? (
                <>
                  <Check className="w-3 h-3" />
                  <span>{equippedCount > 1 ? `x${equippedCount}` : 'Equipada'}</span>
                  <span className="text-[9px] text-[#94a3b8] hover:text-white">+</span>
                </>
              ) : (
                <>
                  <Plus className="w-3 h-3" />
                  <span>{spendMoneyMode ? `💳 -${weapon.cost} eb` : '🎁 Equipar'}</span>
                </>
              )}
            </AcquireButton>
          </div>

          {/* Stat Pills in 1 Single Horizontal Strip with Tooltips */}
          <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono-code">
            <span className="px-1.5 py-0.2 bg-[#f43f5e]/15 text-[#f43f5e] rounded-xs font-bold border border-[#f43f5e]/30">
              {isMelee ? '⚔️' : '💥'} {weapon.damage}
            </span>
            <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#94a3b8] rounded-xs border border-[#262c3e]">
              <TacticalTooltip term="ROF">ROF {weapon.rof}</TacticalTooltip>
            </span>
            {!isMelee && (
              <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#38bdf8] rounded-xs border border-[#262c3e]">
                <TacticalTooltip term="MAG">MAG {weapon.standardMag}</TacticalTooltip>
              </span>
            )}
            <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#94a3b8] rounded-xs border border-[#262c3e]">
              <TacticalTooltip term="HANDS">{weapon.hands}H</TacticalTooltip>
            </span>
            {weapon.altFireModes?.includes('Autofire') && (
              <span className="px-1.5 py-0.2 bg-[#f59e0b]/15 text-[#f59e0b] rounded-xs border border-[#f59e0b]/30 font-bold">
                🔥 AUTO
              </span>
            )}
            <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#64748b] rounded-xs border border-[#262c3e]">
              {weapon.skill}
            </span>
          </div>

          {/* Wide Bottom Interactive Bar */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(weapon.id);
            }}
            className="w-full py-1.5 mt-2 bg-slate-900/80 border-t border-slate-800 group-hover:border-cyan-500/40 text-slate-400 group-hover:text-cyan-300 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors rounded-b-xs"
          >
            {isExpanded ? (
              <span>[ ▴ OCULTAR DETALLES ]</span>
            ) : (
              <span>[ ▾ VER DETALLES Y REGLAS DEL ÍTEM ]</span>
            )}
          </div>

          {/* Expanded Section */}
          {isExpanded && (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="pt-2.5 border-t border-[#262c3e] cursor-default select-text"
            >
              {renderItemDetails(weapon, 'weapons')}
            </div>
          )}
        </div>
      );
    },
    armor: (armor) => {
      const isHeadEquipped = isWorn(activeChar.headArmor.name, armor.name);
      const isBodyEquipped = isWorn(activeChar.bodyArmor.name, armor.name);
      const isExpanded = expandedItemId === armor.id;

      return (
        <div
          key={armor.id}
          onClick={() => toggleExpand(armor.id)}
          className={`group bg-[#12141f] border rounded-xs chamfer-card space-y-2 cursor-pointer select-none p-3.5 transition-all hover:border-cyan-400/70 hover:bg-slate-900/95 ${
            isExpanded ? 'border-cyan-400/80 bg-slate-900/90 shadow-lg shadow-cyan-950/30' : 'border-[#262c3e]'
          }`}
        >
          {/* Header */}
          <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 min-h-[26px]">
            <GearImage id={armor.id} className="w-12 h-12" />
            <div className="min-w-0 flex-1 basis-44 sm:basis-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h4 className="text-xs font-bold text-[#f1f5f9] truncate font-tech" title={armor.name}>
                  {armor.name}
                </h4>
                {renderPdfBadge(armor.sourceBookTitle, armor.sourcePage)}
              </div>
              <span className="text-[10px] text-[#f59e0b] font-mono-code">
                {priceText(armor)}
              </span>
            </div>

            {/* Quick Equip Buttons */}
            <div className="flex items-center gap-1 shrink-0 ml-auto">
              {wearsOn(armor, 'head') && <AcquireButton blocked={spendMoneyMode && !canBuyItem(armor)}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAcquire(armor.id, `${armor.name} (Cabeza)`, armor.cost, spendMoneyMode ? 'buy' : 'loot', () => equipArmorFromCatalog(armor as ArmorItem, 'head'));
                }}
                className={`px-1.5 py-0.5 rounded-xs text-[9px] font-mono-code font-bold transition-all cursor-pointer ${
                  isHeadEquipped
                    ? 'bg-[#10b981]/20 border border-[#10b981] text-[#10b981]'
                    : 'bg-[#181b2a] hover:bg-[#38bdf8]/20 border border-[#262c3e] hover:border-[#38bdf8] text-[#38bdf8]'
                }`}
                title="Equipar en Cabeza"
              >
                Cab
              </AcquireButton>}
              {wearsOn(armor, 'body') && <AcquireButton blocked={spendMoneyMode && !canBuyItem(armor)}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAcquire(armor.id, `${armor.name} (Cuerpo)`, armor.cost, spendMoneyMode ? 'buy' : 'loot', () => equipArmorFromCatalog(armor as ArmorItem, 'body'));
                }}
                className={`px-1.5 py-0.5 rounded-xs text-[9px] font-mono-code font-bold transition-all cursor-pointer ${
                  isBodyEquipped
                    ? 'bg-[#10b981]/20 border border-[#10b981] text-[#10b981]'
                    : 'bg-[#181b2a] hover:bg-[#38bdf8]/20 border border-[#262c3e] hover:border-[#38bdf8] text-[#38bdf8]'
                }`}
                title="Equipar en Cuerpo"
              >
                Cuer
              </AcquireButton>}
              {wearsOn(armor, 'both') && <AcquireButton blocked={spendMoneyMode && !canBuyItem(armor)}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAcquire(armor.id, `${armor.name} (Ambos)`, armor.cost, spendMoneyMode ? 'buy' : 'loot', () => equipArmorFromCatalog(armor as ArmorItem, 'both'));
                }}
                className="px-1.5 py-0.5 bg-[#38bdf8]/20 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[9px] font-mono-code font-bold transition-all cursor-pointer active:scale-95"
                title="Equipar en Cabeza y Cuerpo"
              >
                Ambos
              </AcquireButton>}
            </div>
          </div>

          {/* Stat Pills */}
          <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono-code">
            <span className="px-1.5 py-0.2 bg-[#38bdf8]/15 text-[#38bdf8] rounded-xs font-bold border border-[#38bdf8]/30">
              <TacticalTooltip term="SP">SP {armor.sp}</TacticalTooltip>
            </span>
            <span className={`px-1.5 py-0.2 rounded-xs border ${armor.penalty < 0 ? 'bg-[#f43f5e]/15 text-[#f43f5e] border-[#f43f5e]/30 font-bold' : 'bg-[#181b2a] text-[#10b981] border-[#262c3e]'}`}>
              Pen: {armorPenaltyLabel(armor)}
            </span>
            <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#64748b] rounded-xs border border-[#262c3e]">
              {armor.costTier}
            </span>
          </div>

          {/* Wide Bottom Interactive Bar */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(armor.id);
            }}
            className="w-full py-1.5 mt-2 bg-slate-900/80 border-t border-slate-800 group-hover:border-cyan-500/40 text-slate-400 group-hover:text-cyan-300 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors rounded-b-xs"
          >
            {isExpanded ? (
              <span>[ ▴ OCULTAR DETALLES ]</span>
            ) : (
              <span>[ ▾ VER DETALLES Y REGLAS DEL ÍTEM ]</span>
            )}
          </div>

          {/* Expanded Section */}
          {isExpanded && (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="pt-2.5 border-t border-[#262c3e] cursor-default select-text"
            >
              {renderItemDetails(armor, 'armor')}
            </div>
          )}
        </div>
      );
    },
    cyberware: (cyber) => {
      const installCount = countInstalls(activeChar.installedCyberwareIds, cyber.id);
      const isInstalled = installCount > 0;
      const anotherCheck = canInstallAnother(activeChar.installedCyberwareIds, cyber.id, activeChar.stats);
      const isExpanded = expandedItemId === cyber.id;

      return (
        <div
          key={cyber.id}
          onClick={() => toggleExpand(cyber.id)}
          className={`group bg-[#12141f] border rounded-xs chamfer-card space-y-2 cursor-pointer select-none p-3.5 transition-all hover:border-cyan-400/70 hover:bg-slate-900/95 ${
            isExpanded ? 'border-cyan-400/80 bg-slate-900/90 shadow-lg shadow-cyan-950/30' : 'border-[#262c3e]'
          }`}
        >
          {/* Header */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 min-h-[26px]">
            <CyberwareIcon item={cyber} className="w-12 h-12" />
            <div className="min-w-[140px] flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h4 className="text-xs font-bold text-[#f1f5f9] truncate font-tech" title={cyber.name}>
                  {cyber.name}
                </h4>
                {renderPdfBadge(cyber.sourceBookTitle, cyber.sourcePage)}
              </div>
              <span className="text-[10px] text-[#f59e0b] font-mono-code">
                {priceText(cyber)}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0 ml-auto">
            <AcquireButton blocked={spendMoneyMode && !canBuyItem(cyber) && !isInstalled}
              onClick={(e) => {
                e.stopPropagation();
                if (isInstalled) {
                  toggleCyberwareInstall(cyber.id, cyber.humanityLoss ? parseHumanityLossAverage(String(cyber.humanityLoss)) : undefined);
                  showFeedback(cyber.id, 'Ciberware desinstalado');
                } else {
                  handleAcquire(cyber.id, cyber.name, cyber.cost, spendMoneyMode ? 'buy' : 'loot', () => toggleCyberwareInstall(cyber.id, cyber.humanityLoss ? parseHumanityLossAverage(String(cyber.humanityLoss)) : undefined));
                }
              }}
              className={`px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold transition-all cursor-pointer chamfer-btn shrink-0 active:scale-95 ${
                isInstalled
                  ? 'bg-[#f43f5e]/20 hover:bg-[#f43f5e] border border-[#f43f5e] text-[#f43f5e] hover:text-white'
                  : spendMoneyMode
                    ? 'bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17]'
                    : 'bg-[#a855f7]/20 hover:bg-[#a855f7] border border-[#a855f7] text-[#a855f7] hover:text-white'
              }`}
            >
              {isInstalled ? (installCount > 1 ? `Desinstalar ×${installCount}` : 'Desinstalar') : spendMoneyMode ? `💳 -${cyber.cost} eb` : '🎁 + Instalar'}
            </AcquireButton>
            {isInstalled && (
              <AcquireButton blocked={spendMoneyMode && !canBuyItem(cyber)}
                disabled={!anotherCheck.ok}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAcquire(cyber.id, cyber.name, cyber.cost, spendMoneyMode ? 'buy' : 'loot', () => {
                    installCyberwareAdvanced({
                      cyberwareId: cyber.id,
                      cyberwareName: cyber.name,
                      humanityLossAmount: cyber.humanityLoss ? parseHumanityLossAverage(String(cyber.humanityLoss)) : 7,
                      cost: 0,
                      spendMoney: false
                    });
                  });
                }}
                className="px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold transition-all cursor-pointer chamfer-btn shrink-0 active:scale-95 bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] disabled:opacity-40 disabled:cursor-not-allowed"
                title={anotherCheck.ok ? 'Instalar otra copia' : anotherCheck.reason}
              >
                Instalar otro
              </AcquireButton>
            )}
            </div>
          </div>

          {/* Stat Pills */}
          <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono-code">
            <CyberCategoryTooltip category={cyber.type || 'Cyberware'}>
              <span className="px-1.5 py-0.2 bg-[#a855f7]/15 text-[#a855f7] rounded-xs font-bold border border-[#a855f7]/30 cursor-help hover:border-[#a855f7]">
                {cyber.type}
              </span>
            </CyberCategoryTooltip>
            <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#f43f5e] rounded-xs border border-[#262c3e]">
              <TacticalTooltip term="HL">HL: {cyber.humanityLoss}</TacticalTooltip>
            </span>
            <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#64748b] rounded-xs border border-[#262c3e]">
              {cyber.install}
            </span>
          </div>

          {renderNotices(cyber.id)}

          {/* Wide Bottom Interactive Bar */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(cyber.id);
            }}
            className="w-full py-1.5 mt-2 bg-slate-900/80 border-t border-slate-800 group-hover:border-cyan-500/40 text-slate-400 group-hover:text-cyan-300 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors rounded-b-xs"
          >
            {isExpanded ? (
              <span>[ ▴ OCULTAR DETALLES ]</span>
            ) : (
              <span>[ ▾ VER DETALLES Y REGLAS DEL ÍTEM ]</span>
            )}
          </div>

          {/* Expanded Section */}
          {isExpanded && (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="pt-2.5 border-t border-[#262c3e] cursor-default select-text"
            >
              {renderItemDetails(cyber, 'cyberware')}
            </div>
          )}
        </div>
      );
    },
    programs: (prog) => {
      const isExpanded = expandedItemId === prog.id;
      return (
        <div
          key={prog.id}
          onClick={() => toggleExpand(prog.id)}
          className={`group bg-[#12141f] border rounded-xs chamfer-card space-y-2 cursor-pointer select-none p-3.5 transition-all hover:border-cyan-400/70 hover:bg-slate-900/95 ${
            isExpanded ? 'border-cyan-400/80 bg-slate-900/90 shadow-lg shadow-cyan-950/30' : 'border-[#262c3e]'
          }`}
        >
          <div className="flex items-center justify-between gap-1.5 min-h-[26px]">
            <GearImage id={prog.id} className="w-12 h-12" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h4 className="text-xs font-bold text-[#f1f5f9] truncate font-tech" title={prog.name}>
                  {prog.name}
                </h4>
                {renderPdfBadge(prog.sourceBookTitle, prog.sourcePage)}
              </div>
            </div>
            <AcquireButton blocked={spendMoneyMode && !canBuyItem(prog)}
              onClick={(e) => {
                e.stopPropagation();
                acquireStock(prog, 'programs', spendMoneyMode ? 'buy' : 'loot');
              }}
              className="px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold transition-all cursor-pointer chamfer-btn shrink-0 active:scale-95 bg-[#181b2a] hover:bg-[#10b981]/20 border border-[#262c3e] hover:border-[#10b981] text-[#10b981]"
            >
              {spendMoneyMode ? `💳 -${prog.cost} eb` : '🎁 Obtener'}
            </AcquireButton>
          </div>

          <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono-code">
            <span className="px-1.5 py-0.2 bg-[#10b981]/15 text-[#10b981] rounded-xs font-bold border border-[#10b981]/30">
              {prog.class}
            </span>
            {prog.atk !== undefined && (
              <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#f43f5e] rounded-xs border border-[#262c3e]">
                ATK {prog.atk}
              </span>
            )}
            {prog.def !== undefined && (
              <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#38bdf8] rounded-xs border border-[#262c3e]">
                DEF {prog.def}
              </span>
            )}
            {prog.rez !== undefined && (
              <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#10b981] rounded-xs border border-[#262c3e]">
                REZ {prog.rez}
              </span>
            )}
          </div>

          {/* Wide Bottom Interactive Bar */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(prog.id);
            }}
            className="w-full py-1.5 mt-2 bg-slate-900/80 border-t border-slate-800 group-hover:border-cyan-500/40 text-slate-400 group-hover:text-cyan-300 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors rounded-b-xs"
          >
            {isExpanded ? (
              <span>[ ▴ OCULTAR DETALLES ]</span>
            ) : (
              <span>[ ▾ VER DETALLES Y REGLAS DEL ÍTEM ]</span>
            )}
          </div>

          {isExpanded && (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="pt-2.5 border-t border-[#262c3e] cursor-default select-text"
            >
              {renderItemDetails(prog, 'programs')}
            </div>
          )}
        </div>
      );
    },
    ammunition: (ammo) => {
      const isExpanded = expandedItemId === ammo.id;
      return (
        <div
          key={ammo.id}
          onClick={() => toggleExpand(ammo.id)}
          className={`group bg-[#12141f] border rounded-xs chamfer-card space-y-2 cursor-pointer select-none p-3.5 transition-all hover:border-cyan-400/70 hover:bg-slate-900/95 ${
            isExpanded ? 'border-cyan-400/80 bg-slate-900/90 shadow-lg shadow-cyan-950/30' : 'border-[#262c3e]'
          }`}
        >
          <div className="flex items-center justify-between gap-1.5 min-h-[26px]">
            <GearImage id={ammo.id} className="w-12 h-12" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <AmmoHoverTooltip ammoIdOrName={ammo.name} homebrew={isHomebrewId(ammo.id)}>
                  <h4 className="text-xs font-bold text-[#f1f5f9] truncate font-tech cursor-help hover:text-amber-300" title={ammo.name}>
                    {ammo.name}
                  </h4>
                </AmmoHoverTooltip>
                {renderPdfBadge(ammo.sourceBookTitle, ammo.sourcePage)}
              </div>
            </div>
            <AcquireButton blocked={spendMoneyMode && !canBuyItem(ammo)}
              onClick={(e) => {
                e.stopPropagation();
                acquireStock(ammo, 'ammunition', spendMoneyMode ? 'buy' : 'loot');
              }}
              className="px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold transition-all cursor-pointer chamfer-btn shrink-0 active:scale-95 bg-[#181b2a] hover:bg-[#f59e0b]/20 border border-[#262c3e] hover:border-[#f59e0b] text-[#f59e0b]"
            >
              {spendMoneyMode ? `💳 -${ammo.cost} eb` : '🎁 Obtener'}
            </AcquireButton>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-mono-code">
            <span className="px-1.5 py-0.2 bg-[#f59e0b]/15 text-[#f59e0b] rounded-xs border border-[#f59e0b]/30">
              {ammo.costTier}
            </span>
            <span className="text-[#64748b] text-[10px]">{priceText(ammo)}</span>
          </div>

          {/* Wide Bottom Interactive Bar */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(ammo.id);
            }}
            className="w-full py-1.5 mt-2 bg-slate-900/80 border-t border-slate-800 group-hover:border-cyan-500/40 text-slate-400 group-hover:text-cyan-300 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors rounded-b-xs"
          >
            {isExpanded ? (
              <span>[ ▴ OCULTAR DETALLES ]</span>
            ) : (
              <span>[ ▾ VER DETALLES Y REGLAS DEL ÍTEM ]</span>
            )}
          </div>

          {isExpanded && (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="pt-2.5 border-t border-[#262c3e] cursor-default select-text"
            >
              {renderItemDetails(ammo, 'ammunition')}
            </div>
          )}
        </div>
      );
    },
    attachments: (att) => {
      const isExpanded = expandedItemId === att.id;
      return (
        <div
          key={att.id}
          onClick={() => toggleExpand(att.id)}
          className={`group bg-[#12141f] border rounded-xs chamfer-card space-y-2 cursor-pointer select-none p-3.5 transition-all hover:border-cyan-400/70 hover:bg-slate-900/95 ${
            isExpanded ? 'border-cyan-400/80 bg-slate-900/90 shadow-lg shadow-cyan-950/30' : 'border-[#262c3e]'
          }`}
        >
          <div className="flex items-center justify-between gap-1.5 min-h-[26px]">
            <GearImage id={att.id} className="w-12 h-12" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h4 className="text-xs font-bold text-[#f1f5f9] truncate font-tech" title={att.name}>
                  {att.name}
                </h4>
                {renderPdfBadge(att.sourceBookTitle, att.sourcePage)}
              </div>
            </div>
            <AcquireButton blocked={spendMoneyMode && !canBuyItem(att)}
              onClick={(e) => {
                e.stopPropagation();
                acquireStock(att, 'attachments', spendMoneyMode ? 'buy' : 'loot');
              }}
              className="px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold transition-all cursor-pointer chamfer-btn shrink-0 active:scale-95 bg-[#181b2a] hover:bg-[#38bdf8]/20 border border-[#262c3e] hover:border-[#38bdf8] text-[#38bdf8]"
            >
              {spendMoneyMode ? `💳 -${att.cost} eb` : '🎁 Obtener'}
            </AcquireButton>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-mono-code">
            {att.slots !== undefined && (
              <span className="px-1.5 py-0.2 bg-[#38bdf8]/15 text-[#38bdf8] rounded-xs border border-[#38bdf8]/30">
                {att.slots} ranuras
              </span>
            )}
            <span className="text-[#64748b] text-[10px]">{priceText(att)}</span>
          </div>

          {/* Wide Bottom Interactive Bar */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(att.id);
            }}
            className="w-full py-1.5 mt-2 bg-slate-900/80 border-t border-slate-800 group-hover:border-cyan-500/40 text-slate-400 group-hover:text-cyan-300 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors rounded-b-xs"
          >
            {isExpanded ? (
              <span>[ ▴ OCULTAR DETALLES ]</span>
            ) : (
              <span>[ ▾ VER DETALLES Y REGLAS DEL ÍTEM ]</span>
            )}
          </div>

          {isExpanded && (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="pt-2.5 border-t border-[#262c3e] cursor-default select-text"
            >
              {renderItemDetails(att, 'attachments')}
            </div>
          )}
        </div>
      );
    },
    drugs: (drug) => {
      const isExpanded = expandedItemId === drug.id;
      return (
        <div
          key={drug.id}
          onClick={() => toggleExpand(drug.id)}
          className={`group bg-[#12141f] border rounded-xs chamfer-card space-y-2 cursor-pointer select-none p-3.5 transition-all hover:border-cyan-400/70 hover:bg-slate-900/95 ${
            isExpanded ? 'border-cyan-400/80 bg-slate-900/90 shadow-lg shadow-cyan-950/30' : 'border-[#262c3e]'
          }`}
        >
          <div className="flex items-center justify-between gap-1.5 min-h-[26px]">
            <GearImage id={drug.id} className="w-12 h-12" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h4 className="text-xs font-bold text-[#f1f5f9] truncate font-tech" title={drug.name}>
                  {drug.name}
                </h4>
                {renderPdfBadge(drug.sourceBookTitle, drug.sourcePage)}
              </div>
            </div>
            <AcquireButton blocked={spendMoneyMode && !canBuyItem(drug)}
              onClick={(e) => {
                e.stopPropagation();
                acquireStock(drug, 'drugs', spendMoneyMode ? 'buy' : 'loot');
              }}
              className="px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold transition-all cursor-pointer chamfer-btn shrink-0 active:scale-95 bg-[#181b2a] hover:bg-[#ec4899]/20 border border-[#262c3e] hover:border-[#ec4899] text-[#ec4899]"
            >
              {spendMoneyMode ? `💳 -${drug.cost} eb` : '🎁 Obtener'}
            </AcquireButton>
          </div>
          <div className="flex flex-wrap items-center gap-1 text-[10px] font-mono-code">
            <span className="px-1.5 py-0.2 bg-[#ec4899]/15 text-[#ec4899] rounded-xs border border-[#ec4899]/30">
              {drug.duration}
            </span>
            {drug.addictionDv > 0 && (
              <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#f43f5e] rounded-xs border border-[#262c3e]">
                DV {drug.addictionDv}
              </span>
            )}
            <span className="text-[#64748b] text-[10px]">{priceText(drug)}</span>
          </div>

          {/* Wide Bottom Interactive Bar */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(drug.id);
            }}
            className="w-full py-1.5 mt-2 bg-slate-900/80 border-t border-slate-800 group-hover:border-cyan-500/40 text-slate-400 group-hover:text-cyan-300 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors rounded-b-xs"
          >
            {isExpanded ? (
              <span>[ ▴ OCULTAR DETALLES ]</span>
            ) : (
              <span>[ ▾ VER DETALLES Y REGLAS DEL ÍTEM ]</span>
            )}
          </div>

          {isExpanded && (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="pt-2.5 border-t border-[#262c3e] cursor-default select-text"
            >
              {renderItemDetails(drug, 'drugs')}
            </div>
          )}
        </div>
      );
    },
    gear: (g) => {
      const isExpanded = expandedItemId === g.id;
      return (
        <div
          key={g.id}
          onClick={() => toggleExpand(g.id)}
          className={`group bg-[#12141f] border rounded-xs chamfer-card space-y-2 cursor-pointer select-none p-3.5 transition-all hover:border-cyan-400/70 hover:bg-slate-900/95 ${
            isExpanded ? 'border-cyan-400/80 bg-slate-900/90 shadow-lg shadow-cyan-950/30' : 'border-[#262c3e]'
          }`}
        >
          <div className="flex items-center justify-between gap-1.5 min-h-[26px]">
            <GearImage id={g.id} className="w-12 h-12" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h4 className="text-xs font-bold text-[#f1f5f9] truncate font-tech" title={g.name}>
                  {g.name}
                </h4>
                {renderPdfBadge(g.sourceBookTitle, g.sourcePage)}
              </div>
            </div>
            <AcquireButton blocked={spendMoneyMode && !canBuyItem(g)}
              onClick={(e) => {
                e.stopPropagation();
                acquireStock(g, 'gear', spendMoneyMode ? 'buy' : 'loot');
              }}
              className="px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold transition-all cursor-pointer chamfer-btn shrink-0 active:scale-95 bg-[#181b2a] hover:bg-[#38bdf8]/20 border border-[#262c3e] hover:border-[#38bdf8] text-[#38bdf8]"
            >
              {spendMoneyMode ? `💳 -${g.cost} eb` : '🎁 Obtener'}
            </AcquireButton>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-mono-code">
            <span className="px-1.5 py-0.2 bg-[#181b2a] text-[#64748b] rounded-xs border border-[#262c3e]">
              {g.costTier}
            </span>
            <span className="text-[#64748b] text-[10px]">{priceText(g)}</span>
          </div>

          {/* Wide Bottom Interactive Bar */}
          <div
            onClick={(e) => {
              e.stopPropagation();
              toggleExpand(g.id);
            }}
            className="w-full py-1.5 mt-2 bg-slate-900/80 border-t border-slate-800 group-hover:border-cyan-500/40 text-slate-400 group-hover:text-cyan-300 flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors rounded-b-xs"
          >
            {isExpanded ? (
              <span>[ ▴ OCULTAR DETALLES ]</span>
            ) : (
              <span>[ ▾ VER DETALLES Y REGLAS DEL ÍTEM ]</span>
            )}
          </div>

          {isExpanded && (
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="pt-2.5 border-t border-[#262c3e] cursor-default select-text"
            >
              {renderItemDetails(g, 'gear')}
            </div>
          )}
        </div>
      );
    },
    vehicles: (v) => <VehicleCard key={v.id} row={v} />,
    acpa: (a) => (
      <div key={a.id} className="bg-[#10141f] border border-[#1b2336] p-3 rounded-xs space-y-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <h4 className="font-tech text-xs font-bold text-white">{a.name}</h4>
          {renderPdfBadge(a.sourceBookTitle, a.sourcePage)}
        </div>
        <div className="text-[11px] text-[#f59e0b]">{a.cost.toLocaleString()} €$ · {a.costTier}</div>
        <div className="text-[11px] text-[#cbd5e1]">{a.printedLine}</div>
        <p className="text-[11px] text-[#94a3b8]">{a.description}</p>
      </div>
    )
  };

  const simpleRow = (item: any, type: string, data: string) => (
    <tr key={item.id} className="hover:bg-[#181b2a]/60 transition-colors">
      <td className="py-1.5 px-3 font-bold text-[#f1f5f9] font-tech text-xs">
        <div className="flex items-center gap-1.5"><GearImage id={item.id} className="w-14 h-9" /><span>{item.name}</span></div>
      </td>
      <td className="py-1.5 px-2 text-[11px] text-[#cbd5e1]">{type}</td>
      <td className="py-1.5 px-2">{renderPdfBadge(item.sourceBookTitle, item.sourcePage)}</td>
      <td className="py-1.5 px-2 text-[11px] text-[#cbd5e1]">{data}</td>
      <td className="py-1.5 px-2 text-right text-[#f59e0b] font-bold">{priceText(item)}</td>
      <td className="py-1.5 px-3 text-right text-[11px] text-[#94a3b8]">Consulta</td>
    </tr>
  );

  const rowOf: Record<CatalogCategory, (item: any) => React.ReactNode> = {
    weapons: (w) => {
      const isEquipped = activeChar.equippedWeapons.some((ew) => ew.id === w.id);
      const isMelee = w.type === 'Melee' || !w.standardMag;
      const isExpanded = expandedItemId === w.id;
      return (
        <React.Fragment key={w.id}>
          <tr 
            onClick={() => toggleExpand(w.id)}
            className={`hover:bg-[#181b2a]/60 transition-colors cursor-pointer ${isExpanded ? 'bg-[#181b2a]/80' : ''}`}
          >
            <td className="py-1.5 px-3">
              <div className="flex items-center gap-1.5">
                <span className="text-[#64748b] text-[10px]">{isExpanded ? '▾' : '▸'}</span>
                <WeaponImage id={w.id} className="w-14 h-7" />
                <div className="font-bold text-[#f1f5f9] font-tech text-xs truncate max-w-[200px]" title={w.name}>
                  {w.name}
                </div>
              </div>
              <div className="text-[10px] text-[#64748b] truncate max-w-[200px] pl-3.5">{w.skill}</div>
            </td>
            <td className="py-1.5 px-2">
              <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-[#f43f5e]/15 text-[#f43f5e] border border-[#f43f5e]/30 font-bold">
                Arma
              </span>
            </td>
            <td className="py-1.5 px-2">
              {renderPdfBadge(w.sourceBookTitle, w.sourcePage)}
            </td>
            <td className="py-1.5 px-2 text-[11px] text-[#cbd5e1]">
              <span className="font-bold text-[#f43f5e] mr-2">{w.damage}</span>
              <span className="text-[#64748b] mr-2">
                <TacticalTooltip term="ROF">ROF {w.rof}</TacticalTooltip>
              </span>
              {!isMelee && (
                <span className="text-[#38bdf8] mr-2">
                  <TacticalTooltip term="MAG">MAG {w.standardMag}</TacticalTooltip>
                </span>
              )}
              {w.altFireModes?.includes('Autofire') && <span className="text-[#f59e0b] font-bold mr-2">AUTO</span>}
            </td>
            <td className="py-1.5 px-2 text-right text-[#f59e0b] font-bold">
              {priceText(w)}
            </td>
            <td className="py-1.5 px-3 text-right">
              <AcquireButton blocked={spendMoneyMode && !canBuyItem(w)}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAcquire(w.id, w.name, w.cost, spendMoneyMode ? 'buy' : 'loot', () => equipWeaponFromCatalog(w as WeaponItem));
                }}
                className={`px-2 py-0.5 rounded-xs text-[10px] font-bold transition-all cursor-pointer ${
                  isEquipped
                    ? 'bg-[#10b981]/20 border border-[#10b981] text-[#10b981]'
                    : spendMoneyMode
                      ? 'bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17]'
                      : 'bg-[#f43f5e]/20 hover:bg-[#f43f5e] border border-[#f43f5e] text-[#f43f5e] hover:text-white'
                }`}
              >
                {isEquipped ? '✓ Equipada' : spendMoneyMode ? `💳 -${w.cost} eb` : '🎁 Equipar'}
              </AcquireButton>
            </td>
          </tr>
          {isExpanded && (
            <tr className="bg-[#0f111a] border-b border-[#262c3e]">
              <td colSpan={6} className="p-3">
                {renderItemDetails(w, 'weapons')}
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    },
    armor: (a) => {
      const isHead = isWorn(activeChar.headArmor.name, a.name);
      const isBody = isWorn(activeChar.bodyArmor.name, a.name);
      const isExpanded = expandedItemId === a.id;
      return (
        <React.Fragment key={a.id}>
          <tr 
            onClick={() => toggleExpand(a.id)}
            className={`hover:bg-[#181b2a]/60 transition-colors cursor-pointer ${isExpanded ? 'bg-[#181b2a]/80' : ''}`}
          >
            <td className="py-1.5 px-3">
              <div className="flex items-center gap-1.5">
                <span className="text-[#64748b] text-[10px]">{isExpanded ? '▾' : '▸'}</span>
                <GearImage id={a.id} className="w-8 h-8" />
                <div className="font-bold text-[#f1f5f9] font-tech text-xs truncate max-w-[200px]" title={a.name}>
                  {a.name}
                </div>
              </div>
              <div className="text-[10px] text-[#64748b] truncate max-w-[200px] pl-3.5">{a.description}</div>
            </td>
            <td className="py-1.5 px-2">
              <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/30 font-bold">
                Blindaje
              </span>
            </td>
            <td className="py-1.5 px-2">
              {renderPdfBadge(a.sourceBookTitle, a.sourcePage)}
            </td>
            <td className="py-1.5 px-2 text-[11px] text-[#cbd5e1]">
              <span className="font-bold text-[#38bdf8] mr-2">
                <TacticalTooltip term="SP">SP {a.sp}</TacticalTooltip>
              </span>
              <span className={a.penalty < 0 ? 'text-[#f43f5e] mr-2 font-bold' : 'text-[#10b981] mr-2'}>
                Pen: {armorPenaltyLabel(a)}
              </span>
            </td>
            <td className="py-1.5 px-2 text-right text-[#f59e0b] font-bold">
              {priceText(a)}
            </td>
            <td className="py-1.5 px-3 text-right">
              <div className="inline-flex gap-1">
                {wearsOn(a, 'head') && <AcquireButton blocked={spendMoneyMode && !canBuyItem(a)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(a.id, `${a.name} (Cabeza)`, a.cost, spendMoneyMode ? 'buy' : 'loot', () => equipArmorFromCatalog(a as ArmorItem, 'head'));
                  }}
                  className={`px-1.5 py-0.5 rounded-xs text-[9px] font-bold ${
                    isHead ? 'bg-[#10b981]/20 border border-[#10b981] text-[#10b981]' : 'bg-[#181b2a] border border-[#262c3e] text-[#38bdf8]'
                  }`}
                >
                  Cab
                </AcquireButton>}
                {wearsOn(a, 'body') && <AcquireButton blocked={spendMoneyMode && !canBuyItem(a)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(a.id, `${a.name} (Cuerpo)`, a.cost, spendMoneyMode ? 'buy' : 'loot', () => equipArmorFromCatalog(a as ArmorItem, 'body'));
                  }}
                  className={`px-1.5 py-0.5 rounded-xs text-[9px] font-bold ${
                    isBody ? 'bg-[#10b981]/20 border border-[#10b981] text-[#10b981]' : 'bg-[#181b2a] border border-[#262c3e] text-[#38bdf8]'
                  }`}
                >
                  Cuer
                </AcquireButton>}
                {wearsOn(a, 'both') && <AcquireButton blocked={spendMoneyMode && !canBuyItem(a)}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(a.id, `${a.name} (Ambos)`, a.cost, spendMoneyMode ? 'buy' : 'loot', () => equipArmorFromCatalog(a as ArmorItem, 'both'));
                  }}
                  className="px-1.5 py-0.5 bg-[#38bdf8]/20 hover:bg-[#38bdf8] border border-[#38bdf8] text-[#38bdf8] hover:text-[#0b0e17] rounded-xs text-[9px] font-bold"
                >
                  Ambos
                </AcquireButton>}
              </div>
            </td>
          </tr>
          {isExpanded && (
            <tr className="bg-[#0f111a] border-b border-[#262c3e]">
              <td colSpan={6} className="p-3">
                {renderItemDetails(a, 'armor')}
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    },
    cyberware: (c) => {
      const installCount = countInstalls(activeChar.installedCyberwareIds, c.id);
      const isInstalled = installCount > 0;
      const anotherCheck = canInstallAnother(activeChar.installedCyberwareIds, c.id, activeChar.stats);
      const isExpanded = expandedItemId === c.id;
      return (
        <React.Fragment key={c.id}>
          <tr 
            onClick={() => toggleExpand(c.id)}
            className={`hover:bg-[#181b2a]/60 transition-colors cursor-pointer ${isExpanded ? 'bg-[#181b2a]/80' : ''}`}
          >
            <td className="py-1.5 px-3">
              <div className="flex items-center gap-1.5">
                <span className="text-[#64748b] text-[10px]">{isExpanded ? '▾' : '▸'}</span>
                <CyberwareIcon item={c} className="w-7 h-7" />
                <div className="font-bold text-[#f1f5f9] font-tech text-xs truncate max-w-[200px]" title={c.name}>
                  {c.name}
                </div>
              </div>
              <div className="text-[10px] text-[#64748b] truncate max-w-[200px] pl-3.5">{c.description}</div>
            </td>
            <td className="py-1.5 px-2">
              <CyberCategoryTooltip category={c.type || 'Cyberware'}>
                <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-[#a855f7]/15 text-[#a855f7] border border-[#a855f7]/30 font-bold cursor-help hover:border-[#a855f7]">
                  {c.type}
                </span>
              </CyberCategoryTooltip>
            </td>
            <td className="py-1.5 px-2">
              {renderPdfBadge(c.sourceBookTitle, c.sourcePage)}
            </td>
            <td className="py-1.5 px-2 text-[11px] text-[#cbd5e1]">
              <span className="text-[#f43f5e] mr-2">
                <TacticalTooltip term="HL">HL {c.humanityLoss}</TacticalTooltip>
              </span>
              <span className="text-[#64748b] mr-2">{c.install}</span>
              {renderNotices(c.id)}
            </td>
            <td className="py-1.5 px-2 text-right text-[#f59e0b] font-bold">
              {priceText(c)}
            </td>
            <td className="py-1.5 px-3 text-right">
              <AcquireButton blocked={spendMoneyMode && !canBuyItem(c) && !isInstalled}
                onClick={(e) => {
                  e.stopPropagation();
                  if (isInstalled) {
                    toggleCyberwareInstall(c.id, c.humanityLoss ? parseHumanityLossAverage(String(c.humanityLoss)) : undefined);
                    showFeedback(c.id, 'Ciberware desinstalado');
                  } else {
                    handleAcquire(c.id, c.name, c.cost, spendMoneyMode ? 'buy' : 'loot', () => toggleCyberwareInstall(c.id, c.humanityLoss ? parseHumanityLossAverage(String(c.humanityLoss)) : undefined));
                  }
                }}
                className={`px-2 py-0.5 rounded-xs text-[10px] font-bold transition-all cursor-pointer ${
                  isInstalled
                    ? 'bg-[#f43f5e]/20 border border-[#f43f5e] text-[#f43f5e]'
                    : spendMoneyMode
                      ? 'bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17]'
                      : 'bg-[#a855f7]/20 hover:bg-[#a855f7] border border-[#a855f7] text-[#a855f7] hover:text-white'
                }`}
              >
                {isInstalled ? (installCount > 1 ? `Desinstalar ×${installCount}` : 'Desinstalar') : spendMoneyMode ? `💳 -${c.cost} eb` : '🎁 + Instalar'}
              </AcquireButton>
              {isInstalled && (
                <AcquireButton blocked={spendMoneyMode && !canBuyItem(c)}
                  disabled={!anotherCheck.ok}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAcquire(c.id, c.name, c.cost, spendMoneyMode ? 'buy' : 'loot', () => {
                      installCyberwareAdvanced({
                        cyberwareId: c.id,
                        cyberwareName: c.name,
                        humanityLossAmount: c.humanityLoss ? parseHumanityLossAverage(String(c.humanityLoss)) : 7,
                        cost: 0,
                        spendMoney: false
                      });
                    });
                  }}
                  className="ml-1 px-2 py-0.5 rounded-xs text-[10px] font-bold transition-all cursor-pointer bg-[#10b981]/20 hover:bg-[#10b981] border border-[#10b981] text-[#10b981] hover:text-[#0b0e17] disabled:opacity-40 disabled:cursor-not-allowed"
                  title={anotherCheck.ok ? 'Instalar otra copia' : anotherCheck.reason}
                >
                  Instalar otro
                </AcquireButton>
              )}
            </td>
          </tr>
          {isExpanded && (
            <tr className="bg-[#0f111a] border-b border-[#262c3e]">
              <td colSpan={6} className="p-3">
                {renderItemDetails(c, 'cyberware')}
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    },
    programs: (p) => {
      const isExpanded = expandedItemId === p.id;
      return (
        <React.Fragment key={p.id}>
          <tr 
            onClick={() => toggleExpand(p.id)}
            className={`hover:bg-[#181b2a]/60 transition-colors cursor-pointer ${isExpanded ? 'bg-[#181b2a]/80' : ''}`}
          >
            <td className="py-1.5 px-3 font-bold text-[#f1f5f9] font-tech text-xs truncate max-w-[200px]">
              <div className="flex items-center gap-1.5">
                <span className="text-[#64748b] text-[10px]">{isExpanded ? '▾' : '▸'}</span>
                <GearImage id={p.id} className="w-8 h-8" />
                <span>{p.name}</span>
              </div>
            </td>
            <td className="py-1.5 px-2">
              <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30">
                {p.class}
              </span>
            </td>
            <td className="py-1.5 px-2">
              {renderPdfBadge(p.sourceBookTitle, p.sourcePage)}
            </td>
            <td className="py-1.5 px-2 text-[11px] text-[#cbd5e1]">
              {p.atk !== undefined && <span className="mr-2 text-[#f43f5e]">ATK {p.atk}</span>}
              {p.def !== undefined && <span className="mr-2 text-[#38bdf8]">DEF {p.def}</span>}
              {p.rez !== undefined && <span className="mr-2 text-[#10b981]">REZ {p.rez}</span>}
              <span className="text-[#64748b] truncate">{p.description}</span>
            </td>
            <td className="py-1.5 px-2 text-right text-[#f59e0b] font-bold">
              {priceText(p)}
            </td>
            <td className="py-1.5 px-3 text-right">
              <AcquireButton blocked={spendMoneyMode && !canBuyItem(p)}
                onClick={(e) => {
                  e.stopPropagation();
                  acquireStock(p, 'programs', spendMoneyMode ? 'buy' : 'loot');
                }}
                className="px-2 py-0.5 rounded-xs text-[10px] font-bold transition-all cursor-pointer bg-[#181b2a] hover:bg-[#10b981]/20 border border-[#262c3e] hover:border-[#10b981] text-[#10b981]"
              >
                {spendMoneyMode ? `💳 -${p.cost} eb` : '🎁 Obtener'}
              </AcquireButton>
            </td>
          </tr>
          {isExpanded && (
            <tr className="bg-[#0f111a] border-b border-[#262c3e]">
              <td colSpan={6} className="p-3">
                {renderItemDetails(p, 'programs')}
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    },
    ammunition: (am) => {
      const isExpanded = expandedItemId === am.id;
      return (
        <React.Fragment key={am.id}>
          <tr 
            onClick={() => toggleExpand(am.id)}
            className={`hover:bg-[#181b2a]/60 transition-colors cursor-pointer ${isExpanded ? 'bg-[#181b2a]/80' : ''}`}
          >
            <td className="py-1.5 px-3 font-bold text-[#f1f5f9] font-tech text-xs truncate max-w-[200px]">
              <div className="flex items-center gap-1.5">
                <span className="text-[#64748b] text-[10px]">{isExpanded ? '▾' : '▸'}</span>
                <GearImage id={am.id} className="w-8 h-8" />
                <AmmoHoverTooltip ammoIdOrName={am.name} homebrew={isHomebrewId(am.id)}>
                  <span className="cursor-help hover:text-amber-300">{am.name}</span>
                </AmmoHoverTooltip>
              </div>
            </td>
            <td className="py-1.5 px-2">
              <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-[#f59e0b]/15 text-[#f59e0b] border border-[#f59e0b]/30">
                Munición
              </span>
            </td>
            <td className="py-1.5 px-2">
              {renderPdfBadge(am.sourceBookTitle, am.sourcePage)}
            </td>
            <td className="py-1.5 px-2 text-[11px] text-[#94a3b8] truncate max-w-[300px]">
              {am.description}
            </td>
            <td className="py-1.5 px-2 text-right text-[#f59e0b] font-bold">
              {priceText(am)}
            </td>
            <td className="py-1.5 px-3 text-right">
              <AcquireButton blocked={spendMoneyMode && !canBuyItem(am)}
                onClick={(e) => {
                  e.stopPropagation();
                  acquireStock(am, 'ammunition', spendMoneyMode ? 'buy' : 'loot');
                }}
                className="px-2 py-0.5 rounded-xs text-[10px] font-bold transition-all cursor-pointer bg-[#181b2a] hover:bg-[#f59e0b]/20 border border-[#262c3e] hover:border-[#f59e0b] text-[#f59e0b]"
              >
                {spendMoneyMode ? `💳 -${am.cost} eb` : '🎁 Obtener'}
              </AcquireButton>
            </td>
          </tr>
          {isExpanded && (
            <tr className="bg-[#0f111a] border-b border-[#262c3e]">
              <td colSpan={6} className="p-3">
                {renderItemDetails(am, 'ammunition')}
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    },
    attachments: (att) => {
      const isExpanded = expandedItemId === att.id;
      return (
        <React.Fragment key={att.id}>
          <tr 
            onClick={() => toggleExpand(att.id)}
            className={`hover:bg-[#181b2a]/60 transition-colors cursor-pointer ${isExpanded ? 'bg-[#181b2a]/80' : ''}`}
          >
            <td className="py-1.5 px-3 font-bold text-[#f1f5f9] font-tech text-xs truncate max-w-[200px]">
              <div className="flex items-center gap-1.5">
                <span className="text-[#64748b] text-[10px]">{isExpanded ? '▾' : '▸'}</span>
                <GearImage id={att.id} className="w-8 h-8" />
                <span>{att.name}</span>
              </div>
            </td>
            <td className="py-1.5 px-2">
              <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/30">
                Accesorio
              </span>
            </td>
            <td className="py-1.5 px-2">
              {renderPdfBadge(att.sourceBookTitle, att.sourcePage)}
            </td>
            <td className="py-1.5 px-2 text-[11px] text-[#94a3b8] truncate max-w-[300px]">
              {att.slots !== undefined ? `${att.slots} ranuras • ` : ''}{att.description}
            </td>
            <td className="py-1.5 px-2 text-right text-[#f59e0b] font-bold">
              {priceText(att)}
            </td>
            <td className="py-1.5 px-3 text-right">
              <AcquireButton blocked={spendMoneyMode && !canBuyItem(att)}
                onClick={(e) => {
                  e.stopPropagation();
                  acquireStock(att, 'attachments', spendMoneyMode ? 'buy' : 'loot');
                }}
                className="px-2 py-0.5 rounded-xs text-[10px] font-bold transition-all cursor-pointer bg-[#181b2a] hover:bg-[#38bdf8]/20 border border-[#262c3e] hover:border-[#38bdf8] text-[#38bdf8]"
              >
                {spendMoneyMode ? `💳 -${att.cost} eb` : '🎁 Obtener'}
              </AcquireButton>
            </td>
          </tr>
          {isExpanded && (
            <tr className="bg-[#0f111a] border-b border-[#262c3e]">
              <td colSpan={6} className="p-3">
                {renderItemDetails(att, 'attachments')}
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    },
    drugs: (d) => {
      const isExpanded = expandedItemId === d.id;
      return (
        <React.Fragment key={d.id}>
          <tr 
            onClick={() => toggleExpand(d.id)}
            className={`hover:bg-[#181b2a]/60 transition-colors cursor-pointer ${isExpanded ? 'bg-[#181b2a]/80' : ''}`}
          >
            <td className="py-1.5 px-3 font-bold text-[#f1f5f9] font-tech text-xs truncate max-w-[200px]">
              <div className="flex items-center gap-1.5">
                <span className="text-[#64748b] text-[10px]">{isExpanded ? '▾' : '▸'}</span>
                <GearImage id={d.id} className="w-8 h-8" />
                <span>{d.name}</span>
              </div>
            </td>
            <td className="py-1.5 px-2">
              <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-[#ec4899]/15 text-[#ec4899] border border-[#ec4899]/30">
                Droga
              </span>
            </td>
            <td className="py-1.5 px-2">
              {renderPdfBadge(d.sourceBookTitle, d.sourcePage)}
            </td>
            <td className="py-1.5 px-2 text-[11px] text-[#94a3b8] truncate max-w-[300px]">
              {d.duration} {d.addictionDv > 0 ? `• DV ${d.addictionDv}` : ''} • {d.primaryEffect}
            </td>
            <td className="py-1.5 px-2 text-right text-[#f59e0b] font-bold">
              {priceText(d)}
            </td>
            <td className="py-1.5 px-3 text-right">
              <AcquireButton blocked={spendMoneyMode && !canBuyItem(d)}
                onClick={(e) => {
                  e.stopPropagation();
                  acquireStock(d, 'drugs', spendMoneyMode ? 'buy' : 'loot');
                }}
                className="px-2 py-0.5 rounded-xs text-[10px] font-bold transition-all cursor-pointer bg-[#181b2a] hover:bg-[#ec4899]/20 border border-[#262c3e] hover:border-[#ec4899] text-[#ec4899]"
              >
                {spendMoneyMode ? `💳 -${d.cost} eb` : '🎁 Obtener'}
              </AcquireButton>
            </td>
          </tr>
          {isExpanded && (
            <tr className="bg-[#0f111a] border-b border-[#262c3e]">
              <td colSpan={6} className="p-3">
                {renderItemDetails(d, 'drugs')}
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    },
    gear: (g) => {
      const isExpanded = expandedItemId === g.id;
      return (
        <React.Fragment key={g.id}>
          <tr 
            onClick={() => toggleExpand(g.id)}
            className={`hover:bg-[#181b2a]/60 transition-colors cursor-pointer ${isExpanded ? 'bg-[#181b2a]/80' : ''}`}
          >
            <td className="py-1.5 px-3 font-bold text-[#f1f5f9] font-tech text-xs truncate max-w-[200px]">
              <div className="flex items-center gap-1.5">
                <span className="text-[#64748b] text-[10px]">{isExpanded ? '▾' : '▸'}</span>
                <GearImage id={g.id} className="w-8 h-8" />
                <span>{g.name}</span>
              </div>
            </td>
            <td className="py-1.5 px-2">
              <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-[#64748b]/15 text-[#cbd5e1] border border-[#262c3e]">
                Equipo
              </span>
            </td>
            <td className="py-1.5 px-2">
              {renderPdfBadge(g.sourceBookTitle, g.sourcePage)}
            </td>
            <td className="py-1.5 px-2 text-[11px] text-[#94a3b8] truncate max-w-[300px]">
              {g.description}
            </td>
            <td className="py-1.5 px-2 text-right text-[#f59e0b] font-bold">
              {priceText(g)}
            </td>
            <td className="py-1.5 px-3 text-right">
              <AcquireButton blocked={spendMoneyMode && !canBuyItem(g)}
                onClick={(e) => {
                  e.stopPropagation();
                  acquireStock(g, 'gear', spendMoneyMode ? 'buy' : 'loot');
                }}
                className="px-2 py-0.5 rounded-xs text-[10px] font-bold transition-all cursor-pointer bg-[#181b2a] hover:bg-[#38bdf8]/20 border border-[#262c3e] hover:border-[#38bdf8] text-[#38bdf8]"
              >
                {spendMoneyMode ? `💳 -${g.cost} eb` : '🎁 Obtener'}
              </AcquireButton>
            </td>
          </tr>
          {isExpanded && (
            <tr className="bg-[#0f111a] border-b border-[#262c3e]">
              <td colSpan={6} className="p-3">
                {renderItemDetails(g, 'gear')}
              </td>
            </tr>
          )}
        </React.Fragment>
      );
    },
    vehicles: (v) => simpleRow(v, v.baseType, `SDP ${v.sdp} · Plazas ${v.seats} · ${v.speed}`),
    acpa: (a) => simpleRow(a, 'ACPA', a.printedLine)
  };

  return (
    <div className="space-y-4">
      {/* =====================================================================
          Catálogo o sistemas y reglas nuevas. Vehículos y ACPA son tipos del catálogo desde v5.51.0.
      ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-[#0c0f1a] p-1.5 rounded-xs border border-[#1e2337] shadow-lg">
        <button
          onClick={() => openShop('official')}
          aria-pressed={compendiumMode === 'items' && !homebrew}
          className={`flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xs text-xs font-mono-code font-bold transition-all cursor-pointer chamfer-btn ${
            compendiumMode === 'items' && !homebrew
              ? 'bg-[#38bdf8]/20 text-[#38bdf8] border border-[#38bdf8] shadow-md shadow-cyan-950/60'
              : 'bg-[#12141f] text-slate-400 hover:text-slate-200 border border-[#20273a]'
          }`}
        >
          <Package className="w-4 h-4 text-[#38bdf8]" />
          <span>OFICIAL ({CATALOG.length} ÍTEMS)</span>
        </button>
        <button
          onClick={() => openShop('homebrew')}
          aria-pressed={compendiumMode === 'items' && !!homebrew}
          disabled={homebrewState === 'loading'}
          data-testid="shop-homebrew"
          className={`flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xs text-xs font-mono-code font-bold transition-all cursor-pointer chamfer-btn ${
            compendiumMode === 'items' && homebrew
              ? 'bg-violet-950/70 text-violet-200 border border-dashed border-violet-400'
              : 'bg-[#12141f] text-slate-400 hover:text-slate-200 border border-[#20273a]'
          }`}
        >
          <span>🧪 {homebrewState === 'loading' ? 'CARGANDO…' : 'HOMEBREW'}</span>
        </button>
        <button
          onClick={() => setCompendiumMode('systems')}
          aria-pressed={compendiumMode === 'systems'}
          className={`flex items-center justify-center gap-2.5 py-2.5 px-4 rounded-xs text-xs font-mono-code font-bold transition-all cursor-pointer chamfer-btn ${
            compendiumMode === 'systems'
              ? 'bg-[#a855f7]/20 text-[#c084fc] border border-[#a855f7] shadow-md shadow-purple-950/60'
              : 'bg-[#12141f] text-slate-400 hover:text-slate-200 border border-[#20273a]'
          }`}
        >
          <Cpu className="w-4 h-4 text-[#c084fc]" />
          <span>⚙️ SISTEMAS Y REGLAS NUEVAS</span>
        </button>
      </div>

      {homebrewState === 'error' && (
        <p role="alert" className="text-xs text-[#f43f5e]">No se pudo abrir la tienda homebrew. Revisá la conexión y probá de nuevo.</p>
      )}
      {compendiumMode === 'items' && homebrew && (
        <p className="text-xs leading-relaxed text-violet-200 bg-violet-950/40 border border-dashed border-violet-400 rounded-xs p-3" data-testid="homebrew-notice">
          <strong>Esto no es oficial.</strong> Es Corgo's 77 Collection V3, hecho por Corgopolis bajo la Homebrew Content Policy de
          R. Talsorian Games, que no lo aprobó. El balance puede ser distinto al de los libros: hablalo con tu GM antes de usarlo.
        </p>
      )}
      {compendiumMode === 'items' && homebrew && iconics && (
        <div className="grid grid-cols-2 gap-2" role="group" aria-label="Apartados de la tienda homebrew">
          {[{ on: false, label: 'Se vende', total: homebrew.entries.length }, { on: true, label: '⭐ Iconics', total: iconics.catalog.entries.length }].map((t) => (
            <button
              key={t.label}
              type="button"
              aria-pressed={iconicsOn === t.on}
              onClick={() => showIconics(t.on)}
              data-testid={t.on ? 'homebrew-iconics' : 'homebrew-for-sale'}
              className={`min-h-[44px] px-3 rounded-xs text-xs font-mono-code font-bold cursor-pointer border ${
                iconicsOn === t.on ? 'bg-violet-950/70 text-violet-200 border-violet-400' : 'bg-[#12141f] text-slate-400 hover:text-slate-200 border-[#20273a]'
              }`}
            >
              {t.label} ({t.total})
            </button>
          ))}
        </div>
      )}
      {compendiumMode === 'items' && iconicsOn && (
        <p className="text-xs leading-relaxed text-[#cbd5e1]" data-testid="iconics-notice">
          Piezas únicas que se ganan jugando: no se compran. Para sumar una a tu ficha, pasá a modo Loot. También te la puede dar el GM
          desde "Dar ítem". Los vehículos se suman en el garaje. La app no pide el plano ni hace la tirada para fabricarlas.
        </p>
      )}
      {compendiumMode === 'items' && homebrew && (
        <div className="space-y-2">
          <button
            type="button"
            aria-expanded={rulesOpen}
            onClick={() => setRulesOpen((v) => !v)}
            data-testid="corgo-rules-toggle"
            className="w-full sm:w-auto min-h-[44px] px-4 rounded-xs border border-dashed border-violet-400 text-violet-200 text-xs font-bold cursor-pointer"
          >
            📖 {rulesOpen ? 'Cerrar reglas de Corgo' : 'Reglas de Corgo, para leer'}
          </button>
          {rulesOpen && (
            <React.Suspense fallback={<p className="text-xs text-[#94a3b8]">Cargando…</p>}>
              <CorgoRulesPanel />
            </React.Suspense>
          )}
        </div>
      )}

      {compendiumMode === 'items' ? (
        <>
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="catalog-filters"
            onClick={() => setFiltersOpen((v) => !v)}
            className="lg:hidden w-full min-h-[44px] px-3 rounded-xs border border-[#38bdf8] text-[#38bdf8] text-xs font-bold cursor-pointer"
          >
            {filtersOpen ? 'Cerrar filtros' : iconicsOn ? 'Filtros: tipo' : homebrew ? 'Filtros: tipo y precio' : 'Filtros: tipo, PDF y precio'}{activeFilters > 0 ? ` (${activeFilters})` : ''}
          </button>
          <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-3 lg:items-start">
          <CatalogSidebar
            catalog={catalog}
            priced={!iconicsOn}
            categories={categoriesConfig.filter((c) => c.key === 'all' || catalog.categories.includes(c.key))}
            filter={filter}
            counts={counts}
            open={filtersOpen}
            total={results.length}
            onCategory={(category) => patchFilter({ category, group: null })}
            onGroup={(group) => patchFilter({ group })}
            onPdfs={(pdfs) => patchFilter({ pdfs })}
            onPatch={patchFilter}
            balance={balance}
            onClose={() => setFiltersOpen(false)}
          />
          <div className="space-y-3 min-w-0">
          {/* Top Bar with Search, Category Filter, and View Mode Toggle */}
          <div className="bg-[#12141f] border border-[#262c3e] p-3 rounded-xs chamfer-card space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Search box */}
          <div className="relative w-full sm:w-auto sm:flex-1 sm:min-w-[12rem]">
            <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filter.query}
              onChange={(e) => patchFilter({ query: e.target.value })}
              placeholder="Buscar en el catálogo..."
              aria-label="Buscar en el catálogo"
              className="w-full bg-[#181b2a] border border-[#262c3e] pl-8 pr-7 py-1.5 text-xs text-[#f1f5f9] rounded-xs focus:outline-hidden focus:border-[#38bdf8] font-mono-code"
            />
            {filter.query && (
              <button 
                onClick={() => patchFilter({ query: '' })}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#64748b] hover:text-[#f1f5f9]"
              >
                ✕
              </button>
            )}
          </div>

          {/* Balance & Acquisition Mode Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Live Balance indicator */}
            <div className="flex items-center gap-1.5 px-3 py-1 bg-[#10b981]/10 border border-[#10b981]/30 rounded-xs font-mono-code">
              <Coins className="w-3.5 h-3.5 text-[#10b981]" />
              <span className="text-[10px] text-[#64748b] uppercase">Saldo:</span>
              <span className="text-xs font-bold text-[#10b981]">{activeChar.eurodollars ?? 0} €$</span>
            </div>

            {/* Spend Money vs Loot Mode Switch */}
            <div className="flex items-center gap-1 bg-[#181b2a] border border-[#262c3e] p-0.5 rounded-xs">
              <button
                onClick={() => setSpendMoneyMode(true)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xs text-[11px] font-mono-code transition-colors cursor-pointer ${
                  spendMoneyMode
                    ? 'bg-[#10b981]/20 border border-[#10b981] text-[#10b981] font-bold'
                    : 'text-[#94a3b8] hover:text-[#f1f5f9]'
                }`}
                title="Modo Compra: Descuenta eurodólares (€$) de la ficha activa"
              >
                <span>Compra</span>
              </button>
              <button
                onClick={() => setSpendMoneyMode(false)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xs text-[11px] font-mono-code transition-colors cursor-pointer ${
                  !spendMoneyMode
                    ? 'bg-[#38bdf8]/20 border border-[#38bdf8] text-[#38bdf8] font-bold'
                    : 'text-[#94a3b8] hover:text-[#f1f5f9]'
                }`}
                title="Modo Botín/Loot: Obtén o equipa ítems gratis (0 €$)"
              >
                <span>Loot (gratis)</span>
              </button>
            </div>
          </div>

          {/* Sorting Controls */}
          <div className="flex items-center gap-1.5 bg-[#181b2a] border border-[#262c3e] px-2 py-1 rounded-xs">
            <span className="text-[10px] text-[#64748b] font-mono-code font-bold uppercase whitespace-nowrap">
              Orden
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#0f111a] border border-[#262c3e] text-white text-[10px] font-mono-code rounded-xs px-1.5 py-0.5 focus:outline-hidden focus:border-[#38bdf8] cursor-pointer"
            >
              <option value="name">Nombre</option>
              <option value="cost">Costo €$</option>
              <option value="sourceBook">PDF</option>
              <option value="category">Tipo</option>
            </select>
            <button
              type="button"
              onClick={() => setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc')}
              className="px-1.5 py-0.5 bg-[#0f111a] hover:bg-[#38bdf8]/20 border border-[#262c3e] hover:border-[#38bdf8] text-[#38bdf8] text-[10px] font-mono-code font-bold rounded-xs transition-colors cursor-pointer"
              title={sortDirection === 'asc' ? 'Ascendente (A→Z / Menor a Mayor)' : 'Descendente (Z→A / Mayor a Menor)'}
            >
              {sortDirection === 'asc' ? '▲' : '▼'}
            </button>
          </div>

          {/* View Mode Toggle: Compact Cards vs Dense Table */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-[#181b2a] border border-[#262c3e] p-0.5 rounded-xs">
              <button
                onClick={() => setViewMode('cards')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xs text-[11px] font-mono-code transition-colors cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-[#38bdf8]/20 border border-[#38bdf8] text-[#38bdf8] font-bold'
                    : 'text-[#94a3b8] hover:text-[#f1f5f9]'
                }`}
                title="Vista en tarjetas compactas"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Tarjetas</span>
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xs text-[11px] font-mono-code transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-[#38bdf8]/20 border border-[#38bdf8] text-[#38bdf8] font-bold'
                    : 'text-[#94a3b8] hover:text-[#f1f5f9]'
                }`}
                title="Vista en tabla densa estilo COMP/CON"
              >
                <List className="w-3.5 h-3.5" />
                <span>Tabla</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dónde estás y qué filtros hay puestos */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#1c2030]">
          <h2 className="text-sm font-bold text-white font-tech">
            {filter.category === 'all' ? 'Todo el catálogo' : CATEGORY_LABELS[filter.category]}
            {filter.category !== 'all' && filter.group ? ` › ${groupLabel(filter.category, filter.group, catalog)}` : ''}
            <span className="text-[#94a3b8] font-normal"> · {results.length} {results.length === 1 ? 'ítem' : 'ítems'}</span>
          </h2>
          {filter.pdfs.map((title) => (
            <button
              key={title}
              type="button"
              onClick={() => patchFilter({ pdfs: filter.pdfs.filter((x) => x !== title) })}
              aria-label={`Quitar el filtro ${title}`}
              className="px-2 py-1 rounded-xs border border-[#262c3e] bg-[#181b2a] text-[11px] text-[#cbd5e1] hover:border-[#38bdf8] cursor-pointer"
            >
              {pdfInfo(title)?.pdf.short ?? title} ✕
            </button>
          ))}
          {[
            ...filter.tiers.map((x) => ({ key: x as string, label: x as string, clear: { tiers: filter.tiers.filter((y) => y !== x) } })),
            ...(filter.era !== 'all' ? [{ key: 'era', label: `Era ${filter.era}`, clear: { era: 'all' as const } }] : []),
            ...(filter.budget !== null ? [{ key: 'budget', label: `Hasta ${filter.budget} €$`, clear: { budget: null } }] : [])
          ].map((x) => (
            <button
              key={x.key}
              type="button"
              onClick={() => patchFilter(x.clear)}
              aria-label={`Quitar el filtro ${x.label}`}
              className="px-2 py-1 rounded-xs border border-[#262c3e] bg-[#181b2a] text-[11px] text-[#cbd5e1] hover:border-[#38bdf8] cursor-pointer"
            >
              {x.label} ✕
            </button>
          ))}
          {activeFilters > 0 && (
            <button type="button" onClick={() => setFilter(EMPTY_FILTER)} className="text-[11px] text-[#38bdf8] hover:underline cursor-pointer py-1">
              Limpiar
            </button>
          )}
        </div>
      </div>

          {/* Sinopsis del libro, solo con un PDF elegido */}
          {activeBookMeta && (
          <div className="bg-[#0f121d] border border-cyan-500/30 rounded-xs chamfer-card p-3 space-y-2.5 shadow-sm">
            <div className="flex items-center justify-between gap-2 border-b border-[#1c2235] pb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold border"
                  style={{
                    backgroundColor: `${activeBookMeta.accentColor}20`,
                    borderColor: `${activeBookMeta.accentColor}60`,
                    color: activeBookMeta.accentColor
                  }}
                >
                  {activeBookMeta.shortBadge}
                </span>
                <h3 className="text-xs font-bold text-white font-tech uppercase tracking-wide">
                  {activeBookMeta.title}
                </h3>
                <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-slate-800 text-slate-300 font-mono-code">
                  Era: {activeBookMeta.era.toUpperCase()}
                </span>
              </div>
              <button
                onClick={() => setIsBookSummaryExpanded(!isBookSummaryExpanded)}
                className="text-[10px] font-mono-code text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer transition-colors"
              >
                {isBookSummaryExpanded ? (
                  <>
                    <span>[ ▴ Plegar Sinopsis ]</span>
                    <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <span>[ ▾ Desplegar Sinopsis ]</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>

            {isBookSummaryExpanded && (
              <div className="space-y-2 text-xs font-mono-code text-slate-300">
                <p className="text-[11px] leading-relaxed text-slate-300">
                  {activeBookMeta.whatItBringsSummary}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                  <div className="bg-[#141826] p-2 rounded-xs border border-[#222a40] space-y-1">
                    <span className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider block">
                      ★ Aspectos Clave del Manual:
                    </span>
                    <ul className="list-disc pl-4 space-y-0.5 text-[10px] text-slate-400">
                      {activeBookMeta.keyHighlights.map((hl, idx) => (
                        <li key={idx}>{hl}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-[#141826] p-2 rounded-xs border border-[#222a40] space-y-1">
                    <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider block">
                      ⚡ Mecánicas & Sistemas Aportados:
                    </span>
                    <ul className="list-disc pl-4 space-y-0.5 text-[10px] text-slate-400">
                      {activeBookMeta.mechanicsIntroduced.map((mec, idx) => (
                        <li key={idx}>{mec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
          )}

      {/* FEEDBACK POPUP TOAST */}
      {feedback && (
        <div className={`fixed bottom-4 right-4 z-50 font-mono-code font-bold text-xs px-3.5 py-2 rounded-xs shadow-lg flex items-center gap-2 animate-bounce ${
          feedback.isError
            ? 'bg-[#f43f5e] text-white shadow-[#f43f5e]/30'
            : 'bg-[#10b981] text-[#0b0e17] shadow-[#10b981]/30'
        }`}>
          {feedback.isError ? <AlertCircle className="w-4 h-4 shrink-0" /> : <Check className="w-4 h-4 shrink-0" />}
          <span>{feedback.message}</span>
        </div>
      )}

      {filter.category === 'vehicles' && (
        <p className="text-xs text-[#94a3b8]">
          Acá se consultan. Para comprarlos o tomarlos del Family Motorpool del Nomad (Nomad Access, Black Chrome p.9), andá a Net y rol{homebrew ? ' y prendé Homebrew en la lista de vehículos del garaje' : ''}.
        </p>
      )}
      {filter.category === 'acpa' ? (
        <div className="bg-[#12141f] border border-[#262c3e] p-3 rounded-xs chamfer-card">
          <AcpaCatalog only={results.map((r) => r.item.id)} />
        </div>
      ) : viewMode === 'cards' ? (
        <div className="space-y-6">
          {sections.map((s) => (
            <section key={s.key} className="space-y-2">
              {sectionTitle(s)}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
                {shownItems(s).map((item) => cardOf[s.category](item))}
              </div>
              {seeAll(s)}
            </section>
          ))}
        </div>
      ) : (
        /* TABLA DENSA: una fila por ítem, con detalle desplegable */
        <div className="bg-[#12141f] border border-[#262c3e] rounded-xs chamfer-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono-code text-xs">
              <thead className="bg-[#181b2a] border-b border-[#262c3e] text-[#64748b] text-[10px] uppercase">
                <tr>
                  <th
                    onClick={() => handleHeaderSortClick('name')}
                    className="py-2 px-3 cursor-pointer hover:text-white transition-colors select-none"
                    title="Ordenar por Nombre (A→Z / Z→A)"
                  >
                    <div className="flex items-center gap-1">
                      <span>Nombre</span>
                      {sortBy === 'name' && (
                        <span className="text-[#38bdf8] font-bold">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th
                    onClick={() => handleHeaderSortClick('category')}
                    className="py-2 px-2 cursor-pointer hover:text-white transition-colors select-none"
                    title="Ordenar por Categoría / Tipo (A→Z / Z→A)"
                  >
                    <div className="flex items-center gap-1">
                      <span>Categoría</span>
                      {sortBy === 'category' && (
                        <span className="text-[#38bdf8] font-bold">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th
                    onClick={() => handleHeaderSortClick('sourceBook')}
                    className="py-2 px-2 cursor-pointer hover:text-white transition-colors select-none"
                    title="Ordenar por PDF (A→Z / Z→A)"
                  >
                    <div className="flex items-center gap-1">
                      <span>PDF</span>
                      {sortBy === 'sourceBook' && (
                        <span className="text-[#38bdf8] font-bold">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th className="py-2 px-2">Datos Clave (Stats / Efectos)</th>
                  <th
                    onClick={() => handleHeaderSortClick('cost')}
                    className="py-2 px-2 text-right cursor-pointer hover:text-white transition-colors select-none"
                    title="Ordenar por Costo €$ (Menor a Mayor / Mayor a Menor)"
                  >
                    <div className="flex items-center justify-end gap-1">
                      <span>Costo</span>
                      {sortBy === 'cost' && (
                        <span className="text-[#38bdf8] font-bold">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                      )}
                    </div>
                  </th>
                  <th className="py-2 px-3 text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1e2d]">
                {sections.map((s) => (
                  <React.Fragment key={s.key}>
                    <tr className="bg-[#0f111a]">
                      <td colSpan={6} className="px-3 py-2">{sectionTitle(s)}</td>
                    </tr>
                    {shownItems(s).map((item) => rowOf[s.category](item))}
                    {s.items.length > shownItems(s).length && (
                      <tr>
                        <td colSpan={6} className="px-3 py-2">{seeAll(s)}</td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Sin resultados */}
      {results.length === 0 && (
        <div className="bg-[#12141f] border border-[#262c3e] p-6 rounded-xs text-center space-y-1.5">
          <p className="text-xs text-[#94a3b8]">No hay ítems con estos filtros.</p>
          <button type="button" onClick={() => setFilter(EMPTY_FILTER)} className="text-xs text-[#38bdf8] hover:underline cursor-pointer py-1">
            Limpiar filtros
          </button>
        </div>
      )}
          </div>
          </div>
        </>
      ) : (
        /* =====================================================================
            COMPENDIO DE SISTEMAS Y REGLAS NUEVAS (FBC / 2077 / DLCs)
        ===================================================================== */
        <div className="space-y-4">
          {/* Barra de Búsqueda y Filtros de Sistemas */}
          <div className="bg-[#12141f] border border-[#262c3e] p-3 rounded-xs chamfer-card space-y-3">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="relative w-full md:w-80">
                <Search className="w-3.5 h-3.5 text-[#64748b] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={systemSearchQuery}
                  onChange={(e) => setSystemSearchQuery(e.target.value)}
                  placeholder="Buscar reglas (FBC, Neuroport, Smart, Quickhack...)"
                  className="w-full bg-[#181b2a] border border-[#262c3e] pl-8 pr-7 py-1.5 text-xs text-[#f1f5f9] rounded-xs focus:outline-hidden focus:border-[#a855f7] font-mono-code"
                />
                {systemSearchQuery && (
                  <button 
                    onClick={() => setSystemSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#64748b] hover:text-[#f1f5f9]"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Filtro rápido por fuente */}
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: 'all', label: 'Todos (8)' },
                  { id: 'interface_red', label: 'Interface RED // FBC' },
                  { id: 'cemk_2077', label: 'CEMK 2077' },
                  { id: 'black_chrome', label: 'Black Chrome' },
                  { id: 'dlc', label: 'DLCs & Hornet' }
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setSystemSourceFilter(f.id)}
                    className={`px-2.5 py-1 rounded-xs text-[11px] font-mono-code transition-colors cursor-pointer chamfer-btn ${
                      systemSourceFilter === f.id
                        ? 'bg-[#a855f7]/25 border border-[#a855f7] text-[#c084fc] font-bold'
                        : 'bg-[#181b2a] border border-[#262c3e] text-slate-400 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* LISTA DE SISTEMAS EXPANDIBLES */}
          <div className="space-y-4">
            {filteredRuleSystems.map((sys) => {
              const isExpanded = !!expandedSystemIds[sys.id];
              return (
                <div
                  key={sys.id}
                  className="bg-[#12141f] border border-[#262c3e] hover:border-[#a855f7]/60 rounded-xs chamfer-card overflow-hidden transition-all shadow-md"
                >
                  {/* Cabecera del Sistema (Clickable) */}
                  <div
                    onClick={() => toggleSystemExpand(sys.id)}
                    className="p-3.5 bg-[#161a29] hover:bg-[#1a2135] border-b border-[#242c42] flex items-center justify-between cursor-pointer select-none transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded-xs text-[10px] font-mono-code font-bold bg-[#a855f7]/20 border border-[#a855f7]/50 text-[#c084fc]">
                          {sys.categoryBadge}
                        </span>
                        <h3 className="text-sm font-bold text-white font-tech uppercase tracking-wider">
                          {sys.title}
                        </h3>
                        {renderBookBadge(sys.sourceBook)}
                        <span className="text-[10px] px-1.5 py-0.2 rounded-xs bg-[#0b0e17] text-slate-300 font-mono-code border border-[#20273a]">
                          Era: {sys.era.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#94a3b8] font-mono-code">
                        {sys.subtitle} • <span className="text-cyan-400">{sys.sourceBookTitle}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-mono-code text-[#c084fc] hidden sm:inline">
                        {isExpanded ? '[ Plegar ]' : '[ Desplegar Reglas ]'}
                      </span>
                      <div className="p-1 rounded-xs bg-[#0b0e17] border border-[#242c42] text-slate-400">
                        {isExpanded ? <ChevronDown className="w-4 h-4 text-[#c084fc]" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
                      </div>
                    </div>
                  </div>

                  {/* DESCRIPCIÓN INTRODUCTORIA SIEMPRE VISIBLE */}
                  <div className="p-3.5 bg-[#0e111a] border-b border-[#1e2337]">
                    <div className="p-3 rounded-xs bg-[#161c2b] border-l-4 border-cyan-400 space-y-1">
                      <div className="text-[10px] font-bold text-cyan-300 font-mono-code uppercase tracking-wider flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Sinopsis & Transformación del Sistema:</span>
                      </div>
                      <p className="text-xs text-slate-300 font-mono-code leading-relaxed">
                        {sys.introDescription}
                      </p>
                    </div>
                  </div>

                  {/* CONTENIDO DESPLEGABLE */}
                  {isExpanded && (
                    <div className="p-4 space-y-4 bg-[#12141f] font-mono-code text-xs">
                      {/* 1. ¿Cómo Funciona Paso a Paso? */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold text-[#f59e0b] uppercase tracking-wider flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-[#f59e0b]" /> ¿Cómo Funciona Paso a Paso?
                        </h4>
                        <div className="space-y-1.5">
                          {sys.howItWorksSteps.map((step, idx) => (
                            <div
                              key={idx}
                              className="p-2.5 rounded-xs bg-[#181c2b] border border-[#242c42] flex items-start gap-2.5 text-[11px] text-slate-300 leading-relaxed"
                            >
                              <span className="w-5 h-5 rounded-full bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/40 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                                {idx + 1}
                              </span>
                              <p className="flex-1">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 2. Beneficios vs Riesgos */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {/* Beneficios */}
                        <div className="p-3 bg-[#10b981]/5 border border-[#10b981]/30 rounded-xs space-y-2">
                          <h5 className="text-[11px] font-bold text-[#10b981] uppercase tracking-wider flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Beneficios y Ventajas Mecánicas:
                          </h5>
                          <ul className="space-y-1 text-[10px] text-slate-300">
                            {sys.keyBenefits.map((b, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-[#10b981] font-bold shrink-0">✓</span>
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Riesgos y Limitaciones */}
                        <div className="p-3 bg-[#f43f5e]/5 border border-[#f43f5e]/30 rounded-xs space-y-2">
                          <h5 className="text-[11px] font-bold text-[#f43f5e] uppercase tracking-wider flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" /> Riesgos, Costes y Limitaciones:
                          </h5>
                          <ul className="space-y-1 text-[10px] text-slate-300">
                            {sys.drawbacksAndRisks.map((d, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-[#f43f5e] font-bold shrink-0">⚠</span>
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* 3. Tabla Oficial de Referencia (si existe) */}
                      {sys.referenceTable && (
                        <div className="space-y-1.5 pt-1">
                          <h5 className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5 text-cyan-400" /> Tabla Canónica de Referencia Táctica:
                          </h5>
                          <div className="overflow-x-auto border border-[#242c42] rounded-xs">
                            <table className="w-full text-left text-[11px]">
                              <thead className="bg-[#181c2b] text-cyan-300 text-[10px] uppercase border-b border-[#242c42]">
                                <tr>
                                  {sys.referenceTable.headers.map((h, idx) => (
                                    <th key={idx} className="py-2 px-2.5">
                                      {h}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-[#1e2337]">
                                {sys.referenceTable.rows.map((row, rIdx) => (
                                  <tr key={rIdx} className="hover:bg-[#161c2b] transition-colors">
                                    {row.map((cell, cIdx) => (
                                      <td key={cIdx} className="py-1.5 px-2.5 text-slate-300 text-[10px]">
                                        {cell}
                                      </td>
                                    ))}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filteredRuleSystems.length === 0 && (
            <div className="bg-[#12141f] border border-[#262c3e] p-6 rounded-xs text-center space-y-1.5 font-mono-code">
              <p className="text-xs text-slate-400">
                No se encontraron sistemas de reglas para &ldquo;{systemSearchQuery}&rdquo;.
              </p>
              <button
                onClick={() => { setSystemSearchQuery(''); setSystemSourceFilter('all'); }}
                className="text-[11px] text-cyan-400 hover:underline cursor-pointer"
              >
                Restablecer filtros
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
