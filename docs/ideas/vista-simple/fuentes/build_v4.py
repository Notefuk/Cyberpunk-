import io, os, subprocess, sys, html, re
sys.stdout.reconfigure(encoding='utf-8')
SP = os.path.dirname(os.path.abspath(__file__)) + '/'
OUT = 'D:/Documentos/CP RED TEST ANTIGRAVITY/ui-test/omni-deck-vista-simple-v4.html'
rd = lambda p: io.open(p, encoding='utf-8').read()
js = rd(SP + 'v2.js')
def r(a, b, n=1):
    global js
    assert js.count(a) >= 1, a
    js = js.replace(a, b)
r("/* inicio */", rd(SP + 'cyber.js') + "/* inicio */")
r('<b class="num gold" style="font-size:28px">1.240 €$</b>', '<b class="num gold" style="font-size:28px">${money()}</b>')
r("const more=()=>`<ul class=\"gear\">${MORE.map(m=>`<li>${m}<span class=\"mu\" aria-hidden=\"true\">›</span></li>`).join('')}</ul>`;",
  "const more=()=>`<ul class=\"gear\">${S.st==='C'&&S.ph?`<li><button type=\"button\" class=\"lk\" data-a=\"v:equipo\"><b>Equipo</b></button></li>`:''}${MORE.map((m,i)=>i?`<li>${m}<span class=\"mu\" aria-hidden=\"true\">›</span></li>`:`<li><button type=\"button\" class=\"lk\" data-a=\"v:cyber\"><b>${m}</b></button></li>`).join('')}</ul>`;")
# A
r("['equipo','Equipo'],['mas','Más']];\nfunction Ad()", "['cyber','Cyberware'],['equipo','Equipo'],['mas','Más']];\nfunction Ad()")
r("equipo:`<div class=\"sc\">${gear()}</div>`,mas:`<div class=\"sc\">${more()}</div>`}[t];", "cyber:t==='cyber'?Acy():'',equipo:`<div class=\"sc\">${gear()}</div>`,mas:`<div class=\"sc\">${more()}</div>`}[t];")
r('<div class="cols"><aside class="left">${find()}<div class="sc skl" data-k="sk" id="skl">${skills(S.q)}</div></aside>', '<div class="cols ${t===\'cyber\'?\'cy\':\'\'}">${t===\'cyber\'?\'\':`<aside class="left">${find()}<div class="sc skl" data-k="sk" id="skl">${skills(S.q)}</div></aside>`}')
r('<aside class="log"><div class="last"', '${t===\'cyber\'?`<aside class="log">${wallet()}<div class="sc" data-k="zd">${zone()}</div></aside>`:`<aside class="log"><div class="last"')
r("<div class=\"sc\">${e?hist():''}</div></aside></div></div>`}", "<div class=\"sc\">${e?hist():''}</div></aside>`}</div></div>`}")
r("[['combate','Combate'],['ficha','Skills'],['equipo','Equipo'],['mas','Más']];", "[['combate','Combate'],['ficha','Skills'],['cyber','Cyber'],['equipo','Equipo'],['mas','Más']];")
r("equipo:`<div class=\"sc\">${gear()}</div>`,mas:`<div class=\"sc\">${more()}</div>`}[S.v];\n return `<button type=\"button\" class=\"hd", "cyber:AcyP(),equipo:`<div class=\"sc\">${gear()}</div>`,mas:`<div class=\"sc\">${more()}</div>`}[S.v];\n return `<button type=\"button\" class=\"hd")
# B
r("['ficha','Ficha'],['equipo','Equipo'],['mas','Más']].map(([k,l])=>b('v:'+k,l,'',cur(S.v===k))).join('')}<span class=\"mu\">Mesa", "['ficha','Ficha'],['cyber','Cyberware'],['equipo','Equipo'],['mas','Más']].map(([k,l])=>b('v:'+k,l,'',cur(S.v===k))).join('')}<span class=\"mu\">Mesa")
r(" return `<div class=\"page\">${nav}<div class=\"file\">", " if(S.v==='cyber')return `<div class=\"page\">${nav}${Bcy()}</div>`;\n return `<div class=\"page\">${nav}<div class=\"file\">")
r("mas:`<div class=\"sc\">${gear()}${more()}</div>`}[S.v];", "cyber:BcyP(),mas:`<div class=\"sc\">${gear()}${more()}</div>`}[S.v];")
r("['ficha','Ficha'],['estado','Estado'],['mas','Más']]", "['ficha','Ficha'],['cyber','Cyber'],['estado','Estado'],['mas','Más']]")
# C
r("['ficha','user','Ficha'],['equipo','box','Equipo'],['mas','menu','Más']].map", "['ficha','user','Ficha'],['cyber','brain','Cyber'],['equipo','box','Equipo'],['mas','menu','Más']].map")
r(" if(S.v!=='combate')return `<div class=\"page\">${nav}<div class=\"wide\">", " if(S.v==='cyber')return `<div class=\"page\">${nav}${Ccy()}</div>`;\n if(S.v!=='combate')return `<div class=\"page\">${nav}<div class=\"wide\">")
r("equipo:`<div class=\"sc\">${gear()}</div>`,mas:`<div class=\"sc\">${more()}</div>`}[S.v];\n const k=", "cyber:CcyP(),equipo:`<div class=\"sc\">${gear()}</div>`,mas:`<div class=\"sc\">${more()}</div>`}[S.v];\n const k=")
r("${k('equipo','box','Equipo')}${k('mas','menu','Más')}</nav>", "${k('cyber','brain','Cyber')}${k('mas','menu','Más')}</nav>")
# hoja, barra y acciones
r("const c={hurt:hurtForm,", "const c={hurt:hurtForm,zone:()=>wallet()+zone()+b('close','Listo'),")
r("['ficha','Ficha'],['equipo','Equipo']]};", "['ficha','Ficha'],['cyber','Cyberware'],['equipo','Equipo']]};")
r("v(){S.v=x;S.sheet=null;", "zn(){CY.z=x||null;CY.msg='';if(S.ph&&S.st!=='C'&&x)S.sheet='zone'},inst(){install(CY.z,+x)},v(){S.v=x;CY.z=null;CY.msg='';CY.vb=null;S.sheet=null;")
r("st(){S.st=x;S.sheet=null;", "st(){S.st=x;CY.z=null;CY.vb=null;S.sheet=null;")
r("ph(){S.ph=x==='1';S.sheet=null}", "ph(){S.ph=x==='1';CY.z=null;CY.vb=null;S.sheet=null}")
r("close(){S.sheet=null}", "close(){S.sheet=null;CY.z=S.ph&&S.st!=='C'?null:CY.z}")
r(" S.fresh=false}", " animZoom();S.fresh=false}")
r("if(q.get('sh')){S.sheet=q.get('sh')}}", "if(q.get('sh')){S.sheet=q.get('sh')}if(q.get('z')){CY.z=q.get('z');if(S.ph&&S.st!=='C')S.sheet='zone'}}")
_p = rd(SP + 'parts.txt')
_a = re.search('<g data-part="arms"><rect x="([0-9.]+)" y="([0-9.]+)" width="([0-9.]+)" height="([0-9.]+)"', _p)
_x, _y, _w, _h = _a.groups()
_half = float(_w) / 2
ARMS = f'<g data-part="arms"><rect class="al" x="{_x}" y="{_y}" width="{_half:.2f}" height="{_h}" mask="url(#m-arms)"/><rect x="{float(_x)+_half:.2f}" y="{_y}" width="{_half:.2f}" height="{_h}" mask="url(#m-arms)"/></g>'
masks, parts = zip(*[l.split('|') for l in rd(SP + 'parts.txt').strip().split('\n')])
parts = [ARMS if 'data-part="arms"' in x else x for x in parts]
rings = '<ellipse class="ring" cx="150" cy="534" rx="122" ry="15"/><ellipse class="ring" cx="150" cy="534" rx="72" ry="9"/>'
page = f'''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Omni-Deck vista simple</title>
<!-- [Claude Code · 2026-12-03] Maqueta v4: personaje inventado, no guarda nada y no toca la app. Cuerpo original, modelado para esta maqueta. -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800&family=Chakra+Petch:wght@600;700&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;600&family=Inter:wght@400;600&family=Rajdhani:wght@600;700&display=swap">
<style>
{rd(SP + 'v2.css')}{rd(SP + 'cyber.css')}{rd(SP + 'cemk.css')}</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>{''.join(masks)}<g id="body">{rings}{''.join(parts)}</g></defs></svg>
<div id="ctl"></div>
<div id="out"></div>
<script>
{js}</script>
</body>
</html>
'''
io.open(OUT, 'w', encoding='utf-8', newline='\n').write(page)
print(len(page))
from PIL import Image
E = next(p for p in (r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe', r'C:\Program Files\Microsoft\Edge\Application\msedge.exe') if os.path.exists(p))
U = 'file:///' + OUT.replace(' ', '%20')
def shot(name, q, w, h):
    subprocess.run([E, '--headless=new', '--disable-gpu', f'--screenshot={SP}{name}.png', f'--window-size={w},{h}', '--virtual-time-budget=5000', f'--user-data-dir={SP}edge', U + '?' + q], capture_output=True)
    return Image.open(f'{SP}{name}.png').convert('RGB')
def join(name, ims, vert=False):
    W = max(i.width for i in ims) if vert else sum(i.width + 14 for i in ims)
    H = sum(i.height + 14 for i in ims) if vert else max(i.height for i in ims)
    o = Image.new('RGB', (W, H), 'white'); p = 0
    for i in ims:
        o.paste(i, (0, p) if vert else (p, 0)); p += (i.height if vert else i.width) + 14
    o.save(SP + name + '.png')
ph = lambda n, q: shot(n, q + '&ph=1', 900, 920).crop((230, 60, 650, 890))
for w in sys.argv[1:]:
    if w == 'cd':
        for s, z in (('A', 'neuralware'), ('B', 'cyberarms'), ('C', 'cyberoptics')): shot('c' + s, f'st={s}&v=cyber&ph=0&z={z}', 1300, 890)
    if w == 'cp':
        join('cp1', [ph('x' + s, f'st={s}&v=cyber') for s in 'ABC'])
        join('cp2', [ph('y' + s, f'st={s}&v=cyber&z={z}') for s, z in (('A', 'cyberarms'), ('B', 'cyberoptics'), ('C', 'cyberarms'))])
    if w == 'rest':
        join('rd', [shot('z' + s, f'st={s}&v={v}&ph=0', 1300, 890).resize((910, 623)) for s, v in (('B', 'combate'), ('B', 'nuevo'), ('C', 'combate'))], True)
        join('rp', [ph('w1', 'st=A&v=combate'), ph('w2', 'st=B&v=nuevo'), ph('w3', 'st=B&v=estado'), ph('w4', 'st=C&v=combate')])
    if w == 'cc':
        shot('cC0', 'st=C&v=cyber&ph=0', 1300, 890)

    if w == 'all':
        join('a1', [shot('k' + str(i), q + '&ph=0', 1300, 890).crop((0, 60, 1285, 890)) for i, q in enumerate(('st=A&v=combate&roll=1', 'st=A&v=cyber&z=cyberarms', 'st=A&v=nuevo'))], True)
        join('b1', [shot('l' + str(i), q + '&ph=0', 1300, 890).crop((0, 60, 1285, 890)) for i, q in enumerate(('st=B&v=combate&roll=1', 'st=B&v=cyber&z=cyberarms', 'st=B&v=nuevo'))], True)
        join('p1', [ph('m' + str(i), 'st=A&v=' + q) for i, q in enumerate(('nuevo', 'combate', 'cyber'))])
        join('p2', [ph('n' + str(i), 'st=B&v=' + q) for i, q in enumerate(('nuevo', 'combate', 'cyber'))])
        join('p3', [ph('o' + str(i), q) for i, q in enumerate(('st=A&v=combate&roll=1', 'st=B&v=combate&roll=1', 'st=B&v=ficha'))])
