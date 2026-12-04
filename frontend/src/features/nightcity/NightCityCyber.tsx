import { Plus } from 'lucide-react';
import type { CharacterSheet } from '../../types/cyberpunk';
import { calculateMaxHumanity } from '../../engine/characterEngine';
import { CyberwareIcon } from '../cyberware/CyberwareIcon';
import { HoloBody } from '../cyberware/HoloBody';
import { ZONE_CONFIGS, parseHumanityLoss, type AnatomicalZoneKey, type CyberwareItemData } from '../cyberware/ripperdocZones';
import { Fact, TopBar } from './ncParts';

const LEFT: AnatomicalZoneKey[] = ['neuralware', 'cyberoptics', 'cyberaudio', 'internal', 'external'];
const RIGHT: AnatomicalZoneKey[] = ['borgware', 'cyberarms', 'cyberlegs', 'fashionware'];
const NAMES: Record<AnatomicalZoneKey, string> = {
  neuralware: 'Neuralware', cyberoptics: 'Cyberoptics', cyberaudio: 'Cyberaudio', internal: 'Internal Body', external: 'External Body',
  borgware: 'Borgware', cyberarms: 'Cyberarms', cyberlegs: 'Cyberlegs', fashionware: 'Fashionware'
};

interface Props {
  char: CharacterSheet;
  /** Hasta dónde puede volver la Humanidad con terapia. */
  therapyMax: number;
  effectiveEmp: number;
  installedIn: (zone: AnatomicalZoneKey) => CyberwareItemData[];
  onInspect: (item: CyberwareItemData) => void;
  onInstall: (zone: AnatomicalZoneKey) => void;
  onHumanity: (amount: number) => void;
  onTherapy: (kind: 'standard' | 'extreme') => void;
}

/** Cyberware con el cuerpo en el medio, para la versión Night City. Los carteles de ver e instalar son los de siempre. [Claude Code · 2026-12-04] */
export function NightCityCyber({ char, therapyMax, effectiveEmp, installedIn, onInspect, onInstall, onHumanity, onTherapy }: Props) {
  const zone = (key: AnatomicalZoneKey) => {
    const items = installedIn(key);
    const max = ZONE_CONFIGS[key].maxSlots;
    const free = Math.max(0, max - items.length);
    return (
      <section key={key} className="nc-zone">
        <header>
          <h3>{NAMES[key]}</h3>
          <p>{items.length} de {max}</p>
        </header>
        <div className="nc-slots">
          {items.map((item, i) => (
            <button key={`${item.id}-${i}`} type="button" className="nc-slot" title={`${item.name} (−${parseHumanityLoss(item.humanityLoss, 'average').amount} HL)`} onClick={() => onInspect(item)}>
              <CyberwareIcon item={item} bare className="w-full h-12" />
              <span>{item.name}</span>
            </button>
          ))}
          {free > 0 && (
            <button type="button" className="nc-slot empty" title={`Instalar en ${NAMES[key]}`} onClick={() => onInstall(key)}>
              <Plus aria-hidden className="w-5 h-5" />
              <span>{free} {free === 1 ? 'libre' : 'libres'}</span>
            </button>
          )}
        </div>
      </section>
    );
  };
  const count = Object.fromEntries([...LEFT, ...RIGHT].map((k) => [k, installedIn(k).length])) as Record<AnatomicalZoneKey, number>;
  const maxHumanity = calculateMaxHumanity(char.stats.EMP);
  return (
    <div className="nc-cyber">
      <TopBar title="Cyberware">
        <Fact label="Humanidad">{char.currentHumanity ?? maxHumanity}<small>/{maxHumanity}</small></Fact>
        <Fact label="Tope con terapia">{therapyMax}</Fact>
        <Fact label="EMP efectiva">{effectiveEmp}<small>/{char.stats.EMP}</small></Fact>
        <Fact label="Instalados">{char.installedCyberwareIds.length}</Fact>
        <Fact label="SP cabeza / torso">{char.headArmor?.currentSp ?? 0} / {char.bodyArmor?.currentSp ?? 0}</Fact>
        <Fact label="€$">{(char.eurodollars ?? 0).toLocaleString('es-AR')}</Fact>
      </TopBar>
      <div className="nc-body-grid">
        <div className="nc-side left">{LEFT.map(zone)}</div>
        <div className="nc-body">
          {import.meta.env.DEV
            ? <img src="/local-night-city/cyber-body.png" alt="" />
            : <HoloBody hoveredZone={null} selectedZone={null} installedCountByZone={count} setHoveredZone={() => {}} setSelectedZone={(z) => z && onInstall(z)} />}
        </div>
        <div className="nc-side right">{RIGHT.map(zone)}</div>
      </div>
      <div className="nc-btns nc-hum">
        <span>Humanidad</span>
        <button type="button" className="nc-btn" aria-label="Restar 1 de Humanidad" onClick={() => onHumanity(-1)}>−1</button>
        <button type="button" className="nc-btn" aria-label="Sumar 1 de Humanidad" onClick={() => onHumanity(1)}>+1</button>
        <button type="button" className="nc-btn" title="1 semana, +2d6 HUM si el Medtech supera DV 15 (Core p.230)" onClick={() => onTherapy('standard')}>Terapia Standard (500 €$)</button>
        <button type="button" className="nc-btn" title="1 semana, +4d6 HUM si el Medtech supera DV 17 (Core p.230)" onClick={() => onTherapy('extreme')}>Terapia Extreme (1.000 €$)</button>
      </div>
    </div>
  );
}
