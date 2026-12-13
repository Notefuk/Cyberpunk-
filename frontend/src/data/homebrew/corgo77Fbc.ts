// [Claude Code · 2026-12-12] v5.53.0 (plan 37): los 7 Full Body Conversions de los 2070s de Corgo's 77 Collection V3 (pp.82-83). Homebrew, no oficial.
// BODY, hidráulica y SP salen de sus piezas, como en Going Metal: Sigma 12, Omega 16, hidráulica 4/6/8 (pp.107-108),
// Heavy Subdermal Plating 13 y sin penalidad en un FBC (p.107). Nano-Plating SP 12 (Corgo p.73), Skin Weave 7 (Core).
import type { FbcBody } from '../goingMetalFbcData';

type Row = Omit<FbcBody, 'builtInCyberware' | 'install' | 'armorPenalty' | 'homebrew'>;

const BASE = ['Cyberarm x2', 'Cyberaudio Suite', 'Cyberleg x2', 'Cyberskull', 'Kiroshi MonoVision', 'Internal Linear Frame Sigma'];

const ROWS: Row[] = [
  {
    id: 'c77-fbc-kawakami', name: 'Arasaka ZSR-07 Kawakami', manufacturer: 'Arasaka', cost: 26700, costTier: 'Luxury',
    humanityLoss: '68 (20d6)', packageHlAverage: 68, bodyOverride: 12, statFloor: 0, baseArmorSp: 12,
    cyberwareNoHl: [...BASE, 'Neuroport'],
    cyberwareHl: ['Atomic Sensors', "Berserk (con BioDyne 'Berserker' OS)", 'Jump Booster x2', 'Low Light / Infrared / UV', 'Microrotors', 'Mantis Blade (con Spring Loaded) x2', 'Nano-Plating', 'Radar/Sonar Implant', 'Synaptic Accelerator'],
    specialRules: [], loreDescription: 'Verdugo de asuntos internos de Arasaka: rápido, sigiloso y con hojas en los dos brazos.', sourcePage: 82
  },
  {
    id: 'c77-fbc-kratos', name: 'Militech Kratos', manufacturer: 'Militech', cost: 23600, costTier: 'Luxury',
    humanityLoss: '61 ([2d6/2 round up] + 17d6)', packageHlAverage: 61, bodyOverride: 12, statFloor: 0, baseArmorSp: 14,
    cyberwareNoHl: [...BASE, 'Neuroport'],
    cyberwareHl: ['Anti-Dazzle', 'Audio Recorder', 'Heavy Subdermal Plating (con Para Bellum)', 'Hidden Holster', 'Low Light / Infrared / UV', 'Projectile Launch System', 'Popup Melee Weapon (con Electric Baton)', 'Self-ICE x2', 'Subdermal Grip', 'Targeting Scope', 'Titanium Bones', 'Voice Stress Analyzer'],
    specialRules: [], loreDescription: 'Versión más dura y menos contenida del Enforcer, para patrullar la calle.', sourcePage: 82
  },
  {
    id: 'c77-fbc-phoenix', name: 'Militech Phoenix Security Unit', manufacturer: 'Militech', cost: 97700, costTier: 'Super Luxury',
    humanityLoss: '74 ([2d6/2 round up] + 22d6)', packageHlAverage: 74, bodyOverride: 16, statFloor: 8, baseArmorSp: 14,
    cyberwareNoHl: ['Cyberaudio Suite', 'Cyberskull', 'Hausstock-W Arms', 'Internal Linear Frame Omega (con Bionic Joints)', 'Neuroport', 'Rocklin Augmentics Skydrivers', 'Xtremsight x2'],
    cyberwareHl: ['Anti-Dazzle x2', 'Combat Software (con Vulnerability Analytics)', 'FBC EMP Coating x2', 'Heavy Subdermal Plating (con +1 SP y RangeGuard)', 'Internal Hydraulics Upgrade (Perfected)', 'Low Light / Infrared / UV x2', 'Popup Ranged Weapon (con Militech Mk.31 HMG)', 'Popup Grenade Launcher (con +1 tiro)', 'Radar/Sonar Implant', 'Reinforced Cyberlimb Upgrade x2', "Sandevistan (con Militech 'Falcon' OS)", 'Self-ICE x2', 'Targeting Scope (con Vulnerability Analytics)'],
    specialRules: ['Al instalarlo por primera vez hacen falta 2 semanas de terapia intensiva. Ya están contadas en el precio y en la Humanity Loss.'],
    loreDescription: 'Segunda vida para un operador casi muerto de Militech, a cambio de servicio de por vida en seguridad interna.', sourcePage: 82
  },
  {
    id: 'c77-fbc-avalanche', name: 'Moore Technologies Avalanche', manufacturer: 'Moore Technologies', cost: 24000, costTier: 'Luxury',
    humanityLoss: '56 (17d6)', packageHlAverage: 56, bodyOverride: 10, statFloor: 6, baseArmorSp: 8,
    cyberwareNoHl: ['Cyberleg x2', 'Cyberskull', 'Discount Cyberaudio Suite', 'Kiroshi MonoVision', 'Neo-Soviet Cyberarm x2', 'Neuroport', 'Internal Linear Frame (BODY 10)'],
    cyberwareHl: ['Fortified Ankles x2', 'Internal Hydraulics Upgrade (Tuned)', 'Kerenzikov (con Kerenzikov Boost System)', 'Leeroy Ligament System x2', 'Scalar Hands x2', "Skate Foot (con Jenkins' Tendons) x2", 'Skin Weave (con Para Bellum)'],
    specialRules: ['Su Linear Frame da BODY 10, cuenta para HP y Death Save, y no se saca ni se cambia.', 'El +2 a MOVE del Leeroy Ligament System se suma a mano.'],
    loreDescription: 'Cuerpo para atletas: no es fuerte ni barato, pero corre más que nadie.', sourcePage: 83
  },
  {
    id: 'c77-fbc-galileo', name: 'Orbital Air Galileo', manufacturer: 'Orbital Air', cost: 23450, costTier: 'Luxury',
    humanityLoss: '61 ([2d6/2 round up] + 17d6)', packageHlAverage: 61, bodyOverride: 12, statFloor: 4, baseArmorSp: 0,
    cyberwareNoHl: [...BASE, 'Neuroport (con Feedback Circuit)'],
    cyberwareHl: ['Anti-Dazzle', 'Bodyweight Autoinjector', 'FBC EMP Coating', 'Hello Cutie Sparkle-Ize', 'Image Enhance', 'Internal Hydraulics Upgrade', 'Mechatronic Core', 'Prehensile Cyberfoot x2', 'Radar/Sonar Implant', 'Radio Communicator', 'Techscanner', 'Toolhand x2', 'Zero Gravity Thrusters x2'],
    specialRules: [], loreDescription: 'El favorito de los pilotos para viajes largos y naves de combate en el espacio.', sourcePage: 83
  },
  {
    id: 'c77-fbc-sage', name: 'Raven Microcybernetics Sage', manufacturer: 'Raven Microcybernetics', cost: 38250, costTier: 'Super Luxury',
    humanityLoss: '73 ([1d6/2 round up] + 21d6)', packageHlAverage: 73, bodyOverride: 12, statFloor: 0, baseArmorSp: 0,
    cyberwareNoHl: [...BASE, 'Neuroport', 'Neuroport Cyberdeck Port (con +1 lugar para Cyberdeck)'],
    cyberwareHl: ['Bioconductor', 'C-Link Socket', 'Cyberdeck Cyberarm Option x2', 'FBC Integrated Bodyweight Coating x3', 'Integrated Cyberdeck Upgrade x4', 'Integrated Netstation', 'Zetatech CyberConductor, Integrated', 'Memory Boost (con Speedy Gonzalvez)', 'RAM Upgrade x2', 'Scrambler / Descrambler', 'Self-ICE (con Firewall Port y Raven) x2'],
    specialRules: ['Al instalarlo por primera vez hacen falta 4 semanas de terapia intensiva. Ya están contadas en el precio y en la Humanity Loss.', 'El lugar extra para otro Cyberdeck no evita tener que cambiar de uno a otro.'],
    loreDescription: 'Cuerpo para netrunners de élite, muy caro y muy pesado para la mente.', sourcePage: 83
  },
  {
    id: 'c77-fbc-newman', name: 'Zetatech Newman', manufacturer: 'Zetatech', cost: 11800, costTier: 'Very Expensive',
    humanityLoss: '13 (4d6)', packageHlAverage: 13, bodyOverride: 12, statFloor: 0, baseArmorSp: 8,
    cyberwareNoHl: ['Cyberarm x2', 'Cyberaudio Suite', 'Cybereye x2', 'Cyberleg x2', 'Cyberskull', 'Internal Linear Frame Sigma', 'Neuroport'],
    cyberwareHl: ['Amplified Hearing', 'Self-ICE', 'Skin Weave (con +1 SP)'],
    specialRules: [], loreDescription: 'Conversión de entrada: liviana para la mente y poco apta para el combate. La eligen ricos y famosos.', sourcePage: 83
  }
];

export const CORGO77_FBC_BODIES: FbcBody[] = ROWS.map((b) => ({
  ...b, install: 'Hospital (Requires Biosystem)', armorPenalty: 0, homebrew: true, builtInCyberware: [...b.cyberwareNoHl, ...b.cyberwareHl]
}));
