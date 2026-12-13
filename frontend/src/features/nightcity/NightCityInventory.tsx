import { useRef, useState, type ReactNode } from 'react';
import { Boxes, Crosshair, Package, Pill, Shield, ShoppingCart, Terminal, Wrench, Zap, type LucideIcon } from 'lucide-react';
import { useCharacterStore } from '../../store/useCharacterStore';
import type { CharacterSheet, EquippedWeapon, InventoryItem } from '../../types/cyberpunk';
import { calculateWeaponAttackBreakdown } from '../../engine/characterEngine';
import { weaponAttackLines } from '../../engine/weaponAttackLines';
import { nicknameKey } from '../../engine/itemNames';
import { getWeaponClassAndRebuildInfo } from '../../data/weaponAndCyberwareTooltips';
import { TECH_MAKER_UPGRADE_OPTIONS, WEAPON_ATTACHMENTS_CATALOG, calculateWeaponSlotCapacity } from '../../data/weaponAttachmentsAndTechData';
import coreRulesPack from '../../data/core-rules.cprpack.json';
import { WeaponImage } from '../combat/WeaponImage';
import { armorIdFromName, GearImage } from '../compendium/GearImage';
import { ArmorRepairDialog, type ArmorRepairTarget } from '../sheet/ArmorRepairDialog';
import { CompendiumShopModal } from '../sheet/CompendiumShopModal';
import { ItemNameButton, useItemDisplayName } from '../sheet/ItemNameButton';
import { Fact, TopBar } from './ncParts';
import { HomebrewBadge } from '../../components/HomebrewBadge';
import { HOMEBREW_ARMOR } from '../../data/homebrew/corgo77Index';
import { isHomebrewId } from '../../data/homebrew/homebrewIds';

type Category = InventoryItem['category'];
type Tile = { id: string; cat: Category; name: string; nick: string; original: string; cost: number } & (
  | { kind: 'weapon'; weapon: EquippedWeapon }
  | { kind: 'armor'; slot: 'head' | 'body'; catalogId: string }
  | { kind: 'item'; item: InventoryItem }
);

const CATS: Array<[Category, string, LucideIcon]> = [
  ['weapons', 'Armas', Crosshair], ['armor', 'Armaduras', Shield], ['ammunition', 'Munición', Zap], ['attachments', 'Accesorios', Wrench],
  ['drugs', 'Drogas', Pill], ['programs', 'Programas', Terminal], ['gear', 'Equipo', Package], ['cyberware', 'Cyberware', Boxes]
];
const catOf = (c: Category) => CATS.find(([id]) => id === c) ?? CATS[6];

/** Categorías de precio del Core; el color las agrupa como las rarezas de 2077. */
const PRICES: Array<[number, string, string]> = [
  [10000, 'Super Luxury', 'r5'], [5000, 'Luxury', 'r5'], [1000, 'Very Expensive', 'r4'], [500, 'Expensive', 'r3'], [100, 'Premium', 'r3'],
  [50, 'Costly', 'r2'], [20, 'Everyday', 'r1'], [10, 'Cheap', 'r1'], [0, '', 'r1']
];
/** v5.52.0 (plan 37): sello de lo no oficial. [Claude Code · 2026-12-12] */
const isHomebrew = (t: Tile) => isHomebrewId(t.kind === 'weapon' ? t.weapon.id : t.kind === 'item' ? t.item.catalogId : t.catalogId);
const priceOf = (eb: number) => PRICES.find(([min]) => eb >= min) ?? PRICES[PRICES.length - 1];

const armorCost = (id: string) => [...(coreRulesPack.armor as { id: string; cost?: number }[]), ...HOMEBREW_ARMOR].find((a) => a.id === id)?.cost ?? 0;

export function NightCityInventory({ char, onOpenWorkshop }: { char: CharacterSheet; onOpenWorkshop: () => void }) {
  const reloadWeapon = useCharacterStore((s) => s.reloadWeapon);
  const toggleWeaponInHand = useCharacterStore((s) => s.toggleWeaponInHand);
  const unequipWeapon = useCharacterStore((s) => s.unequipWeapon);
  const updateQuantity = useCharacterStore((s) => s.updateInventoryQuantity);
  const displayName = useItemDisplayName();
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [selected, setSelected] = useState('');
  const [shop, setShop] = useState(false);
  const [repair, setRepair] = useState<ArmorRepairTarget | null>(null);
  const [msg, setMsg] = useState('');
  const cardRef = useRef<HTMLElement>(null);
  const select = (id: string) => {
    setSelected(id);
    // En pantallas angostas la tarjeta queda debajo de la cuadrícula: se baja hasta ella.
    if (window.matchMedia('(max-width: 900px)').matches) requestAnimationFrame(() => cardRef.current?.scrollIntoView({ block: 'start' }));
  };

  const armorIn = (slot: 'head' | 'body') => (slot === 'head' ? char.headArmor : char.bodyArmor);
  const tiles: Tile[] = [
    ...(char.equippedWeapons ?? []).map((w): Tile => {
      const nick = nicknameKey.weapon(w.instanceId);
      return { kind: 'weapon', id: w.instanceId, cat: 'weapons', nick, original: w.name, name: displayName(nick, w.name), cost: w.cost ?? 0, weapon: w };
    }),
    ...(['head', 'body'] as const).flatMap((slot): Tile[] => {
      const a = armorIn(slot);
      if (!a?.name || !a.maxSp) return [];
      const catalogId = armorIdFromName(a.name);
      const nick = nicknameKey.armor(slot);
      return [{ kind: 'armor', id: `armor-${slot}`, cat: 'armor', nick, original: a.name, name: displayName(nick, a.name), cost: armorCost(catalogId), slot, catalogId }];
    }),
    ...(char.inventory ?? []).map((item): Tile => {
      const nick = nicknameKey.inventory(item.id);
      return { kind: 'item', id: item.id, cat: item.category, nick, original: item.name, name: displayName(nick, item.name), cost: item.cost ?? 0, item };
    })
  ];
  const shown = cat === 'all' ? tiles : tiles.filter((t) => t.cat === cat);
  const current = shown.find((t) => t.id === selected) ?? shown[0];

  const art = (t: Tile, big = false): ReactNode => {
    const Icon = catOf(t.cat)[2];
    const fallback = <Icon aria-hidden className={big ? 'w-14 h-14' : 'w-8 h-8'} strokeWidth={1.3} />;
    const id = t.kind === 'weapon' ? t.weapon.id : t.kind === 'armor' ? t.catalogId : t.item.catalogId;
    return t.cat === 'weapons'
      ? <WeaponImage id={id} className="w-full h-full" fallback={fallback} />
      : <GearImage id={id} className="w-full h-full" fallback={fallback} />;
  };

  const weaponCard = (w: EquippedWeapon) => {
    const inHand = w.inHand ?? true;
    const atk = weaponAttackLines(char, w);
    const att = (w.installedAttachments ?? []).map((id) => WEAPON_ATTACHMENTS_CATALOG.find((a) => a.id === id)?.name).filter(Boolean);
    const info = getWeaponClassAndRebuildInfo(w);
    const slots = calculateWeaponSlotCapacity(w);
    const upgrades = [
      w.techUpgrade && w.techUpgrade !== 'none' ? TECH_MAKER_UPGRADE_OPTIONS.find((o) => o.id === w.techUpgrade)?.label ?? w.techUpgrade : '',
      ...(char.inventedUpgrades ?? []).filter((u) => u.weaponInstanceId === w.instanceId).map((u) => u.name)
    ].filter(Boolean);
    return (
      <>
        <div className="nc-seg">
          <button type="button" aria-pressed={inHand} onClick={() => !inHand && toggleWeaponInHand(w.instanceId)}>En mano</button>
          <button type="button" aria-pressed={!inHand} onClick={() => inHand && toggleWeaponInHand(w.instanceId)}>Encima</button>
        </div>
        <dl>
          <div title={info.weaponClassTooltip}><dt>Clase</dt><dd>{info.weaponClass}</dd></div>
          {info.rebuildBadge && <div title={info.rebuildTooltip}><dt>Tipo</dt><dd>{info.rebuildBadge}</dd></div>}
          <div><dt>Skill</dt><dd>{info.skillDisplayName}</dd></div>
          <div><dt>Daño</dt><dd>{w.damage}</dd></div>
          <div><dt>ROF</dt><dd>{w.rof}</dd></div>
          <div><dt>Base de ataque</dt><dd>{calculateWeaponAttackBreakdown(char, w).netBase}</dd></div>
          {w.type === 'Ranged' && <div><dt>Balas</dt><dd>{w.currentMag}/{w.standardMag}</dd></div>}
          {w.type === 'Ranged' && <div><dt>Munición</dt><dd>{w.ammoType || 'Basic'}</dd></div>}
          <div><dt>Ranuras</dt><dd>{slots.usedSlots}/{slots.maxSlots}</dd></div>
          {upgrades.length > 0 && <div><dt>Mejoras</dt><dd>{upgrades.join(', ')}</dd></div>}
          {att.length > 0 && <div><dt>Accesorios</dt><dd>{att.join(', ')}</dd></div>}
        </dl>
        {atk.single && <p>{atk.single}</p>}
        {atk.burst && <p>{atk.burst}</p>}
        {w.notes && <p className="nc-dim">{w.notes}</p>}
        <div className="nc-btns">
          {w.type === 'Ranged' && <button type="button" className="nc-btn" onClick={() => reloadWeapon(w.instanceId)}>Recargar</button>}
          <button type="button" className="nc-btn" onClick={onOpenWorkshop}>Accesorios y taller</button>
          <button type="button" className="nc-btn danger" onClick={() => unequipWeapon(w.instanceId)}>Desequipar</button>
        </div>
      </>
    );
  };

  const armorCard = (slot: 'head' | 'body') => {
    const armor = armorIn(slot);
    return (
      <>
        <dl>
          <div><dt>Lugar</dt><dd>{slot === 'head' ? 'Cabeza' : 'Torso'}</dd></div>
          <div><dt>SP</dt><dd>{armor.currentSp}/{armor.maxSp}</dd></div>
          {armor.penalty ? <div><dt>Penalizador</dt><dd>−{Math.abs(armor.penalty)} REF, DEX y MOVE</dd></div> : null}
        </dl>
        <span className="nc-meter"><i style={{ width: `${Math.round((100 * armor.currentSp) / armor.maxSp)}%` }} /></span>
        <div className="nc-btns">
          <button type="button" className="nc-btn" onClick={() => setRepair(slot)}>Reparar</button>
          <button type="button" className="nc-btn" onClick={onOpenWorkshop}>Mejora Tech</button>
        </div>
      </>
    );
  };

  const itemCard = (item: InventoryItem) => {
    const step = item.category === 'ammunition' ? 10 : 1;
    return (
      <>
        <dl><div><dt>Cantidad</dt><dd>{item.quantity}</dd></div></dl>
        {item.details && <p>{item.details}</p>}
        <div className="nc-btns">
          <button type="button" className="nc-btn" aria-label={`Restar ${step}`} onClick={() => updateQuantity(item.id, -step)}>−{step}</button>
          <button type="button" className="nc-btn" aria-label={`Sumar ${step}`} onClick={() => updateQuantity(item.id, step)}>+{step}</button>
          <button type="button" className="nc-btn danger" onClick={() => updateQuantity(item.id, -item.quantity)}>Eliminar</button>
        </div>
      </>
    );
  };

  return (
    <>
      {shop && <CompendiumShopModal initialCategory={cat === 'all' ? 'all' : cat} onClose={() => setShop(false)} />}
      {repair && <ArmorRepairDialog target={repair} onClose={() => setRepair(null)} onDone={setMsg} />}
      <TopBar title="Inventario">
        <Fact label="€$">{(char.eurodollars ?? 0).toLocaleString('es-AR')}</Fact>
        <Fact label="Objetos">{tiles.length}</Fact>
        <button type="button" className="nc-btn nc-right" onClick={() => setShop(true)}><ShoppingCart aria-hidden className="w-4 h-4" /> Comprar o añadir</button>
      </TopBar>
      {msg && <p role="status" className="nc-ok">{msg}</p>}
      <div className="nc-filters">
        <button type="button" aria-pressed={cat === 'all'} onClick={() => setCat('all')}><Boxes aria-hidden />Todo<small>{tiles.length}</small></button>
        {CATS.map(([id, label, Icon]) => {
          const n = tiles.filter((t) => t.cat === id).length;
          return n > 0 && <button key={id} type="button" aria-pressed={cat === id} onClick={() => setCat(id)}><Icon aria-hidden />{label}<small>{n}</small></button>;
        })}
      </div>
      <div className="nc-inv">
        <div className="nc-grid">
          {shown.map((t) => (
            <button
              key={t.id}
              type="button"
              title={t.name}
              aria-pressed={t.id === current?.id}
              onClick={() => select(t.id)}
              className={`nc-tile ${priceOf(t.cost)[2]} ${t.cat === 'weapons' ? 'wide' : ''}`}
            >
              <span className="nc-tile-art">{art(t)}</span>
              <span className="nc-tile-name">{isHomebrew(t) && <HomebrewBadge short />} {t.name}</span>
              {t.kind === 'item' && t.item.quantity !== 1 && <span className="nc-qty">{t.item.quantity}</span>}
              {t.kind === 'weapon' && t.weapon.type === 'Ranged' && <span className="nc-qty">{t.weapon.currentMag}/{t.weapon.standardMag}</span>}
              {t.kind === 'armor' && <span className="nc-qty">{t.slot === 'head' ? 'Cabeza' : 'Torso'} {armorIn(t.slot).currentSp}</span>}
              {(t.kind === 'armor' || (t.kind === 'weapon' && (t.weapon.inHand ?? true))) && <i className="nc-diamond" title={t.kind === 'armor' ? 'Puesta' : 'En mano'} />}
            </button>
          ))}
          {!shown.length && <p className="nc-empty">Mochila vacía. Tocá "Comprar o añadir".</p>}
        </div>
        {current && (
          <article ref={cardRef} className={`nc-card ${priceOf(current.cost)[2]}`}>
            <header>
              <h3>{current.name} <ItemNameButton nickKey={current.nick} original={current.original} /></h3>
              <p>{catOf(current.cat)[1]} <b>{priceOf(current.cost)[1]}</b> {isHomebrew(current) && <HomebrewBadge />}</p>
            </header>
            <div className="nc-card-art">{art(current, true)}</div>
            {current.kind === 'weapon' ? weaponCard(current.weapon) : current.kind === 'armor' ? armorCard(current.slot) : itemCard(current.item)}
            {current.cost > 0 && <p className="nc-price">Precio <b>{current.cost.toLocaleString('es-AR')} €$</b></p>}
          </article>
        )}
      </div>
    </>
  );
}
