# -*- coding: utf-8 -*-
"""[Claude Code · 2026-12-12] v5.52.0 (plan 37): genera frontend/src/data/homebrew/ desde data/homebrew-src/corgo77/.

Homebrew no oficial (Corgo's 77 Collection V3). Nunca se mezcla con core-rules.cprpack.json.
Frena si hay un id repetido, un ítem sin grupo, sin página, sin precio o con una tabla de rango que no existe.
Correr desde la raíz del repo: `python -X utf8 scripts/gen_homebrew.py`.
"""
import json
import re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SRC = REPO / 'data' / 'homebrew-src' / 'corgo77'
DATA = REPO / 'frontend' / 'src' / 'data'
OUT = DATA / 'homebrew'
BOOK = {'sourceBook': 'homebrew_corgo77', 'sourceBookTitle': "Corgo's 77 Collection V3", 'era': '2077', 'homebrew': True}
TIERS = {'Cheap', 'Everyday', 'Costly', 'Premium', 'Expensive', 'Very Expensive', 'Luxury', 'Super Luxury'}
CATEGORIES = ['weapons', 'armor', 'cyberware', 'programs', 'ammunition', 'attachments', 'drugs', 'gear']

GROUPS = {
    'weapons': [
        ('medium-pistol', 'Medium Pistol'), ('heavy-pistol', 'Heavy Pistol'), ('very-heavy-pistol', 'Very Heavy Pistol'),
        ('smg', 'SMG'), ('heavy-smg', 'Heavy SMG'), ('shotgun', 'Shotgun'), ('assault-rifle', 'Assault Rifle'),
        ('machine-gun', 'Machine Gun'), ('sniper-rifle', 'Sniper Rifle'), ('bow', 'Arcos y ballestas'),
        ('grenade-launcher', 'Grenade Launcher'), ('rocket-launcher', 'Rocket Launcher'), ('melee-light', 'Light Melee'),
        ('melee-medium', 'Medium Melee'), ('melee-heavy', 'Heavy Melee'), ('melee-very-heavy', 'Very Heavy Melee'),
    ],
    'attachments': [
        ('capacity', 'Cargadores y recarga'), ('barrels', 'Cañones y bocas'), ('grips', 'Empuñaduras y controles'),
        ('internals', 'Piezas internas'), ('mounts', 'Rieles y montajes'), ('scopes', 'Miras'), ('stocks', 'Bípodes y culatas'),
        ('triggers', 'Gatillos'), ('underbarrel', 'Bajo cañón'), ('misc', 'Otros accesorios'), ('attmods', 'Mods de accesorios'),
        ('weapmods', 'Mods de armas'), ('kits', 'Kits de conversión'), ('techups', 'Mejoras de Tech'),
    ],
    'ammunition': [('bullets', 'Balas, flechas y cartuchos'), ('grenades', 'Granadas y adaptadores')],
    'armor': [('worn', 'Armadura'), ('helmet', 'Cascos y máscaras')],
    'programs': [('booster', 'Boosters')],
    'drugs': [('street', 'Street Drugs'), ('medical', 'Médicas')],
    'gear': [
        ('armor-mods', 'Accesorios de armadura'), ('shield-mods', 'Accesorios de escudo'), ('frames', 'Linear Frames externos'),
        ('gloves', 'Guantes con opciones'), ('optics', 'Lentes con opciones'), ('decks', 'Cyberdecks y hardware'), ('tools', 'Herramientas'),
        ('medical', 'Medicina'), ('toxins', 'Venenos'), ('chairs', 'Cyberchairs'),
        ('veh-mods', 'Accesorios de vehículo y trailers'), ('veh-upgrades', 'Mejoras de vehículo por rango de Moto'),
        ('veh-tech', 'Mejoras de Tech para vehículos'), ('drones', 'Equipo para drones'),
    ],
    # Ciberware: (id, nombre, parte del cuerpo, zona de la pestaña Cyber).
    'cyberware': [
        ('neural', 'Neuralware', 'brain', 'neuralware'), ('speedware', 'Speedware', 'brain', 'neuralware'),
        ('chipware', 'Chipware', 'brain', 'neuralware'), ('neuroport', 'Extras del Neuroport', 'brain', 'neuralware'),
        ('os', 'Sistemas operativos', 'brain', 'neuralware'), ('cybereye', 'Cybereyes y sus opciones', 'eyes', 'cyberoptics'),
        ('cyberaudio', 'Cyberaudio Suites', 'ears', 'cyberaudio'), ('cyberarm', 'Cyberarms y sus opciones', 'arms', 'cyberarms'),
        ('hands', 'Manos', 'arms', 'cyberarms'), ('fingers', 'Cyberfingers', 'arms', 'cyberarms'),
        ('cyberleg', 'Cyberlegs y sus opciones', 'legs', 'cyberlegs'), ('feet', 'Pies', 'legs', 'cyberlegs'),
        ('internal', 'Interno', 'body', 'internal'), ('external', 'Externo', 'body', 'external'),
        ('skin', 'Armadura implantada', 'body', 'external'), ('fashionware', 'Fashionware', 'fashion', 'fashionware'),
        ('borg', 'Borgware y Linear Frames', 'borg', 'borgware'),
    ],
}
NEED_IDS = set(re.findall(r"'(\w+)'", re.search(r'export type NeedId =(.*?);', (DATA / 'cyberwareRequirements.ts').read_text(encoding='utf-8'), re.S)[1]))
ONLY_INDEX = ('needs', 'provides', 'base')

# Accesorios de fábrica que la app ya conoce: dan su efecto solos.
KNOWN_ATTACHMENTS = {
    'Extended Magazine': 'att-extended-mag', 'Drum Magazine': 'att-drum-mag', 'Infrared Nightvision Scope': 'att-ir-nv-scope',
    'Sniping Scope': 'att-sniping-scope', 'Smartgun Link': 'att-smartgun-link', 'Silencer': 'att-silencer',
    'Power Rebuild': 'att-power-rebuild', 'Smart Rebuild': 'att-smart-rebuild', 'Tech Rebuild': 'att-tech-rebuild',
    'Grenade Launcher Underbarrel': 'att-underbarrel-gl',
}
QUALITY = {'excellent': ' de Calidad Excelente', 'poor': ' de mala calidad', 'standard': ''}
VARIANT = {
    'ironfake': 'Ironfake: copia trucha de {}. No se consigue pagando el doble sin Fixer.',
    'darkhound': 'Darkhound: versión de BARGHEST de {}. Su munición cuesta el doble y solo sirve en ella.',
}


def fail(msg):
    raise SystemExit('ERROR: ' + msg)


def range_tables():
    text = (DATA / 'rangeTables.ts').read_text(encoding='utf-8')
    out = {}
    for key, dvs in re.findall(r"^  (\w+): \['[^']+', \[([^\]]+)\]\],", text, re.M):
        out['ir5_' + key] = [None if v.strip() == 'null' else int(v) for v in dvs.split(',')]
    out['c77_shell_only'] = [13] + [None] * 7
    return out


BRACKETS = ['0-6m', '7-12m', '13-25m', '26-50m', '51-100m', '101-200m', '201-400m', '401-800m']


def weapon(w, tables):
    out = {k: w[k] for k in ('id', 'name', 'type', 'skill', 'damage', 'rof', 'hands', 'concealable')}
    out['cost'], out['costTier'] = w.get('cost', 0), w.get('costTier', '')
    for k in ('standardMag', 'ammoType', 'altFireModes', 'rangeTable', 'slots'):
        if k in w:
            out[k] = w[k]
    m = re.search(r'Autofire \([A-Za-z ]+(\d+)\)', w.get('altFireModes', ''))
    if m:
        out['autofireMaxMult'] = int(m[1])
    if w['type'] == 'Ranged':
        dvs = tables.get(w['rangeTable']) or fail(f"{w['id']}: tabla de rango {w['rangeTable']}")
        out['dvTable'] = ' | '.join(f'DV {d} ({b})' if d else f'N/A ({b})' for b, d in zip(BRACKETS, dvs))
    out.setdefault('slots', 0)
    out['quality'], out['weaponClass'] = w['quality'], w['weaponClass']
    flat = []
    for f in w['factory']:
        flat.append(re.sub(r' \(.*\)', '', f))
        inner = re.search(r'\(con (.*)\)', f)
        if inner:
            flat += re.split(r', | y ', inner[1])
    pre = list(dict.fromkeys(KNOWN_ATTACHMENTS[f.replace('Improved ', '')] for f in flat if f.replace('Improved ', '') in KNOWN_ATTACHMENTS))
    if pre:
        out['preinstalledAttachments'] = pre
    for kind in ('power', 'smart', 'tech'):
        if f'att-{kind}-rebuild' in pre:
            out['rebuild2077'] = kind
    notes = ['Iconic.'] if w.get('iconic') else []
    notes += [f"{w['weaponClass']}{' exótica' if w.get('exotic') else ''}{QUALITY[w['quality']]}."]
    if w.get('variant'):
        notes.append(VARIANT[w['variant']].format(w['variantOf']))
    if w['factory']:
        notes.append(f"Trae: {', '.join(w['factory'])}.")
    if w['mods']:
        notes.append(f"Mods: {', '.join(w['mods'])}.")
    if 'slots' in w:
        n = w['slots']
        notes.append('Sin ranuras libres.' if n == 0 else f"{n} ranura{'s' if n > 1 else ''} libre{'s' if n > 1 else ''}.")
    if w['rules']:
        notes.append(w['rules'])
    out['notes'] = ' '.join(notes)
    return out


BASES = set()


def index(pack, official):
    """Índice corto que usa toda la app (ficha, guardado, Cyber): el catálogo completo se baja solo con la tienda homebrew."""
    cy_src = {i['id']: i for i in json.loads((SRC / 'cyberware.json').read_text(encoding='utf-8'))['items']}
    zone = {g[0]: g[3] for g in GROUPS['cyberware']}
    ids = official | set(cy_src)
    rows = []
    for c in pack['cyberware']:
        s = cy_src[c['id']]
        row = {k: c[k] for k in ('id', 'name', 'type', 'install', 'humanityLoss', 'cost')}
        row['page'] = s['page']
        row['zone'] = 'borgware' if c['type'] == 'Borgware' else zone[s['group']]
        for n in s.get('needs', []):
            if 'need' in n and n['need'] not in NEED_IDS:
                fail(f"{c['id']}: pide una pieza desconocida, {n['need']}")
            lost = [x for x in n.get('ids', []) if x not in ids]
            if lost:
                fail(f"{c['id']}: pide ids que no existen, {lost}")
        if set(s.get('provides', {})) - NEED_IDS:
            fail(f"{c['id']}: provides desconocido")
        for k in ('needs', 'provides'):
            if k in s:
                row[k] = s[k]
        rows.append(row)
    armor = [{'id': a['id'], 'name': a['name'], 'cost': a['cost'], 'page': a['sourcePage']} for a in pack['armor']]
    costs = [[v['name'], v['cost']] for v in json.loads((SRC / 'vehicles.json').read_text(encoding='utf-8'))['items'] if not v.get('iconic')]
    dump = lambda items: '\n'.join('  ' + json.dumps(x, ensure_ascii=False) + ',' for x in items)
    (OUT / 'corgo77Index.ts').write_text('\n'.join([
        '// Generado por scripts/gen_homebrew.py. No editar a mano. [Claude Code · 2026-12-12]',
        "// v5.53.0 (plan 37): lo mínimo del ciberware y la armadura de Corgo's 77 para guardar, importar y mostrar una ficha.",
        "import type { HomebrewArmorRow, HomebrewCyberware } from './types';", '',
        'export const HOMEBREW_CYBERWARE: readonly HomebrewCyberware[] = [', dump(rows), '];', '',
        'export const HOMEBREW_ARMOR: readonly HomebrewArmorRow[] = [', dump(armor), '];', '',
        '// v5.54.0: nombre y precio de los vehículos, para el mantenimiento (Interface RED Vol. 5 pp.5-7).',
        'export const HOMEBREW_VEHICLE_COSTS: readonly (readonly [string, number])[] = [', dump(costs), '];', '',
    ]), encoding='utf-8', newline='\n')


VEHICLE_CLASSES = {'air', 'land', 'sea'}


def vehicles(seen):
    """v5.54.0: los vehículos van en su propio archivo, con la forma de BlackChromeVehicle: los usan la tienda y el garaje."""
    out = []
    for v in json.loads((SRC / 'vehicles.json').read_text(encoding='utf-8'))['items']:
        i = v['id']
        if not i.startswith('c77-veh-') or i in seen:
            fail(f'{i}: id de vehículo mal o repetido')
        seen.add(i)
        if v['vehicleClass'] not in VEHICLE_CLASSES or not isinstance(v['page'], int) or not v['sdp'] or not v['seats']:
            fail(f'{i}: ficha incompleta')
        if v['costTier'] not in TIERS or (not v['cost']) != bool(v.get('notForSale')):
            fail(f"{i}: precio {v['cost']} {v['costTier']}")
        row = {k: v[k] for k in ('id', 'name', 'company', 'vehicleClass', 'baseType', 'nomadAccess', 'sdp', 'sp', 'seats', 'combatSpeed', 'narrativeSpeed', 'cost') if k in v}
        row.update(priceCategory=v['costTier'], upgrades=v['upgrades'], notes=[], rulesText='', summaryEs=v['rules'],
                   sourcePage=v['page'], booth=[], sourceTitle=BOOK['sourceBookTitle'])
        for k in ('notForSale', 'priceNote', 'iconic'):
            if k in v:
                row[k] = v[k]
        out.append(row)
    (OUT / 'corgo77Vehicles.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
    print({'vehicles': len(out)})


def main():
    tables = range_tables()
    if len(tables) < 20:
        fail('no pude leer las tablas de rango de rangeTables.ts')
    core = json.loads((DATA / 'core-rules.cprpack.json').read_text(encoding='utf-8'))
    seen = {x['id'] for k in CATEGORIES for x in core[k]}
    official = set(seen) | set(re.findall(r"id: '([^']+)'", (DATA / 'goingMetalFbcData.ts').read_text(encoding='utf-8')))
    pack, members = {}, {}
    for cat in CATEGORIES:
        path = SRC / f'{cat}.json'
        items = json.loads(path.read_text(encoding='utf-8'))['items'] if path.exists() else []
        pack[cat] = []
        known = {g[0] for g in GROUPS.get(cat, [])}
        for it in items:
            i = it['id']
            if not i.startswith('c77-'):
                fail(f'{i}: el id tiene que empezar con c77-')
            if i in seen:
                fail(f'{i}: id repetido')
            seen.add(i)
            if it.get('group') not in known:
                fail(f"{i}: grupo desconocido {it.get('group')}")
            if not isinstance(it.get('page'), int):
                fail(f'{i}: sin página')
            if not it.get('notForSale') and not it.get('iconic') and (not it.get('cost') or it.get('costTier') not in TIERS):
                fail(f"{i}: precio {it.get('cost')} {it.get('costTier')}")
            if (it.get('notForSale') or it.get('iconic')) and not it.get('priceNote'):
                fail(f'{i}: no se vende y no dice por qué')
            out = weapon(it, tables) if cat == 'weapons' else {k: v for k, v in it.items() if k not in ('page', 'group', 'doubts', *ONLY_INDEX)}
            for k in ('notForSale', 'priceNote', 'iconic'):
                if k in it:
                    out[k] = it[k]
            out.update(BOOK, sourcePage=it['page'])
            pack[cat].append(out)
            members.setdefault((cat, it['group']), []).append(i)
            if it.get('base'):
                BASES.add(i)
    OUT.mkdir(exist_ok=True)
    (OUT / 'corgo77.json').write_text(json.dumps(pack, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')

    index(pack, official)
    vehicles(seen)

    def q(s):
        return "'" + s.replace("'", "\\'") + "'"
    lines = [
        '// Generado por scripts/gen_homebrew.py. No editar a mano. [Claude Code · 2026-12-12]',
        "// v5.52.0 (plan 37): subtipos de la tienda homebrew (Corgo's 77 Collection V3, no oficial).",
        "import type { CatalogGroup } from '../catalogGroups';", '',
        'export const CORGO77_GROUPS: Record<string, CatalogGroup[]> = {',
    ]
    for cat in CATEGORIES:
        rows = []
        for g in GROUPS.get(cat, []):
            ids = members.get((cat, g[0]), [])
            if not ids:
                continue
            bases = [i for i in ids if i in BASES]
            part = f" part: {q(g[2])}," if cat == 'cyberware' else ''
            base = f" bases: [{', '.join(map(q, bases))}]," if bases else ''
            rows.append(f"    {{ id: {q(g[0])}, label: {q(g[1])},{part}{base} ids: [{', '.join(map(q, bases + [i for i in ids if i not in BASES]))}] }}")
        lines.append(f'  {cat}: [' + ('\n' + ',\n'.join(rows) + '\n  ' if rows else '') + ']' + (',' if cat != CATEGORIES[-1] else ''))
    lines += ['};', '']
    (OUT / 'corgo77Groups.ts').write_text('\n'.join(lines), encoding='utf-8', newline='\n')
    print({k: len(v) for k, v in pack.items() if v})


if __name__ == '__main__':
    main()
