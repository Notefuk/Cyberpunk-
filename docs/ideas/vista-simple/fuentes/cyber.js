/* cyberware: zonas de la app, con su punto en el cuerpo (viewBox 20 0 260 556) */
Object.assign(P,{brain:'M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V6a3 3 0 00-3-2zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1',arm:'M5 3l4 2 1 6 6 5 3-1M5 3L3 9l3 5 8 7 5-1 2-3-2-2',organ:'M12 20C5 15 3 12 3 8.500A4.5 4.5 0 0112 7a4.5 4.5 0 019 1.500c0 3.5-2 6.5-9 11.500z',eye:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z',ear:'M7 10a5 5 0 0110 0c0 4-4 4-4 8a3 3 0 01-5 2M10 11a2 2 0 014 0',leg:'M9 2v9l-1 9h8l4 1M15 2l-1 9-1 6',borg:'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',star:'M12 3l2.5 6.500L21 12l-6.5 2.500L12 21l-2.5-6.500L3 12l6.5-2.500z',back:'M15 5l-7 7 7 7'});
const ZN={
 neuralware:{t:'Cerebro',o:'Neuralware',i:'brain',n:4,x:150,y:19,z:84,d:'Reflejos, chips y conexión directa con tus aparatos.'},
 cyberarms:{t:'Brazos',o:'Cyberarms',i:'arm',n:4,x:73,y:212,z:190,d:'Brazos de reemplazo, con armas o herramientas adentro.'},
 internal:{t:'Órganos',o:'Internal Body',i:'organ',n:4,x:140,y:150,z:170,d:'Mejoras internas. No se ven desde afuera.'},
 external:{t:'Piel',o:'External Body',i:'shield',n:3,x:126,y:214,z:190,d:'Blindaje y placas bajo la piel.'},
 cyberoptics:{t:'Ojos',o:'Cyberoptics',i:'eye',n:4,x:158.7,y:47,z:84,d:'Visión nocturna, miras y grabación.'},
 cyberaudio:{t:'Oídos',o:'Cyberaudio',i:'ear',n:4,x:174,y:58,z:84,d:'Oído fino, radio y teléfono interno.'},
 borgware:{t:'Estructura',o:'Borgware',i:'borg',n:3,x:160,y:108,z:170,d:'Cambios grandes al cuerpo. Es lo que más Humanidad cuesta.'},
 cyberlegs:{t:'Piernas',o:'Cyberlegs',i:'leg',n:4,x:178,y:388,z:240,d:'Piernas de reemplazo, saltos y cuchillas.'},
 fashionware:{t:'Estética',o:'Fashionware',i:'star',n:7,x:209,y:128,z:150,d:'Puro estilo: no cuesta Humanidad.'}};
const ZK=Object.keys(ZN),ZL=['neuralware','cyberarms','internal','external'],ZR=['cyberoptics','cyberaudio','borgware','cyberlegs'];
/* nombre, qué hace, pérdida de Humanidad, precio, pieza que hace falta */
const CAT={neuralware:[['Neural Link','Nervios artificiales. Hace falta para el resto del Neuralware.','2d6',500],['Sandevistan','Lo activás con una acción: +3 a la iniciativa por 1 minuto. Después espera 1 hora.','2d6',500,'Neural Link'],['Interface Plugs','Enchufes para manejar con la mente Smartguns, Cyberdecks y vehículos.','2d6',500,'Neural Link'],['Chipware Socket','Ranura para poner y sacar chips de skill.','2d6',500,'Neural Link']],
 cyberarms:[['Cyberarm','Brazo de reemplazo, con mano y 4 espacios para opciones.','2d6',500],['Popup Melee Weapon','Arma cuerpo a cuerpo escondida en el brazo.','2d6',500,'Cyberarm'],['Popup Shield','Escudo plegable de 10 HP en el brazo.','2d6',500,'Cyberarm']],
 internal:[['Nasal Filters','Inmune a gases y humo que se respiran.','1d6/2',100],['Enhanced Antibodies','Recuperás el doble de HP por día de descanso.','1d6/2',500]],
 external:[['Skin Weave','SP 7 en cuerpo y cabeza. Se repara solo cada día.','2d6',500],['Subdermal Armor','SP 11 en cuerpo y cabeza. Se repara solo cada día.','4d6',1000]],
 cyberoptics:[['Cybereye','Ojo artificial con 3 espacios para opciones.','2d6',100],['Targeting Scope','+1 a los Aimed Shots.','1d6',500,'Cybereye']],
 cyberaudio:[['Cyberaudio Suite','Base de oído artificial, con 3 espacios para opciones.','2d6',500],['Amplified Hearing','+2 a Perception para escuchar.','1d6',100,'Cyberaudio Suite'],['Internal Agent','Tu Agent adentro de la cabeza, por voz.','1d6',100,'Cyberaudio Suite']],
 borgware:[['MultiOptic Mount','Soporte para hasta 5 Cybereyes más.','4d6',1000],['Artificial Shoulder Mount','Soporte para dos Cyberarms más.','4d6',1000]],
 cyberlegs:[['Cyberleg','Pierna de reemplazo, con pie y 3 espacios para opciones.','1d6',100]],
 fashionware:[['Light Tattoo','Tatuaje que brilla bajo la piel. Con 3 o más, +2 a Wardrobe & Style.','0',100],['Biomonitor','Muestra tus signos vitales. Se conecta al Agent.','0',100],['Techhair','Pelo artificial que cambia de color y brilla.','0',100],['EMP Threading','Líneas plateadas de circuito por todo el cuerpo.','0',10]]};
const CY={in:{neuralware:['Neural Link','Sandevistan'],cyberarms:['Cyberarm'],internal:['Nasal Filters'],external:[],cyberoptics:['Cybereye'],cyberaudio:[],borgware:[],cyberlegs:[],fashionware:['Light Tattoo']},hum:40,max:60,eb:1240,z:null,msg:'',vb:null};
const money=()=>String(CY.eb).replace(/(?=(...)+$)/g,(m,g,o)=>o?'.':'')+' €$',has=n=>ZK.some(k=>CY.in[k].includes(n)),zcount=k=>CY.in[k].length;
function hlRoll(h){if(h==='0')return 0;if(h==='1d6/2')return Math.ceil(d(6)/2);let t=0;for(let i=0;i<+h[0];i++)t+=d(6);return t}
function install(k,i){const c=CAT[k][i];if(!c||CY.eb<c[3]||has(c[0])||zcount(k)>=ZN[k].n)return;const l=hlRoll(c[2]);CY.eb-=c[3];CY.in[k].push(c[0]);CY.hum=Math.max(0,CY.hum-l);if(l)CY.max-=k==='borgware'?4:2;CY.hum=Math.min(CY.hum,CY.max);ST.EMP=Math.floor(CY.hum/10);CY.msg=c[0]+' instalado. '+(l?'Perdiste '+l+' de Humanidad.':'No perdiste Humanidad.')}
/* implantes que se iluminan en el cuerpo */
const IMP={neuralware:'<path d="M141 27q0-11 9-11t9 11M144 30q0-9 6-9t6 9M150 16v16"/><path class="dash" d="M150 88V262"/>',
 cyberarms:'<path d="M83 135l12 5M74 176l14 5M58 244l12 3M82 150l-8 42-12 50"/>',
 internal:'<path d="M146 126q-18 6-18 32 0 14 16 8zM154 126q18 6 18 32 0 14-16 8z"/><path d="M150 98v28M150 118l-5 9M150 118l5 9"/>',
 external:'<path d="M118 112l14-6M182 112l-14-6M120 190l13 4M120 206l13 4M180 190l-13 4M180 206l-13 4M132 100h36M134 236h32"/>',
 cyberoptics:'<circle cx="158.7" cy="48.8" r="4.2"/><circle class="dot" cx="158.7" cy="48.8" r="1.7"/><path d="M163 48.800h5"/>',
 cyberaudio:'<path d="M170 46q5 6 0 12M174 43q7 9 0 18"/>',
 borgware:'<path d="M98 112q10-12 30-10M202 112q-10-12-30-10M134 262h32M150 100v170"/><circle cx="104" cy="118" r="8"/><circle cx="196" cy="118" r="8"/>',
 cyberlegs:'<path d="M176 280l3 96 5 120M168 384h20M172 500h18"/><circle cx="179" cy="384" r="8"/>',
 fashionware:'<path d="M196 112q12 6 10 18t8 20M202 108q12 8 10 20t6 18M193 120q8 6 7 14"/>'};
const imps=()=>ZK.map(k=>zcount(k)||CY.z===k?`<g class="imp ${zcount(k)?'on':''} ${CY.z===k?'sel':''}">${IMP[k]}</g>`:'').join('');
const CG=()=>zcount('cyberarms')?'ca':'';
const bodyX=()=>`<use href="#body"/>${imps()}`;
/* piezas compartidas */
const slots=(k,m=9)=>`<span class="slots" aria-hidden="true">${Array.from({length:Math.min(m,ZN[k].n)},(_,i)=>`<i class="${i<zcount(k)?'f':''}">${i<zcount(k)?ic(ZN[k].i):''}</i>`).join('')}</span>`;
const zlab=k=>`${ZN[k].t}, ${zcount(k)} de ${ZN[k].n}`;
const hum=()=>`<div class="hum"><span><span class="num">${CY.hum}</span><span class="mu"> de ${CY.max} Humanidad</span></span><div class="hpb2"><i style="width:${CY.hum/CY.max*100}%"></i></div><span class="mu s">EMP ${ST.EMP}. Con menos de ${ST.EMP*10} baja a ${Math.max(0,ST.EMP-1)}.</span></div>`;
const zcard=k=>`<button type="button" class="zc" data-a="zn:${k}" ${pr(CY.z===k)} aria-label="${zlab(k)}"><span class="zt"><b>${ZN[k].t}</b><span class="mu s">${zcount(k)}/${ZN[k].n}</span></span>${slots(k)}</button>`;
const zdot=(k,x,y)=>`<button type="button" class="zd ${zcount(k)?'on':''}" data-a="zn:${k}" ${pr(CY.z===k)} style="left:${x}px;top:${y}px" aria-label="${zlab(k)}" title="${ZN[k].t}"><i>${zcount(k)||''}</i></button>`;
/* tablero: cuerpo al medio, tarjetas a los lados y líneas hasta cada punto */
function board(w,h,cw,ch){const gap=(h-ch*4)/3,k=h/548,cx=w/2,px=z=>cx+(ZN[z].x-150)*k,py=z=>(ZN[z].y-2)*k;let ln='',cards='',dots='';
 [[ZL,0],[ZR,1]].forEach(([l,r])=>l.forEach((z,i)=>{const y=i*(ch+gap),ly=y+24,x0=r?w-cw:cw,dx=px(z),dy=py(z),s=r?1:-1,ex=dx+s*Math.min(Math.abs(ly-dy),Math.abs(x0-dx)-8);ln+=`<path class="${CY.z===z?'sel':zcount(z)?'on':''}" d="M${x0} ${ly}H${ex}L${dx} ${dy}"/>`;cards+=`<div style="position:absolute;top:${y}px;${r?'right':'left'}:0;width:${cw}px;height:${ch}px">${zcard(z)}</div>`;dots+=zdot(z,dx,dy)}));
 dots+=zdot('fashionware',px('fashionware'),py('fashionware'));
 return `<div class="board" style="width:${w}px;height:${h}px"><svg class="ln" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${ln}</svg><svg class="holo ${CG()}" viewBox="20 2 260 548" style="left:${cx-130*k}px;width:${260*k}px;height:${h}px" aria-hidden="true">${bodyX()}</svg>${cards}${dots}</div>`}
/* detalle de una zona */
function zone(){const k=CY.z;if(!k)return `<div class="zdet"><h2>Tu cuerpo</h2><p class="mu">Tocá una parte para ver qué tenés puesto y qué podés agregar.</p><ul class="gear">${ZK.flatMap(z=>CY.in[z].map(n=>`<li><button type="button" class="lk" data-a="zn:${z}"><b>${n}</b><br><span class="mu s">${ZN[z].t}</span></button></li>`)).join('')}</ul></div>`;
 const z=ZN[k],c=CAT[k],mine=c.filter(x=>CY.in[k].includes(x[0])),more=c.map((x,i)=>[x,i]).filter(([x])=>!has(x[0]));
 return `<div class="zdet"><div><h2>${z.t}</h2><p class="mu s">${z.o}. ${z.d}</p></div>${CY.msg?`<p class="done" aria-live="polite">${CY.msg}</p>`:''}<section><h3>Instalado</h3>${mine.length?mine.map(x=>`<div class="pc on">${ic(z.i)}<div><b>${x[0]}</b><p class="mu s">${x[1]}</p></div></div>`).join(''):'<p class="mu s">Nada todavía.</p>'}</section>${more.length?`<section><h3>Para agregar</h3>${more.map(([x,i])=>{const need=x[4]&&!has(x[4]),poor=CY.eb<x[3],no=need||poor||zcount(k)>=z.n;return `<div class="pc"><div><b>${x[0]}</b><p class="mu s">${x[1]}</p><p class="s">${need?`<span class="gold">Necesitás ${x[4]}</span>`:`${x[3]} €$, ${x[2]==='0'?'sin perder Humanidad':'−'+x[2]+' Humanidad'}`}</p></div>${need?'':b('inst:'+i,poor?'No alcanza':'Instalar','btn',no?'disabled':`aria-label="Instalar ${x[0]}"`)}</div>`}).join('')}</section>`:''}</div>`}
const wallet=()=>`<p class="wal"><span class="mu s">Plata</span> <b class="num gold">${money()}</b></p>`;
/* A: pestaña de la ficha en compu; lista con cuerpo en celular */
const Acy=()=>`<div class="cyA"><div class="cyh">${hum()}</div>${board(862,418,206,86)}</div>`;
const zrow=k=>`<button type="button" class="zr" data-a="zn:${k}" aria-label="${zlab(k)}">${ic(ZN[k].i)}<span><b>${ZN[k].t}</b><span class="mu s">${CY.in[k].join(', ')||'Libre'}</span></span></button>`;
const AcyP=()=>`<div class="cyAp"><div class="cyh">${hum()}</div><div class="duo"><svg class="holo ${CG()}" viewBox="38 4 148 548" preserveAspectRatio="xMinYMid slice" aria-hidden="true">${bodyX()}</svg><div class="sc" data-k="zr">${ZK.map(zrow).join('')}</div></div></div>`;
/* B: cuerpo grande, líneas y fichas */
const Bcy=()=>`<div class="cyB"><div>${board(852,664,230,112)}</div><aside><div class="cyh">${hum()}</div><div class="sc" data-k="zd">${zone()}</div></aside></div>`;
function BcyP(){const L=[['neuralware',8],['internal',100],['cyberarms',186],['external',290]],R=[['cyberoptics',8],['cyberaudio',84],['borgware',160],['fashionware',236],['cyberlegs',392]],k=.98,ox=187-150*k;
 const f=(l,r)=>l.map(([z,y])=>{const dx=ox+ZN[z].x*k,dy=ZN[z].y*k,x0=r?374-84:84,ly=y+30,s=r?1:-1,ex=dx+s*Math.min(Math.abs(ly-dy),Math.max(0,Math.abs(x0-dx)-4));return[`<path class="${zcount(z)?'on':''}" d="M${x0} ${ly}H${ex}L${dx} ${dy}"/>`,`<button type="button" class="zl ${r?'rt':''} ${zcount(z)?'on':''}" style="top:${y}px;${r?'right':'left'}:10px" data-a="zn:${z}" aria-label="${zlab(z)}"><b>${ZN[z].t}</b><span class="s">${zcount(z)}/${ZN[z].n}</span></button>`,zdot(z,dx,dy)]});
 const a=[...f(L,0),...f(R,1)];return `<div class="cyBp"><div class="cyh">${hum()}</div><div class="bodyw"><div class="inner"><svg class="ln" viewBox="0 0 374 548" width="374" height="548" aria-hidden="true">${a.map(x=>x[0]).join('')}</svg><svg class="holo ${CG()}" viewBox="20 0 260 556" style="left:${ox+20*k}px;top:0;width:${260*k}px;height:${556*k}px" aria-hidden="true">${bodyX()}</svg>${a.map(x=>x[2].replace('<button type="button"','<button type="button" tabindex="-1"')+x[1]).join('')}</div></div></div>`}
/* C: el cuerpo se acerca a la zona elegida */
const vbOf=()=>{const z=ZN[CY.z];return z?[z.x-z.z/2,z.y-z.z/2,z.z,z.z]:S.ph?[60,0,180,180]:[10,0,280,556]};
const zoom=()=>`<div class="zoom"><svg class="holo ${CG()}" id="zoom" viewBox="${(CY.vb||vbOf()).join(' ')}" aria-hidden="true">${bodyX()}</svg>${CY.z?b('zn:',ic('back')+'Ver todo','btn zb'):''}</div>`;
function animZoom(){const e=document.getElementById('zoom');if(!e){CY.vb=null;return}const a=CY.vb,t=vbOf();CY.vb=t;if(!a||matchMedia('(prefers-reduced-motion:reduce)').matches||a.join()===t.join())return e.setAttribute('viewBox',t.join(' '));const t0=performance.now();(function f(n){const p=Math.min(1,Math.max(0,(n-t0)/420)),q=1-Math.pow(1-p,3);e.setAttribute('viewBox',a.map((v,i)=>v+(t[i]-v)*q).join(' '));if(p<1&&e.isConnected)requestAnimationFrame(f)})(t0)}
const Ccy=()=>`<section class="cmd"><h1>Cyberware</h1><div class="cyh">${hum()}</div><div class="sc" data-k="zl">${ZK.map(k=>`<button type="button" class="row" data-a="zn:${k}" ${pr(CY.z===k)} aria-label="${zlab(k)}">${ic(ZN[k].i)}<span><b>${ZN[k].t}</b><br><span class="mu s">${CY.in[k].join(', ')||'Libre'}</span></span><span class="num">${zcount(k)}/${ZN[k].n}</span></button>`).join('')}</div></section><section class="cyC">${zoom()}<div class="sc" data-k="zd">${wallet()}${zone()}</div></section>`;
const CcyP=()=>`<div class="cyCp">${zoom()}<div class="hs" data-k="hs">${ZK.map(k=>b('zn:'+k,ic(ZN[k].i)+ZN[k].t,zcount(k)?'on':'',pr(CY.z===k))).join('')}</div><div class="sc" data-k="zd">${CY.z?'':`<div class="cyh">${hum()}</div>`}${zone()}</div></div>`;
