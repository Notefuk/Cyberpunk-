import io,subprocess,os,html,re,sys
sys.stdout.reconfigure(encoding='utf-8')
SP=os.path.dirname(os.path.abspath(__file__))+'/'
t=io.open('D:/Documentos/CP RED TEST ANTIGRAVITY/ui-test/omni-deck-vista-simple-v4.html',encoding='utf-8').read()
js='''<script>window.addEventListener('load',()=>{const L=[];window.onerror=(m,s,l)=>L.push('ERROR '+m+' '+l);let n=0;
const visit=(st,ph)=>{for(const v of ['nuevo','inicio','combate','ficha','estado','cyber','equipo','mas']){run('st:'+st);run('ph:'+ph);run('v:'+v);
 const acts=[...new Set([...out.querySelectorAll('[data-a]')].map(x=>x.dataset.a))];
 for(const a of acts){run('st:'+st);run('ph:'+ph);run('v:'+v);const el=[...out.querySelectorAll('[data-a]')].find(x=>x.dataset.a===a);if(!el){continue}try{el.click();n++;const r=out.firstElementChild;if(/undefined|NaN/.test(r.innerText))L.push('texto malo '+st+ph+v+' '+a);
  const bx=r.getBoundingClientRect();for(const x of r.querySelectorAll('button,h1,h2,p')){if(x.closest('.hs,.car,.sc,svg,.bodyw'))continue;const q=x.getBoundingClientRect();if(q.width&&(q.right>bx.right+2||q.bottom>bx.bottom+2)&&!x.closest('.sheet'))L.push('se sale '+st+ph+S.v+' ['+x.innerText.slice(0,20)+'] '+a)}}catch(e){L.push('EXC '+st+ph+v+' '+a+' '+e.message)}}}};
for(const st of 'ABC')for(const ph of [0,1])visit(st,ph);
run('st:C');run('ph:0');run('v:combate');const K=k=>document.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));const K2=k=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
K2('2');L.push('tecla 2 -> '+S.cmd);W.forEach(g=>g.am=g.max);S.r=0;const c=S.log.length?S.log[0].id:0;document.activeElement.blur();K2('Enter');L.push('Enter tira -> '+(S.log[0].id>c)+' '+S.log[0].n+' '+S.log[0].t);
S.hp=28;S.sp={head:11,body:11};S.dmg=18;S.zone='head';hurt();L.push('18 a la cabeza con SP 11 -> HP '+S.hp+' SP '+S.sp.head);S.hp=19;L.push('con 19 HP Shoulder Arms -> '+base('Shoulder Arms'));
run('st:B');run('ph:0');run('v:cyber');for(const z of ZK){run('zn:'+z);let g=0;while(g++<9){const x=out.querySelector('[data-a^="inst:"]:not([disabled])');if(!x)break;x.click();L.push(CY.msg+' HUM '+CY.hum+'/'+CY.max+' EMP '+ST.EMP+' '+money());if(CY.eb<0||CY.hum>CY.max)L.push('MAL')}}for(const s of 'ABC')for(const p of [0,1]){run('st:'+s);run('ph:'+p);run('v:cyber');for(const z of ZK){run('zn:'+z);if(/undefined|NaN/.test(out.innerText))L.push('texto malo '+s+p+z);if(S.sheet)run('close')}}document.body.innerHTML='<pre id=R>clicks '+n+' | '+[...new Set(L)].slice(0,40).join(' | ').replace(/</g,'&lt;')+'</pre>'})</script></body>'''
io.open(SP+'t2.html','w',encoding='utf-8').write(t.replace('</body>',js))
E=r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
r=subprocess.run([E,'--headless=new','--disable-gpu','--dump-dom','--window-size=1300,950','--virtual-time-budget=20000','--user-data-dir='+SP+'edge','file:///'+SP.replace(chr(92),'/')+'t2.html'],capture_output=True).stdout.decode('utf-8','ignore')
m=re.search(r'<pre id="R">([\s\S]*?)</pre>',r); print(html.unescape(m.group(1)) if m else r[-800:])
E2=[E,'--headless=new','--disable-gpu','--screenshot='+SP+'real.png','--window-size=500,850','--virtual-time-budget=4000','--user-data-dir='+SP+'edge','file:///D:/Documentos/CP%20RED%20TEST%20ANTIGRAVITY/ui-test/omni-deck-vista-simple-v4.html']
subprocess.run(E2,capture_output=True)
