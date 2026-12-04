import { SKILL_METADATA, type CharacterSheet, type CombatSkillKey } from '../../types/cyberpunk';
import { AUTOFIRE_RULES, AUTOFIRE_WARNING, WEAPON_SKILL_GUIDE, WEAPON_SKILLS_NOTE } from '../../data/creation/weaponSkillGuide';
import { weaponAttackLines } from '../../engine/weaponAttackLines';
import { nicknameKey } from '../../engine/itemNames';
import { useItemDisplayName } from './ItemNameButton';

/** Qué armas usan una skill, cuáles de las tuyas y las reglas de Autofire. Salió de StreetLabView. [Claude Code · 2026-12-04] */
export function WeaponSkillGuide({ char, skillKey }: { char: CharacterSheet; skillKey: CombatSkillKey }) {
  const itemName = useItemDisplayName();
  const guide = WEAPON_SKILL_GUIDE[SKILL_METADATA[skillKey].label];
  if (!guide) return null;
  return (
    <div className="font-sans text-[11px] space-y-1 border-t border-[#222638] pt-1.5">
      <p className="text-[#cbd5e1]">
        🎯 {guide.weaponsEs}{' '}
        <span className="font-mono-code text-[10px] text-[#64748b]">
          {guide.rollEs} · {guide.page}
        </span>
      </p>
      {(() => {
        const mine = (char.equippedWeapons ?? []).filter((w) => {
          const atk = weaponAttackLines(char, w);
          return skillKey === 'autofire' ? !!atk.burst : atk.skillKey === skillKey;
        });
        if (mine.length === 0) return skillKey === 'evasion' ? null : <p className="text-[10px] text-[#64748b]">Ninguna de tus armas usa esta skill.</p>;
        return (
          <ul className="text-[10px] font-mono-code text-[#10b981] space-y-0.5">
            {mine.map((w) => {
              const atk = weaponAttackLines(char, w);
              return (
                <li key={w.instanceId}>
                  {itemName(nicknameKey.weapon(w.instanceId), w.name)}: {skillKey === 'autofire' ? atk.burst : atk.single}
                </li>
              );
            })}
          </ul>
        );
      })()}
      {skillKey === 'autofire' && (
        <>
          <ul className="list-disc pl-4 text-[10px] text-[#cbd5e1] space-y-0.5">
            {AUTOFIRE_RULES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="text-[10px] text-[#f59e0b]">{AUTOFIRE_WARNING}</p>
        </>
      )}
      {skillKey !== 'evasion' && <p className="text-[10px] text-[#64748b]">{WEAPON_SKILLS_NOTE}</p>}
    </div>
  );
}
