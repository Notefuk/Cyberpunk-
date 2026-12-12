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
}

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
    notes = [f"{w['weaponClass']}{' exótica' if w.get('exotic') else ''}{QUALITY[w['quality']]}."]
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


def main():
    tables = range_tables()
    if len(tables) < 20:
        fail('no pude leer las tablas de rango de rangeTables.ts')
    core = json.loads((DATA / 'core-rules.cprpack.json').read_text(encoding='utf-8'))
    seen = {x['id'] for k in CATEGORIES for x in core[k]}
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
            if it.get('notForSale') and not it.get('priceNote'):
                fail(f'{i}: no se vende y no dice por qué')
            out = weapon(it, tables) if cat == 'weapons' else {k: v for k, v in it.items() if k not in ('page', 'group', 'doubts')}
            for k in ('notForSale', 'priceNote', 'iconic'):
                if k in it:
                    out[k] = it[k]
            out.update(BOOK, sourcePage=it['page'])
            pack[cat].append(out)
            members.setdefault((cat, it['group']), []).append(i)
    OUT.mkdir(exist_ok=True)
    (OUT / 'corgo77.json').write_text(json.dumps(pack, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')

    def q(s):
        return "'" + s.replace("'", "\\'") + "'"
    lines = [
        '// Generado por scripts/gen_homebrew.py. No editar a mano. [Claude Code · 2026-12-12]',
        "// v5.52.0 (plan 37): subtipos de la tienda homebrew (Corgo's 77 Collection V3, no oficial).",
        "import type { CatalogGroup } from '../catalogGroups';", '',
        'export const CORGO77_GROUPS: Record<string, CatalogGroup[]> = {',
    ]
    for cat in CATEGORIES:
        rows = [(g, members.get((cat, g[0]), [])) for g in GROUPS.get(cat, [])]
        rows = [f"    {{ id: {q(g[0])}, label: {q(g[1])}, ids: [{', '.join(map(q, ids))}] }}" for g, ids in rows if ids]
        lines.append(f'  {cat}: [' + ('\n' + ',\n'.join(rows) + '\n  ' if rows else '') + ']' + (',' if cat != CATEGORIES[-1] else ''))
    lines += ['};', '']
    (OUT / 'corgo77Groups.ts').write_text('\n'.join(lines), encoding='utf-8', newline='\n')
    print({k: len(v) for k, v in pack.items() if v})


if __name__ == '__main__':
    main()
