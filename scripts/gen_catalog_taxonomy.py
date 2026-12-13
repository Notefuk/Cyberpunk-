# -*- coding: utf-8 -*-
"""[Claude Code · 2026-12-11] v5.50.0 (plan 36): genera frontend/src/data/catalogGroups.ts.

Reparte los ítems de core-rules.cprpack.json en subtipos para la Tienda. No toca el pack.
Si un ítem no tiene lugar, o tiene dos, frena y lo dice. Para un ítem nuevo: sumarlo acá y volver a correr
`python -X utf8 scripts/gen_catalog_taxonomy.py` desde la raíz del repo.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / 'frontend' / 'src' / 'data'
PACK = json.loads((ROOT / 'core-rules.cprpack.json').read_text(encoding='utf-8'))
# Ciberware de las fichas de los Folios: no se vende, así que no va en la Tienda (v5.51.1).
FOLIO_ONLY = set(re.findall(r"^  '([\w-]+)'", (ROOT / 'folioOnlyCyberware.ts').read_text(encoding='utf-8'), re.M))
PACK['cyberware'] = [c for c in PACK['cyberware'] if c['id'] not in FOLIO_ONLY]


def ids(s):
    return s.split()


# ---------------------------------------------------------------- armas (la clase sale del libro)
def weapon_group(w):
    over = {
        'air-pistol': 'medium-pistol', 'dg-sanroo-microcutie': 'medium-pistol',
        'stun-gun': 'heavy-pistol',
        'microwaver': 'very-heavy-pistol', 'shrieker': 'very-heavy-pistol', 'dartgun': 'very-heavy-pistol',
        'malorian-arms-3516': 'very-heavy-pistol', 'magnum-opus-hellbringer': 'very-heavy-pistol',
        'militech-crusher': 'very-heavy-pistol', 'gunmas-militech-crusher': 'very-heavy-pistol',
        'nomad-rocker': 'very-heavy-pistol',
        'teen-dreem': 'smg', 'militech-mastiff-smg': 'smg', 'federated-arms-pepper-shaker': 'smg', 'big-dreem': 'smg',
        'arasaka-hjke11-yukimura': 'smg', 'ir5-mustang-arms-rodeo': 'smg',
        'gunmart-overlord-handcannon': 'heavy-pistol',
        'nomad-pneumatic-bolt-gun': 'sniper-rifle', 'superchrome-javelin': 'sniper-rifle',
        'sanroo-hello-cutie-1truluv': 'sniper-rifle', 'techtronika-spt32-grad': 'sniper-rifle', 'tsunami-nekomata': 'sniper-rifle',
        'sniper-rifle': 'sniper-rifle', 'gunmart-snipe-star': 'sniper-rifle', 'nomad-long-rifle': 'sniper-rifle', 'arasaka-wssa': 'sniper-rifle',
        'ir5-midnight-arms-dawnmaker-amr': 'sniper-rifle', 'ir5-tsunami-arms-deathwind-railgun': 'sniper-rifle',
        'ir5-metacorp-chaingun-victoria': 'machine-gun', 'ir5-midnight-arms-midnight-assault-hb': 'machine-gun',
        'ir5-militech-mk27-lmg': 'machine-gun', 'ir5-techtronika-bmg-500-silver': 'machine-gun',
        'ir5-tsunami-arms-helix-citrus': 'machine-gun', 'ir5-scatter-ratter': 'machine-gun',
        'tsunami-arms-helix': 'assault-rifle', 'rhinemetall-emg-86': 'assault-rifle', 'techtronika-russia-bmg-500': 'assault-rifle',
        'sternmeyer-m02': 'assault-rifle',
        'flamethrower': 'shotgun', 'kendachi-dragon-flamethrower': 'shotgun', 'urbantech-burst-flamethrower': 'shotgun',
        'militech-aegis': 'shotgun', 'nomad-air-cannon': 'shotgun', 'kang-tao-l69-zhuo': 'shotgun',
        'militech-archimedes': 'rocket-launcher', 'ir5-highland-defense-stickybomb-launcher': 'grenade-launcher',
        'flare-gun': 'grenade-launcher', 'pursuit-security-tearjerker': 'grenade-launcher',
        'battleglove': 'melee-gloves', 'zhirafa-rhinocefist': 'melee-gloves',
        'slamdance-fang': 'melee-very-heavy', 'slamdance-fangfist': 'melee-very-heavy',
        'ranger-combat-boomerang': 'melee-heavy', 'utility-tomahawk': 'melee-heavy', 'kendachi-mono-star': 'melee-medium',
        'imi-chainknife': 'melee-medium', 'stickball-stick': 'melee-light',
    }
    if w['id'] in over:
        return over[w['id']]
    rt, sk, am, dm, rof = w.get('rangeTable'), w['skill'], w.get('ammoType') or '', w['damage'], w['rof']
    if sk == 'Archery':
        return 'bow'
    if sk in ('Athletics', 'Demolitions'):
        return 'explosive'
    if sk == 'Melee Weapon':
        return {'1d6': 'melee-light', '2d6': 'melee-medium', '3d6': 'melee-heavy', '4d6': 'melee-very-heavy'}[dm]
    if sk == 'Handgun':
        smg = (rt or '').endswith('smg') or (rt is None and rof == 1 and am in ('Medium Pistol', 'Heavy Pistol'))
        if smg:
            return 'smg' if am == 'Medium Pistol' else 'heavy-smg'
        return {'Medium Pistol': 'medium-pistol', 'Heavy Pistol': 'heavy-pistol', 'Very Heavy Pistol': 'very-heavy-pistol'}[am]
    if sk == 'Heavy Weapons':
        return 'rocket-launcher' if am.startswith('Rocket') else 'grenade-launcher' if am.startswith('Grenade') else None
    if sk == 'Shoulder Arms':
        if rt == 'sniper_rifle':
            return 'sniper-rifle'
        return 'shotgun' if am.startswith('Slug') else 'assault-rifle'
    return None


WEAPONS = [
    ('medium-pistol', 'Medium Pistol'), ('heavy-pistol', 'Heavy Pistol'), ('very-heavy-pistol', 'Very Heavy Pistol'),
    ('smg', 'SMG'), ('heavy-smg', 'Heavy SMG'), ('shotgun', 'Shotgun y lanzallamas'), ('assault-rifle', 'Assault Rifle'),
    ('sniper-rifle', 'Sniper Rifle'), ('machine-gun', 'Machine Gun'), ('bow', 'Arcos y ballestas'),
    ('grenade-launcher', 'Grenade Launcher'), ('rocket-launcher', 'Rocket Launcher'), ('explosive', 'Granadas y explosivos'),
    ('melee-light', 'Light Melee'), ('melee-medium', 'Medium Melee'), ('melee-heavy', 'Heavy Melee'),
    ('melee-very-heavy', 'Very Heavy Melee'), ('melee-gloves', 'Guantes y Brawling'),
]

# ---------------------------------------------------------------- ciberware: (parte, pieza, etiqueta, bases, opciones)
CYBER_PARTS = [('brain', 'Cerebro'), ('eyes', 'Ojos'), ('ears', 'Oídos'), ('arms', 'Brazos'), ('legs', 'Piernas'),
               ('limbs', 'Coberturas y refuerzos'), ('body', 'Cuerpo'), ('fashion', 'Estética'), ('borg', 'Borgware'), ('exotic', 'Exotics')]
CY = {c['id']: c for c in PACK['cyberware']}


def by_type(t):
    return [c['id'] for c in PACK['cyberware'] if c['type'] == t]


FINGERS = [i for i in CY if i.endswith('cyberfinger') or i == 'wirecutter-scissor-cyberfingers']
CYBER = [
    ('brain', 'neural', 'Neural Link y Neuroport', ids('neuralware-processor cw-cemk-neuroport'),
     ids('interface-plugs braindance-recorder reflex-co-processor cw-cemk-berserk deathtrance')),
    ('brain', 'speedware', 'Speedware', [], ids('kerenzikov sandevistan cw-cemk-davids-sandevistan')),
    ('brain', 'chipware', 'Chipware', ids('chipware-socket budget-chipware-socket'),
     ids('chemical-analyzer-chip memory-chip-cyber olfactory-boost pain-editor skill-chip tactile-boost explicit-memory-stimulator poser-chip gq-translation-chip')),
    ('brain', 'neuroport', 'Extras del Neuroport', ids('cw-cemk-cyberdeck-port'),
     ids('cw-cemk-ex-disk cw-cemk-self-ice')),
    ('eyes', 'cybereye', 'Cybereyes y sus opciones', ids('cybereye sponsored-cybereye'),
     ids('anti-dazzle chyron color-shift cybereye-dartgun image-enhance low-light-infrared-uv micro-optics micro-video '
         'radiation-detector-eye targeting-scope teleoptics virtuality-optics hardened-cybereye-casing ir5-chipware-compartment')),
    ('ears', 'cyberaudio', 'Cyberaudio Suites y sus opciones', ids('cyberaudio-suite discount-cyberaudio'),
     [i for i in by_type('Cyberaudio') if i not in ('cyberaudio-suite', 'discount-cyberaudio')]),
    ('arms', 'cyberarm', 'Cyberarms y sus opciones', ids('cyberarm neo-soviet-cyberarm radline-blitzkrieg-arc-thrower-cyberarm'),
     ids('cyberdeck-arm integrated-cyberdeck-upgrade medscanner-arm techscanner-arm cyberscanner-integrated popup-grenade-launcher popup-melee-weapon '
         'popup-shield popup-ranged-weapon popup-net-launcher popup-shotgun quick-change-mount shoulder-cam flashbulb cw-cemk-gorilla-arms '
         'cw-cemk-mantis-blades cw-cemk-monowire cw-cemk-projectile-launch-system pursuit-security-gas-jet cyberpillow personalpak-kibblewarmer '
         'pursuit-security-inc-personal-shredder chainripp psiberstuff-watch-man')),
    ('arms', 'hands', 'Manos', ids('standard-hand ir5-rocklin-augmentics-quick-digits'),
     ids('big-knucks grapple-hand rippers scratchers slice-n-dice subdermal-grip tool-hand wolvers holo-projector-palm '
         'cybermatrix-gang-jazzler raven-microcybernetics-microwaldo')),
    ('arms', 'fingers', 'Cyberfingers', ids('modular-finger-hand dynalar-modular-finger-enthusiast-cyberhand'), FINGERS),
    ('legs', 'cyberleg', 'Cyberlegs y sus opciones',
     ids('cyberleg wyzard-technologies-romanova-cyberlegs ir5-rocklin-augmentics-skydrivers'), ids('jump-booster')),
    ('legs', 'feet', 'Pies', ids('standard-foot'), ids('grip-foot skate-foot talon-foot web-foot perfectfit-cyberfoot')),
    ('limbs', 'coverings', 'Coberturas', [], ids('plastic-covering realskinn-covering superchrome-covering sponsored-covering')),
    ('limbs', 'reinforced', 'Refuerzos', [], ids('hardened-shielding reinforced-cyberlimb-upgrade extra-jointed-cyberlimb')),
    ('body', 'internal', 'Interno', [], by_type('Internal')),
    ('body', 'external', 'Externo', [], by_type('External')),
    ('fashion', 'fashionware', 'Fashionware', [], by_type('Fashionware')),
    ('borg', 'frames', 'Linear Frames', [],
     [i for i in by_type('Borgware') if 'linear-frame' in i]),
    ('borg', 'mounts', 'Montajes, sensores y ojos', [], [i for i in by_type('Borgware') if 'linear-frame' not in i]),
    ('exotic', 'minor', 'Bioexotic menor', [], by_type('Minor Bioexotic Package')),
    ('exotic', 'major', 'Bioexotic mayor', [], by_type('Major Bioexotic Package')),
    ('exotic', 'fantaform', 'FantaForm', [], by_type('FantaForm Package')),
]

# ---------------------------------------------------------------- equipo (clases nuestras: los libros no las traen)
GEAR_IDS = [g['id'] for g in PACK['gear']]
GEAR = [
    ('agents', 'Agents y teléfonos', ids('agent disposable-cell-phone ir5-breacher ir5-segotari-double-agent ir5-wyzard-technologies-merlyn ir5-zetatech-grade-a ir5-zetatech-grade-a-plus')),
    ('apps', 'Apps para el Agent', ids('digital-gladiator 4tify ncpd-crime-database trauma-team-medscan ziggurat-city-database ir5-ask-alex-anything ir5-babelchat ir5-bangme ir5-big-saai ir5-brainwasher ir5-elflines-online-elftracker ir5-the-garden ir5-hustool ir5-roach-race ir5-watchbox ir5-zpost gq-handprint-scanner gq-retina-scanner')),
    ('decks', 'Cyberdecks', [i for i in GEAR_IDS if i.startswith('cyberdeck-')] + ids('ir5-zetatech-cyberconductor')),
    ('hardware', 'Hardware de Cyberdeck', [i for i in GEAR_IDS if i.startswith('hw-')] + ids('ir5-crunch-whistle')),
    ('wearable', 'Guantes, lentes y audífonos con opciones', ids('smart-glasses mechaman-smart-glove dynalar-xtra-dex-smart-glove ir5-cyberdude-smart-glove ir5-smart-ears dg-smart-lens virtuality-goggles auto-level-ear-protectors gq-zetatech-tank-commander-headset')),
    ('tools', 'Herramientas y energía', ids('techtool techscanner-gear master-mechanics-tool-kit zetatech-porta-printer ei-gun-cleaning-kit ei-militech-armor-patch-kit ei-petrochem-speedfill ei-small-generator petrochem-nitro-ultra9 sovoil-lubricants linear-frame-sigma-external ir5-authorization-handshake-port')),
    ('medical', 'Medicina y análisis', ids('airhypo medscanner-gear medtech-bag chemical-analyzer-gear hammered-industries-green-light-go-sniffer ir5-multihypo ei-kiroshi-multiscope cyberscanner')),
    ('security', 'Seguridad y espionaje', ids('bug-detector-gear handcuffs homing-tracer-gear lock-picking-set radar-detector-gear scrambler-descrambler-gear ion-cuffs binoculars optitech-magviewer ir5-thermal-decoy chipvault-by-secsystems streetcase-by-secsystems rapideploy-sheath ei-danshi-badgemaker ei-datatel-treasure gq-binary-compound gq-branded-jumpsuit-low gq-branded-jumpsuit-moderate gq-branded-jumpsuit-high gq-branded-jumpsuit-extreme gq-concealment-sleeve gq-handprint-glove gq-laser-microphone gq-militech-m97-ghostsuit gq-nymph-perfume gq-parabolic-microphone gq-professional-disguise-kit gq-retina-lens')),
    ('toxins', 'Venenos, ácidos y recargas', ids('vial-of-biotoxin vial-of-poison doberman-500-marking-scent arasaka-acid arasaka-fire arasaka-wound-salt stickball-sanctioned-rubber-ammo')),
    ('survival', 'Exploración y supervivencia', ids('anti-smog-breathing-mask carryall flashlight glow-paint grapple-gun inflatable-bed-sleep-bag road-flare rope-60m tent-camping-equipment hydrosubsidium-universal-aqualung everest-venturewear-airwell-50 everest-venturewear-one-touch-habitat worldsat-aerial-sphere ei-bungee-cord ei-foambag ei-hammock ei-leads-radiation-ring ei-portable-stove')),
    ('clothes', 'Ropa y cuidado personal', ids('masetto-holo-wear jeeves-executive-garment-bag cold-weather-jacket-lining hot-weather-jacket-lining waterproof-jacket-lining militech-tactical-umbrella umbrella personal-carepak shower-in-a-can ei-leads-autotan ei-leads-bodyfree-mask')),
    ('food', 'Comida, bebida y tabaco', ids('food-stick kibble-pack mre drink-master-3000 mr-biscuit-multi-food-processor triti-fizz home-real-instant-coffee ei-cigarettes-generic ei-cigarettes-biotechnica ei-cigarillo-nomad ei-enduru ei-sovoil-neochew')),
    ('home', 'Casa y muebles', [i for i in GEAR_IDS if i.startswith('home-') and i not in ('home-real-instant-coffee', 'home-zhirafa-an7-3tr')] + ids('ei-cushions ei-iec-micro-mate-blender solo-of-fortune-bodypillow')),
    ('media', 'Computación, música y medios', ids('audio-recorder-gear braindance-viewer computer electric-guitar memory-chip-gear pocket-amplifier video-camera killstrom-banshee-microphone killstrom-sonic-boom-amp killstrom-typhoid-speaker laser-light-electric-guitar dpi-smartsticks cybercam-ex-1 minimag-speakers ei-chop ei-datatel-image-wallet ei-microtech-trode-set ei-worldsat-newsdeck ei-zetatech-flopscreen ei-zetatech-holotank')),
    ('mobility', 'Patines, sillas y bicicletas', ids('syw-inline-skates syw-skateboard ir5-roller-derby-skates ir1-mercurius-cyberchair ir1-spider-cyberchair dg-bicycle')),
    ('drones', 'Drones', ids('suzumebachi-assassin-drone ktech-doberman-500 graf3 savannah-eagle savannah-panther my-first-graf3 the-observer the-transporter home-zhirafa-an7-3tr')),
]
SHIELDS = ids('bulletproof-shield skidrow-packshield ir5-high-density-bulletproof-shield')
MEDS = ids('rapidetox speedheal stim antibiotic surge drug-sedative drug-veritas immunoblockers-2077')
COMPOUNDS = ids('drug-delaying-compound drug-distilling-compound drug-osmosis-compound')
IR5_DRUGS = [d['id'] for d in PACK['drugs'] if d['id'].startswith('ir5-')]
EXPLOSIVES = ids('ir5-c9-charge ir5-c9-kill-switch ir5-mini-c9-charge')
GRENADES = ids('emp-ammo flashbang-grenade smoke-grenade teargas-grenade ir5-airburst-ammunition')
ARROWS = ids('biotoxin-ammo poison-ammo sleep-ammo ir5-arrowhypo-ammunition')
NO_SLOT = [a['id'] for a in PACK['attachments'] if 'No ocupa ranura' in a['description']]


def rest(cat, *used):
    u = {i for l in used for i in l}
    return [x['id'] for x in PACK[cat] if x['id'] not in u]


groups = {
    'weapons': [(g, l, [w['id'] for w in PACK['weapons'] if weapon_group(w) == g]) for g, l in WEAPONS],
    'armor': [('worn', 'Armadura', rest('armor', SHIELDS)), ('shield', 'Escudos', SHIELDS)],
    'cyberware': [(k, l, b + o) for _, k, l, b, o in CYBER],
    'programs': [(k, l, [p['id'] for p in PACK['programs'] if p['class'] == c]) for k, l, c in [
        ('booster', 'Boosters', 'Booster'), ('defender', 'Defenders', 'Defender'),
        ('anti-personnel', 'Attackers contra personas', 'Attacker (Anti-Personnel)'),
        ('anti-program', 'Attackers contra programas', 'Attacker (Anti-Program)'), ('black-ice', 'Black ICE', 'Black ICE')]],
    'ammunition': [('bullets', 'Balas, flechas y cartuchos', rest('ammunition', EXPLOSIVES, GRENADES, ARROWS)),
                   ('arrows', 'Solo flechas o granadas', ARROWS), ('grenades', 'Granadas y cohetes', GRENADES), ('explosives', 'Cargas C9', EXPLOSIVES)],
    'attachments': [('slot', 'Ocupan ranura', rest('attachments', NO_SLOT)), ('no-slot', 'No ocupan ranura', NO_SLOT)],
    'drugs': [('street', 'Street Drugs', rest('drugs', MEDS, COMPOUNDS, IR5_DRUGS)), ('combat', 'De combate (Interface RED Vol. 5)', IR5_DRUGS),
              ('medical', 'Médicas', MEDS), ('compound', 'Compuestos para venenos', COMPOUNDS)],
    'gear': GEAR,
}

errors = []
for cat, gl in groups.items():
    seen = {}
    for k, _, l in gl:
        for i in l:
            if i in seen:
                errors.append(f'{cat}: {i} está en {seen[i]} y en {k}')
            seen[i] = k
    have = {x['id'] for x in PACK[cat]}
    errors += [f'{cat}: {i} sin lugar' for i in sorted(have - set(seen))]
    errors += [f'{cat}: {i} no existe en el pack' for i in sorted(set(seen) - have)]
if errors:
    raise SystemExit('\n'.join(errors))


def q(s):
    return "'" + s.replace("'", "\\'") + "'"


def arr(l):
    return '[' + ', '.join(q(i) for i in l) + ']'


out = ["// Generado por scripts/gen_catalog_taxonomy.py. No editar a mano. [Claude Code · 2026-12-11]",
       "// v5.50.0 (plan 36): subtipos de la Tienda. La clase de las armas y la pieza base del ciberware salen de cada libro;",
       "// las clases de equipo y de drogas son propias de la app.", "",
       "export interface CatalogGroup {", "  id: string;", "  label: string;", "  /** Ciberware: parte del cuerpo (CYBER_PARTS). */", "  part?: string;",
       "  /** Ciberware: piezas base. Van primero; el resto son sus opciones. */", "  bases?: string[];", "  ids: string[];", "}", "",
       "export const CYBER_PARTS: Array<{ id: string; label: string }> = [",
       ',\n'.join(f"  {{ id: {q(a)}, label: {q(b)} }}" for a, b in CYBER_PARTS), "];", "",
       "export const CATALOG_GROUPS = {"]
for cat, gl in groups.items():
    out.append(f'  {cat}: [')
    for n, (k, l, ii) in enumerate(gl):
        extra = ''
        if cat == 'cyberware':
            part, _, _, b, _ = CYBER[n]
            extra = f' part: {q(part)},' + (f' bases: {arr(b)},' if b else '')
        out.append(f'    {{ id: {q(k)}, label: {q(l)},{extra} ids: {arr(ii)} }},')
    out[-1] = out[-1][:-1]
    out.append('  ],')
out[-1] = '  ]'
out.append('} satisfies Record<string, CatalogGroup[]>;')
(ROOT / 'catalogGroups.ts').write_text('\n'.join(out) + '\n', encoding='utf-8', newline='\n')
for cat, gl in groups.items():
    print(cat, sum(len(l) for _, _, l in gl), {k: len(l) for k, _, l in gl})
