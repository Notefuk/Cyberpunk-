import { useState } from 'react';
import { LOCAL_ART, localArtUrl } from '../../components/localArt';
import { homebrewArt } from '../../components/homebrewArt';
import {
  Activity, Antenna, AudioLines, Axe, BadgeCheck, Bed, BicepsFlexed, Bone, Brain, Bug, Camera, Cat, CircuitBoard, Cookie, Cpu, Crosshair, Crown, Dog,
  Droplets, Dumbbell, Ear, Eye, FastForward, Film, Fingerprint, Fish, Flame, Flashlight, Footprints, Gauge, Gem, Glasses, Grip, Hammer, Hand, Heart,
  HeartPulse, KeyRound, Keyboard, Languages, Laptop, Leaf, MemoryStick, Mic, Microscope, Mountain, Music, Package, Palette, PawPrint, Pen,
  PersonStanding, Pill, Plug, Projector, Rabbit, Radar, Radiation, Radio, Rat, Rocket, Save, ScanEye, ScanFace, ScanLine, Scissors, Shield, ShieldHalf,
  Skull, Slice, Smile, Snail, Sparkles, SprayCan, Sword, Swords, Syringe, Target, Thermometer, Timer, Tv, Utensils, VenetianMask, Volume2, Wand, Watch,
  Waves, Wind, Worm, Wrench, Zap, ZoomIn, type LucideIcon
} from 'lucide-react';

interface CyberwareLike { id: string; name: string; type?: string }

// Primera regla que coincide con el nombre. Las específicas van antes que las generales. [Claude Code · 2026-12-03]
const BY_NAME: Array<[RegExp, LucideIcon]> = [
  // Armas y manos
  [/mantis/i, Swords], [/gorilla|muscle|jazzler/i, BicepsFlexed], [/monowire/i, Waves], [/projectile launch|grenade/i, Rocket],
  [/popup melee|slice/i, Sword], [/chainripp/i, Axe], [/ripper|wolver|scratcher/i, Slice], [/big knucks/i, Hammer],
  [/shotgun|ranged weapon|one shot|holster/i, Crosshair], [/dartgun/i, Target], [/popup shield|optishield/i, ShieldHalf],
  [/net launcher|grapple/i, Grip], [/gas jet|arc-thrower|firebreather|lighter/i, Flame], [/flashbulb|flashlight/i, Flashlight],
  [/shredder|scissor|wirecutter/i, Scissors], [/bullet storage|pocket|chipware compartment/i, Package], [/lockpick/i, KeyRound],
  [/ballpoint/i, Pen], [/spray paint/i, SprayCan], [/squirt/i, Droplets], [/laser pointer/i, Target], [/airhypo|autoinjector/i, Syringe],
  [/kibblewarmer/i, Utensils], [/cyberpillow/i, Bed], [/watch-man/i, Watch], [/holo projector/i, Projector], [/tool hand|waldo/i, Wrench],
  [/subdermal grip|smart ?link/i, Fingerprint],
  // Cerebro y velocidad
  [/kerenzikov/i, Timer], [/sandevistan/i, FastForward], [/berserk/i, Zap], [/reflex co-processor|racerbracer/i, Gauge],
  [/self-ice/i, Shield], [/ex-disk/i, Save], [/cyberdeck port|interface plugs|cyberconductor/i, Plug], [/cyberdeck|paraline/i, Keyboard],
  [/neural link|neuroport/i, Brain], [/braindance/i, Film], [/translation/i, Languages], [/skill chip|chipware socket/i, Cpu],
  [/memory/i, MemoryStick], [/chemical analyzer/i, Microscope], [/pain editor/i, HeartPulse], [/olfactory|nasal/i, Wind], [/tactile/i, Hand],
  [/deathtrance/i, Skull], [/poser/i, VenetianMask],
  // Ojos
  [/low light|infrared/i, Thermometer], [/teleoptics/i, ZoomIn], [/microoptics/i, Microscope], [/microvideo|shoulder cam/i, Camera],
  [/targeting scope/i, Crosshair], [/radiation/i, Radiation], [/chyron/i, Tv], [/virtuality|anti-dazzle/i, Glasses], [/image enhance/i, ScanEye],
  [/color shift|mood eye|shift tacts/i, Palette], [/multioptic|bug eye|monovision/i, ScanEye], [/vidscreen/i, Tv],
  // Oído y sensores
  [/voice stress/i, AudioLines], [/audiovox/i, Music], [/bug detector/i, Bug], [/tracer/i, Antenna], [/radar|sonar|sensor array/i, Radar],
  [/radio|scrambler/i, Radio], [/amplified|level damper/i, Volume2], [/recorder|microphone/i, Mic], [/internal agent/i, Laptop],
  [/medscanner|techscanner|cyberscanner/i, ScanLine],
  // Piernas
  [/jump booster|skydriver/i, Rocket], [/foot|cyberleg/i, Footprints],
  // Cuerpo
  [/gills/i, Fish], [/air supply/i, Wind], [/antibod|toxin|contraceptive/i, Pill], [/nanomatrix|health monitor|biomonitor/i, Activity],
  [/cybersnake|neutongue/i, Worm], [/vampyres|combat jaw/i, Smile], [/combat tail/i, PawPrint], [/appetite/i, Cookie], [/sexual/i, Heart],
  [/spine|bone|jointed/i, Bone], [/faceplate/i, ScanFace], [/chameleon/i, Snail],
  [/hardened|reinforced|emp threading/i, CircuitBoard], [/skin ?weave|fleshweave|subdermal armor/i, Shield],
  [/linear frame/i, Dumbbell], [/shoulder mount/i, PersonStanding],
  // Moda y bioexóticos
  [/tattoo|skinwatch|chemskin|techhair/i, Sparkles], [/kill display/i, Skull], [/nails/i, Gem], [/superchrome/i, Gem], [/covering/i, Palette],
  [/rodentia/i, Rat], [/katnip|bigkatt/i, Cat], [/lagoform/i, Rabbit], [/lupaform/i, Dog], [/ursaform/i, PawPrint], [/serpentize/i, Worm],
  [/aquaform|merish/i, Fish], [/bughouse/i, Bug], [/demonique|draconic/i, Flame], [/neuhuman/i, PersonStanding], [/dwarvish/i, Hammer],
  [/elvish/i, Leaf], [/ogrish/i, Mountain], [/orcish/i, Axe], [/fantaform/i, Wand], [/sponsored/i, BadgeCheck]
];

// Por familia: color, y dibujo si ningún nombre coincidió. Colores en style, para que plugins/themeColors.ts no los cambie.
const BY_TYPE: Array<[RegExp, LucideIcon, string]> = [
  [/neural/i, Brain, '#38bdf8'], [/optic/i, Eye, '#22d3ee'], [/audio/i, Ear, '#c084fc'], [/internal/i, HeartPulse, '#fb7185'],
  [/external/i, Shield, '#2dd4bf'], [/limb|arm/i, Hand, '#fb923c'], [/borg/i, Dumbbell, '#ef4444'], [/fashion/i, Sparkles, '#f472b6'],
  [/bioexotic|fantaform/i, Crown, '#a3e635']
];

/** Ícono del juego o dibujo del libro (`RED-…`) de cada pieza, o de una muy parecida. Los archivos no están en el repo. */
const GAME_ICONS: Record<string, string> = {
  'cw-cemk-mantis-blades': 'MantisBlades',
  'cw-cemk-gorilla-arms': 'StrongArms',
  'cw-cemk-monowire': 'NanoWires',
  'cw-cemk-projectile-launch-system': 'ProjectileLauncher',
  'cw-cemk-self-ice': 'SelfIce',
  'cw-cemk-ex-disk': 'ExDisk',
  'cw-cemk-berserk': 'BerserkC2',
  'cw-cemk-davids-sandevistan': 'SandevistanApogee',
  sandevistan: 'SandevistanC1',
  kerenzikov: 'Kerenzikov',
  'cw-cemk-paraline-deck': 'MilitechParaline',
  'cyberdeck-arm': 'RavenMicrocyber',
  'cw-cemk-kiroshi': 'KiroshiOptics',
  'cw-cemk-maven-optic': 'KiroshiOpticsCombined',
  cybereye: 'KiroshiOpticsSensor',
  'cw-cemk-smartlink': 'SmartLink',
  'subdermal-grip': 'PowerGrip',
  biomonitor: 'Biomonitor',
  'memory-chip-cyber': 'MemoryBoost',
  'reflex-co-processor': 'ReflexRecorder',
  'pain-editor': 'PainReductor',
  'grafted-muscle-bone-lace': 'BoneMarrowCells',
  'cw-cemk-grafted-muscle': 'BoneMarrowCells',
  'subdermal-armor': 'BoringPlating',
  'skin-weave': 'NanoTechPlates',
  'ir5-fbc-chameleon-coating': 'OpticalCamo',
  'jump-booster': 'BoostedTendons',
  'ir5-sycust-cyberspine': 'Endoskeleton',
  'trauma-nanomatrix': 'SuddenAid',
  // Parecidos: en 2077 no hay una pieza igual.
  'neuralware-processor': 'MechatronicCore',
  'cw-cemk-neuroport': 'SubdermalCoProcessor',
  'chipware-socket': 'RamUpgrade',
  'budget-chipware-socket': 'TimeBank',
  'interface-plugs': 'DischargeConnector',
  'tactile-boost': 'NeoFiber',
  'explicit-memory-stimulator': 'NeuroMatrix',
  'cw-cemk-cyberdeck-port': 'TetratronicRippler',
  'integrated-cyberdeck-upgrade': 'BiotechSigma',
  'low-light-infrared-uv': 'KiroshiOpticsWallhack',
  teleoptics: 'KiroshiOpticsPiercing',
  'image-enhance': 'VisualCortexSupport',
  'enhanced-antibodies': 'ViralVenom',
  'toxin-binders': 'BloodDepleter',
  'bodyweight-autoinjector': 'TyrosineInjector',
  racerbracer: 'ShockAbsorber',
  'independent-air-supply': 'BloodPump',
  'light-tattoo': 'YakuzaTattoo',
  'cw-cemk-fashion-upgrades': 'CasiusTattoo',
  'emp-threading': 'ElectroshockMechanism',
  cyberarm: 'BionicJoints',
  cyberleg: 'ReinforcedMuscles',
  'grip-foot': 'CatPaws',
  'ir5-rocklin-augmentics-skydrivers': 'IconicJenkinsTendons',
  'linear-frame-sigma': 'CompilingSkeleton',
  'linear-frame-beta': 'RapidMuscleNurish',
  'linear-frame-fuma-kotaro': 'T1000',
  'hardened-shielding': 'WeirdTankyPlating',
  'borgware-hardened-shielding': 'PlatingGlitch',
  'internal-body-cyberware-hardened-shielding': 'CogitoFrame',
  'ir5-quick-change-faceplate-mount': 'MaskCW',
  // [Claude Code · 2026-12-04] Objetos, armas y quickhacks de 2077 que muestran lo mismo que hace la pieza.
  'slice-n-dice': 'NanoWires',
  techhair: 'WraithsJunkItem3',
  skinwatch: 'MilitechJunkItem3',
  'kill-display': 'MaelstromJunkItem1',
  'midnight-lady': 'MoxiesJunkItem1',
  cyberpillow: 'GenericRichJunkItem3',
  'pursuit-security-inc-personal-shredder': 'GenericCorporationJunkItem4',
  'personalpak-kibblewarmer': 'CyberwareCapacityBooster',
  'appetite-controller': 'StaminaRegenBooster',
  neutongue: 'OilDispenser',
  'skill-chip': 'TechnicalSkill-Skillbook',
  'gq-translation-chip': 'IntelligenceSkill-Skillbook',
  'ir5-chipware-compartment': 'GenericProgram',
  'olfactory-boost': 'GenericJunkItem16',
  'nasal-filters': 'FirstAidWhiff',
  'radiation-detector-eye': 'ContagionProgram',
  'anti-dazzle': 'BlindProgram',
  'mood-eye': 'MadnessProgram',
  'amplified-hearing': 'WhistleProgram',
  'scrambler-descrambler-audio': 'CommsNoiseProgram',
  'radio-communicator-audio': 'SixthStreetJunkItem2',
  'radio-scanner-music': 'GenericJunkItem2',
  'radar-sonar-implant': 'PingProgram',
  vampyres: 'AnimalsJunkItem1',
  firebreather: 'OverheatProgram',
  'hidden-holster': 'MilitechJunkItem1',
  'big-knucks': 'AnimalsJunkItem2',
  'tool-hand': 'MaelstromJunkItem2',
  'medscanner-arm': 'HealthBooster',
  'popup-grenade-launcher': 'GrenadeFragRegular',
  'popup-melee-weapon': 'Knife-Military',
  'popup-ranged-weapon': 'Lexington-Default',
  'talon-foot': 'Tanto-Default',
  'pursuit-security-gas-jet': 'GrenadeSmokeRegular',
  'squirt-cyberfinger': 'GenericJunkItem17',
  // Dibujos de los libros (R. Talsorian): la pieza misma.
  'radline-blitzkrieg-arc-thrower-cyberarm': 'RED-ArcThrower',
  'cyclops-international-bug-eye': 'RED-BugEye',
  chainripp: 'RED-ChainRipp',
  deathtrance: 'RED-DeathTrance',
  'cybermatrix-gang-jazzler': 'RED-GangJazzler',
  'raven-microcybernetics-microwaldo': 'RED-MicroWaldo',
  'kiroshi-optishield': 'RED-OptiShield',
  'poser-chip': 'RED-PoserChip',
  cybersnake: 'RED-Cybersnake',
  'ir5-rocklin-augmentics-quick-digits': 'RED-QuickDigits',
  'ir5-zetatech-cyberconductor-integrated': 'RED-CyberConductor',
  'cyberscanner-integrated': 'RED-Cyberscanner',
  rippers: 'RED-Rippers',
  scratchers: 'RED-Scratchers',
  'linear-frame-el-f4-nt': 'RED-FrameELF4NT',
  'linear-frame-lf-001-swat': 'RED-FrameSWAT',
  'linear-frame-vermilion': 'RED-FrameVermilion',
  ursaform: 'RED-UrsaForm',
  lagoform: 'RED-LagoForm',
  katnip: 'RED-KatNip',
  'embrace-rodentia': 'RED-Rodentia',
  'dynalar-modular-finger-enthusiast-cyberhand': 'RED-FingerHand8',
  'modular-finger-hand': 'RED-FingerHand7',
  'lighter-cyberfinger': 'RED-FingerLighter',
  'airhypo-cyberfinger': 'RED-FingerAirhypo',
  'ballpoint-cyberfinger': 'RED-FingerBallpoint',
  'dartgun-cyberfinger': 'RED-FingerDartgun',
  'flashlight-cyberfinger': 'RED-FingerFlashlight',
  'homing-tracer-cyberfinger': 'RED-FingerHomingTracer',
  'lockpick-cyberfinger': 'RED-FingerLockpick',
  'standard-cyberfinger': 'RED-FingerStandard',
  'spray-paint-cyberfinger': 'RED-FingerSprayPaint',
  'laser-pointer-cyberfinger': 'RED-FingerLaserPointer',
  'one-shot-special-cyberfinger': 'RED-FingerOneShot',
  'wirecutter-scissor-cyberfingers': 'RED-FingerScissor',
  'mini-air-supply-cyberfinger': 'RED-FingerMiniAir',
  'bullet-storage-cyberfinger': 'RED-FingerBulletStorage',
  'microphone-cyberfinger': 'RED-FingerMicrophone',
  // Láminas de Black Chrome p.16, Cybermas pp.6-7 y Danger Gal Dossier pp.16 y 68: la pieza misma. [Claude Code · 2026-12-04]
  'popup-net-launcher': 'RED-PopupNetLauncher',
  'psiberstuff-watch-man': 'RED-WatchMan',
  'artificial-shoulder-mount': 'RED-ShoulderMount',
  wolvers: 'RED-Wolvers',
  'discount-cyberaudio': 'RED-DiscountAudio',
  'popup-shotgun': 'RED-PopupShotgun',
  'sponsored-cybereye': 'RED-SponsoredEye',
  flashbulb: 'RED-Flashbulb',
  'heuristic-health-monitor': 'RED-HealthMonitor',
  'reinforced-cyberlimb-upgrade': 'RED-ReinforcedLimb',
  'extra-jointed-cyberlimb': 'RED-ExtraJointed',
  'neo-soviet-cyberarm': 'RED-NeoSoviet',
  'kiroshi-monovision': 'RED-MonoVision',
  'sycust-fleshweave': 'RED-FleshWeave',
  'wyzard-technologies-romanova-cyberlegs': 'RED-Romanova',
  // Dibujos de los libros, de una pieza parecida.
  'standard-hand': 'RED-Cyberhand',
  'grapple-hand': 'RED-Grapplefist',
  'combat-jaw': 'RED-Mandibles',
  'micro-video': 'RED-Replay',
  'external-vidscreen': 'RED-Viewscreen',
  chyron: 'RED-VerbalEyes',
  'internal-agent': 'RED-Agent',
  'ir5-ebm-pir2': 'RED-Agent',
  'ir5-mediaware-braingen': 'RED-Agent',
  'ir5-raven-microcybernetics-drake': 'RED-Agent',
  'ir5-rocklin-augmentics-neuron': 'RED-Agent',
  // Danger Gal Dossier pp.18, 58, 135 y 143: la pieza misma, señalada en la lámina o en la ficha del personaje. [Claude Code · 2026-12-04]
  'leads-turn-on-show-off-nails': 'RED-Nails',
  'perfectfit-cyberfoot': 'RED-PerfectFit',
  'skate-foot': 'RED-SkateFoot',
  chemskin: 'RED-Chemskin',
  'mr-studd': 'RED-MrStudd',
  // Aproximados, de otras ilustraciones de los libros. [Claude Code · 2026-12-04]
  'standard-foot': 'RED-StandardFoot',
  'superchrome-covering': 'RED-Superchrome',
  'sensor-array': 'RED-SensorArray',
  'cyberaudio-suite': 'RED-CyberaudioSuite',
  'quick-change-mount': 'RED-QuickChangeMount',
  'holo-projector-palm': 'RED-HoloPalm',
  'targeting-scope': 'RED-TargetingScope',
  'color-shift': 'RED-ColorShift',
  'shift-tacts': 'RED-ShiftTacts',
  'virtuality-optics': 'RED-Virtuality',
  'multioptic-mount': 'RED-MultiOptic',
  'chemical-analyzer-chip': 'RED-Sniffer',
  'micro-optics': 'RED-MagViewer',
  'popup-shield': 'RED-PackShield',
  'techscanner-arm': 'RED-ScannerWand',
  'shoulder-cam': 'RED-Cybercam',
  'elvish-fantaform': 'RED-Elvish',
  'braindance-recorder': 'RED-Braindance',
  audiovox: 'RED-Banshee',
  'cw-cemk-audiovox': 'RED-Banshee',
  gills: 'RED-Aqualung'
};
/** Los que no se pudieron leer: no se vuelven a pedir. */
const missing = new Set<string>();

export function cyberwareLook(item: CyberwareLike): { Icon: LucideIcon; color: string } {
  const family = BY_TYPE.find(([re]) => re.test(item.type ?? ''));
  const byName = BY_NAME.find(([re]) => re.test(item.name));
  return { Icon: byName?.[1] ?? family?.[1] ?? Cpu, color: family?.[2] ?? '#94a3b8' };
}

/** Dibujo de una pieza de ciberware. `bare` lo deja sin recuadro, para ranuras que ya tienen el suyo. */
export function CyberwareIcon({ item, className = 'w-10 h-10', bare }: { item: CyberwareLike; className?: string; bare?: boolean }) {
  const { Icon, color } = cyberwareLook(item);
  // Lo homebrew trae su carpeta; lo oficial usa siempre la de ciberware. [Claude Code · 2026-12-12]
  const homebrew = homebrewArt(item.id);
  const game = LOCAL_ART ? homebrew?.file ?? GAME_ICONS[item.id] : undefined;
  const folder = homebrew?.folder ?? 'local-cyberware-icons';
  const [, setFailed] = useState('');
  return (
    <span
      aria-hidden
      className={`shrink-0 inline-flex items-center justify-center rounded-sm ${bare ? '' : 'border'} ${className}`}
      style={bare ? { color } : { color, background: `${color}24`, borderColor: `${color}59` }}
    >
      {game && !missing.has(game)
        ? <img src={localArtUrl(folder, game)} alt="" loading="lazy" className={`w-full h-full ${folder === 'local-corgo77' || game.startsWith('RED-') ? 'object-cover rounded-sm' : 'p-0.5 object-contain brightness-125'}`} onError={() => { missing.add(game); setFailed(game); }} />
        : <Icon className="w-[62%] h-[62%]" />}
    </span>
  );
}
