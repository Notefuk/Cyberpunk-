import { useEffect, useState } from 'react';
import { useCharacterStore } from '../../store/useCharacterStore';
import { FocusPanel } from '../sheet/FocusPanel';
import { StreetLabView, type SheetPanel } from '../sheet/StreetLabView';
import { NightCityCharacter } from './NightCityCharacter';
import { NightCityInventory } from './NightCityInventory';
import './nightcity.css';

type Tab = 'character' | 'items' | 'header' | Exclude<SheetPanel, 'inventory'>;

const TABS: Array<[Tab, string]> = [
  ['character', 'Personaje'], ['items', 'Inventario'], ['roleAbility', 'Rol'], ['combat', 'Taller'], ['wallet', 'Billetera'],
  ['bio', 'Bio y deuda'], ['dojo', 'Dojo'], ['restingRepair', 'Descanso'], ['header', 'Archivo']
];

/**
 * Ficha al estilo del módulo Night City UI de Foundry. Solo cambia cómo se ve: usa la misma ficha guardada y las mismas reglas.
 * Personaje e Inventario son nuevos; las demás pestañas son los mismos paneles de la ficha clásica con los
 * colores y la letra de esta (nightcity.css y plugins/themeColors.ts), así no se pierde ningún dato ni botón. [Claude Code · 2026-12-04]
 */
export function NightCitySheet() {
  const char = useCharacterStore((s) => s.getActiveCharacter());
  const [tab, setTab] = useState<Tab>('character');
  // Los carteles se dibujan fuera de la ficha, al final de la página: esta marca les da los mismos colores.
  useEffect(() => {
    document.body.dataset.nc = '1';
    return () => { delete document.body.dataset.nc; };
  }, []);
  if (!char) return null;
  return (
    <div className="nc">
      <nav aria-label="Partes de la ficha" className="nc-tabs">
        {TABS.map(([id, label]) => <button key={id} type="button" aria-current={tab === id ? 'page' : undefined} onClick={(e) => { setTab(id); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' }); }}>{label}</button>)}
      </nav>
      {tab === 'character' && <><NightCityCharacter key={char.id} char={char} /><div className="sheet-root"><FocusPanel character={char} /></div></>}
      {tab === 'items' && <NightCityInventory key={char.id} char={char} onOpenWorkshop={() => setTab('combat')} />}
      {tab !== 'character' && tab !== 'items' && <StreetLabView key={tab} part={tab} />}
    </div>
  );
}
