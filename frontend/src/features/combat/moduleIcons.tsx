import { Backpack, BadgeCheck, Bandage, Cpu, Crosshair, Dices, HandFist, Heart, Pill, Ruler, Shield, Sparkles, Zap, type LucideIcon } from 'lucide-react';
import type { HudModuleId } from './hudModules';

// Dibujo y color de cada módulo, iguales en la lista y en la tarjeta. Van en style y no en clases para que
// plugins/themeColors.ts no los cambie: son los mismos en los tres temas. [Claude Code · 2026-12-03]
const MODULE_ICONS: Record<HudModuleId, [LucideIcon, string]> = {
  inHand: [Crosshair, '#fb923c'],
  rangefinder: [Ruler, '#facc15'],
  martialArts: [HandFist, '#f87171'],
  telemetry: [Dices, '#2dd4bf'],
  vitals: [Heart, '#ef4444'],
  armor: [Shield, '#38bdf8'],
  injuries: [Bandage, '#fb7185'],
  cyberware: [Cpu, '#c084fc'],
  luck: [Sparkles, '#f59e0b'],
  arsenalBelt: [Backpack, '#a3e635'],
  consumables: [Pill, '#ec4899'],
  roleAbility: [BadgeCheck, '#818cf8'],
  quickhacks2077: [Zap, '#22d3ee']
};

export function ModuleIcon({ id, className = 'w-7 h-7' }: { id: HudModuleId; className?: string }) {
  const [Icon, color] = MODULE_ICONS[id];
  return (
    <span aria-hidden className={`shrink-0 inline-flex items-center justify-center rounded-sm border ${className}`} style={{ color, background: `${color}24`, borderColor: `${color}59` }}>
      <Icon className="w-[62%] h-[62%]" />
    </span>
  );
}
