import { useMemo, useState } from 'react';
import { useCharacterStore } from '../../store/useCharacterStore';
import { useGmModeStore } from '../../store/gmModeStore';
import { SKILL_METADATA, type CharacterSheet, type CombatSkillKey, type StatKey } from '../../types/cyberpunk';
import { STAT_TOOLTIPS } from '../../data/characterCreationData';
import { statInsights } from '../../engine/statInsights';
import { ipCostSkillLevel } from '../../engine/roleRules';
import { calculateMaxHp, calculateMaxHumanity, calculateSeriouslyWoundedThreshold, getEffectiveBody } from '../../engine/characterEngine';
import { generalSkillRows } from '../sheet/OtherSkillsPanel';
import { StatGuide } from '../creator/steps/StatGuide';
import { RemovedItemsNotice } from '../sheet/RemovedItemsNotice';
import { WeaponSkillGuide } from '../sheet/WeaponSkillGuide';
import { InjuryPenaltyReminder } from '../sheet/InjuryPenaltyReminder';
import { sheetStatPenalty, sheetStatValue } from '../sheet/sheetStats';
import { BaseBar, Fact, StatIcon, TopBar } from './ncParts';

const STATS: StatKey[] = ['INT', 'REF', 'DEX', 'TECH', 'COOL', 'WILL', 'LUCK', 'MOVE', 'BODY', 'EMP'];
/** Dos columnas fijas, para que abrir una skill no mueva los grupos de lugar. */
const COLUMNS: StatKey[][] = [['REF', 'DEX', 'INT'], ['TECH', 'COOL', 'WILL', 'EMP', 'BODY', 'LUCK', 'MOVE']];

interface SkillRow {
  key: string;
  name: string;
  stat: StatKey;
  level: number;
  x2: boolean;
  combat: boolean;
  books: string[];
  fromRole?: string;
}

function skillRows(char: CharacterSheet): SkillRow[] {
  const combat = (Object.keys(SKILL_METADATA) as CombatSkillKey[]).map((key) => {
    const m = SKILL_METADATA[key];
    return { key, name: m.label, stat: m.stat, level: char.skills?.[key] ?? 0, x2: !!m.isDoubleCost, combat: true, books: [] };
  });
  const general = generalSkillRows(char.generalSkills).map((r) => ({
    key: r.key, name: r.name, stat: r.stat ?? ('INT' as StatKey), level: char.generalSkills?.[r.key] ?? 0, x2: r.x2, combat: false, books: r.books, fromRole: r.fromRole
  }));
  return [...combat, ...general].sort((a, b) => a.name.localeCompare(b.name));
}

export function NightCityCharacter({ char }: { char: CharacterSheet }) {
  const updateStat = useCharacterStore((s) => s.updateStat);
  const updateSkill = useCharacterStore((s) => s.updateSkill);
  const setGeneralSkill = useCharacterStore((s) => s.setGeneralSkill);
  const raiseSkillWithIp = useCharacterStore((s) => s.raiseSkillWithIp);
  const raiseGeneralSkillWithIp = useCharacterStore((s) => s.raiseGeneralSkillWithIp);
  const toggleFavoriteSkill = useCharacterStore((s) => s.toggleFavoriteSkill);
  const gm = useGmModeStore((s) => s.gmFreeEdit);
  const [openStat, setOpenStat] = useState<StatKey | null>(null);
  const [openSkill, setOpenSkill] = useState('');
  const [show, setShow] = useState<'all' | 'mine' | 'fav'>('all');
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState<{ success: boolean; message: string } | null>(null);

  const rows = useMemo(() => skillRows(char), [char]);
  const favs = char.favoriteSkills ?? [];
  const q = search.trim().toLowerCase();
  const visible = rows.filter((r) =>
    (!q || r.name.toLowerCase().includes(q)) && (show === 'all' || (show === 'mine' ? r.level > 0 : favs.includes(r.key))));

  const body = getEffectiveBody(char);
  const maxHp = calculateMaxHp(body, char.stats.WILL);
  const maxHum = calculateMaxHumanity(char.stats.EMP);
  const deathPen = (char.activeInjuries ?? []).reduce((n, i) => n + (i.isTreated ? 0 : i.modifiers?.bonusDeathSavePenalty ?? 0), 0);

  const raise = (r: SkillRow) => {
    if (gm) {
      if (r.combat) updateSkill(r.key as CombatSkillKey, r.level + 1);
      else setGeneralSkill(r.key, r.level + 1);
      return;
    }
    setMsg(r.combat ? raiseSkillWithIp(r.key as CombatSkillKey) : raiseGeneralSkillWithIp(r.key, r.x2, r.name));
  };
  const lower = (r: SkillRow) => {
    if (r.combat) updateSkill(r.key as CombatSkillKey, r.level - 1);
    else setGeneralSkill(r.key, r.level - 1);
  };

  const skill = (r: SkillRow) => {
    const id = `${r.combat}-${r.key}`;
    const open = openSkill === id;
    const fav = favs.includes(r.key);
    const stat = char.stats[r.stat];
    return (
      <div key={id} className={`nc-skill ${r.level ? '' : 'zero'}`}>
        <button type="button" aria-expanded={open} className="nc-skill-row" onClick={() => { setOpenSkill(open ? '' : id); setMsg(null); }}>
          <span className="nc-skill-name">{fav && <span className="nc-fav">★ </span>}{r.name}{r.x2 && <small> x2</small>}</span>
          <BaseBar stat={stat} level={r.level} />
          <span className="nc-lvl"><span className="sr-only">Nivel </span>{r.level}</span>
          <b className="nc-num"><span className="sr-only">Base </span>{stat + r.level}</b>
        </button>
        {open && (
          <div className="nc-detail">
            {r.combat && <p>{SKILL_METADATA[r.key as CombatSkillKey].summary}</p>}
            {r.combat && <p className="nc-dim">{SKILL_METADATA[r.key as CombatSkillKey].examples.map((e) => `${e.label}: ${e.dv}`).join(' · ')}</p>}
            {r.combat && <div className="sheet-root"><WeaponSkillGuide char={char} skillKey={r.key as CombatSkillKey} /></div>}
            {r.books.length > 0 && <p className="nc-dim">{r.books.join(', ')}</p>}
            {r.fromRole && <p className="nc-dim">Sube con {r.fromRole}.</p>}
            <p>{r.stat} {stat} + nivel {r.level} = base {stat + r.level}</p>
            <div className="nc-btns">
              {gm && <button type="button" className="nc-btn" disabled={r.level <= 0 || !!r.fromRole} onClick={() => lower(r)}>Bajar 1</button>}
              <button type="button" className="nc-btn" disabled={r.level >= 10 || !!r.fromRole} onClick={() => raise(r)}>
                {gm || r.level >= 10 ? 'Subir 1' : `Subir a ${r.level + 1} (${ipCostSkillLevel(r.level + 1, r.x2)} IP)`}
              </button>
              <button type="button" className="nc-btn" aria-pressed={fav} onClick={() => toggleFavoriteSkill(r.key)}>{fav ? '★ Favorita' : '☆ Favorita'}</button>
            </div>
            {msg && <p role="status" className={msg.success ? 'nc-ok' : 'nc-warn'}>{msg.message}</p>}
          </div>
        )}
      </div>
    );
  };

  const group = (stat: StatKey) => {
    const list = visible.filter((r) => r.stat === stat);
    if (!list.length) return null;
    return (
      <section key={stat} className="nc-group">
        <header>
          <StatIcon stat={stat} className="w-6 h-6" />
          <h3>{STAT_TOOLTIPS[stat].spanishName} <small>{stat}</small></h3>
          <b className="nc-num">{char.stats[stat]}</b>
        </header>
        {list.map(skill)}
      </section>
    );
  };

  return (
    <>
      <TopBar title={char.handle}>
        <Fact label={char.role}>{char.roleRank}</Fact>
        <Fact label="HP" title={`Herida grave con menos de ${calculateSeriouslyWoundedThreshold(maxHp)} HP`}>{char.currentHp}<small>/{maxHp}</small></Fact>
        <Fact label="Humanidad">{char.currentHumanity ?? maxHum}<small>/{maxHum}</small></Fact>
        <Fact label="Death Save">{body}{deathPen > 0 && <small> (+{deathPen} a la tirada)</small>}</Fact>
        <Fact label="IP">{char.improvementPoints ?? 0}</Fact>
      </TopBar>

      <div className="nc-stats">
        {STATS.map((stat) => {
          const pen = sheetStatPenalty(char, stat);
          const value = sheetStatValue(char, stat);
          return (
            <button key={stat} type="button" aria-expanded={openStat === stat} aria-label={`${stat} ${value}`} className="nc-stat" onClick={() => setOpenStat(openStat === stat ? null : stat)}>
              <StatIcon stat={stat} className="w-10 h-10" />
              <b className="nc-num">{value}</b>
              <span>{stat}{pen > 0 && <em> −{pen}</em>}</span>
            </button>
          );
        })}
      </div>
      {openStat && (
        <div className="nc-detail nc-stat-detail" role="region" aria-label={`Qué hace ${openStat}`}>
          <h3>{STAT_TOOLTIPS[openStat].spanishName} ({openStat})</h3>
          <p>{STAT_TOOLTIPS[openStat].beginnerExplanation || STAT_TOOLTIPS[openStat].shortSummary}</p>
          <ul>{statInsights(char)[openStat].map((l) => <li key={l}>{l}</li>)}</ul>
          {STAT_TOOLTIPS[openStat].dependentSkills.length > 0 && <p className="nc-dim">Skills que usa: {STAT_TOOLTIPS[openStat].dependentSkills.join(', ')}</p>}
          <p className="nc-dim">{STAT_TOOLTIPS[openStat].source.book} p.{STAT_TOOLTIPS[openStat].source.page}</p>
          <div className="nc-btns">
            <button type="button" className="nc-btn" onClick={() => updateStat(openStat, sheetStatValue(char, openStat) - 1)}>Bajar 1</button>
            <button type="button" className="nc-btn" onClick={() => updateStat(openStat, sheetStatValue(char, openStat) + 1)}>Subir 1</button>
            <button type="button" className="nc-btn" onClick={() => setOpenStat(null)}>Cerrar</button>
          </div>
        </div>
      )}

      <div className="nc-vitals">
        <span>HP máximo <b>{maxHp}</b> <small>(10 + 5 × ((BODY {body} + WILL {char.stats.WILL}) / 2, para arriba))</small></span>
        <span>Herida grave (−2) <b>con menos de {calculateSeriouslyWoundedThreshold(maxHp)} HP</b></span>
      </div>
      <details className="nc-guide sheet-root">
        <summary>¿Qué hace cada STAT?</summary>
        <StatGuide values={char.stats} />
      </details>
      <div className="sheet-root">
        <RemovedItemsNotice sheet={char} />
        <InjuryPenaltyReminder injuries={char.activeInjuries} compact />
      </div>
      <div className="nc-tools">
        {([['all', 'Todas'], ['mine', 'Las que tengo'], ['fav', '★ Favoritas']] as const).map(([id, label]) => (
          <button key={id} type="button" aria-pressed={show === id} className="nc-btn" onClick={() => setShow(id)}>{label}</button>
        ))}
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar skill" aria-label="Buscar skill" />
        <span className="nc-legend"><i className="st" />STAT <i className="lv" />Nivel</span>
      </div>
      <div className="nc-cols">{COLUMNS.map((col) => <div key={col[0]}>{col.map(group)}</div>)}</div>
      {!visible.length && <p className="nc-empty">{show === 'fav' && !favs.length ? 'Todavía no marcaste favoritas: tocá una skill y después ☆.' : 'No hay skills con ese filtro.'}</p>}
    </>
  );
}
