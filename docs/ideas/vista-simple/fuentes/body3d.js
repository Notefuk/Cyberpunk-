// Cuerpo original hecho con volumenes suaves (SDF), en cm. Uso: node body3d.js <px/cm> <salida>
const fs=require('fs'),R=+process.argv[2]||4,OUT=process.argv[3]||'body';
const P=[];let G='torso';
const C=(a,b,r1,r2,k=2,s=1)=>P.push({g:G,t:0,a,d:[b[0]-a[0],b[1]-a[1],b[2]-a[2]],r1,r2,k,s});
// elipsoide: centro, radios, giro en z (grados)
const L=(c,r,k=2,rot=0,s=1)=>{const q=rot*Math.PI/180;P.push({g:G,t:1,c,r,k,s,cs:Math.cos(q),sn:Math.sin(q)})};
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),add=(a,b,m=1)=>a.map((v,i)=>v+b[i]*m);
G='torso';
C([0,160,-2],[0,147,-2.5],4.7,5.5,3);C([4.6,162,-1.2],[1.2,149,3.4],1.1,1,1.8);C([2.5,155,-4.5],[15,149,-3],3.2,3,4);
L([0,133,-.5],[14.3,20,10],5);C([6,146,-1],[15,145,-1],4.5,4.5,5);
L([7.6,138.6,4.9],[8.6,6.6,4],3,14);C([2,148.6,4.4],[16,150,1.2],.9,1,1.2);
C([13.5,138,-3],[10,119,-3],4.8,3.4,4);
L([0,113,-.3],[11,18,7.6],5);
for(const[y,r]of[[123.5,3],[117,3.1],[110.3,3.3]])L([3.2,y,5.2],[3.1,r+.5,2],1.7);
L([3.2,100.5,5.6],[3.4,7,2.4],1.2,-8);C([9.4,119,1.5],[9.6,106,1],2.2,2.6,4);
for(let i=0;i<4;i++)C([9.4,126-i*3.8,4.7-i*.3],[12.2,128.4-i*3.8,1.3],.4,.5,2.6);
L([0,97,-.6],[14,12,8.6],6);C([10.2,99,4.2],[3,90.5,5.4],.8,1,3);L([0,90.5,3],[3.8,5,3.8],3.5);
G='head';
L([0,171.8,-1.3],[7.15,8.7,9],2);L([0,166,1.2],[5.7,8.8,7],3);C([5.5,164.4,-.6],[2,158.9,5],1.5,1.5,2.4);L([0,158.9,5.8],[1.9,1.5,1.7],1.8);
C([4.6,166.9,4.6],[6,168.2,1.4],1.3,1.1,2);
L([3.1,169.4,8.9],[2.5,1.6,1.8],2,0,-1);L([3.05,169,5.7],[1.6,1.2,1.35],.7);
C([.8,171.3,6.6],[4.6,171.6,5.2],.5,.4,1.8);C([0,171,6.6],[0,166.6,8.7],.5,.65,1.4);L([.85,166.1,7.7],[.6,.5,.8],.9);
L([0,163,6.3],[2.8,2.4,1.5],2);L([0,163.35,7.4],[1.8,.4,.6],.7);L([0,162.45,7.35],[1.5,.5,.65],.7);
L([7.1,168,-.8],[.7,2.9,1.8],.5,-8);
L([0,174,-2.5],[7.75,8.5,8.9],.35);C([6.9,172,-1],[7,168.8,-2.6],.7,.5,.5);
G='arms';
const sh=[19,146,-1],el=[26.5,117.5,-2],wr=[32,92.5,1.5];
L([19.6,144.8,-.8],[5,7.8,5.5],4.5,16);C(sh,el,4.5,3.5,3);
C(add(mix(sh,el,.38),[-.2,0,2.2]),add(mix(sh,el,.76),[0,0,1.8]),3,2.4,1.3);C(add(mix(sh,el,.35),[1.6,0,-2]),add(mix(sh,el,.75),[.8,0,-2]),3,2.2,1.6);
C(el,wr,3.5,2.35,2);C(add(mix(el,wr,-.05),[1.4,0,1]),add(mix(el,wr,.5),[.9,0,.8]),2.6,1.8,1.8);C(add(mix(el,wr,.08),[-1.5,0,.4]),add(mix(el,wr,.55),[-.7,0,0]),2.5,1.7,1.8);
// mano: pulgar hacia adelante y adentro
const hd=[.17,-.975,.12],wa=[-.8,-.1,.6],pa=add(wr,hd,1);
for(let i=0;i<4;i++){const o=2.5-i*1.65,k0=add(add(wr,wa,o*.65),hd,1.5),k1=add(add(wr,wa,o),hd,[9.6,9.9,9.5,8.7][i]);C(k0,k1,1.35,1.15,1.3);
 const ln=[7.3,8.2,7.6,5.9][i];let p=k1,dir=add(hd,[-.12,0,.05]);for(const f of[.46,.31,.23]){const q=add(p,dir,ln*f);C(p,q,.98-.05*(i===3),.84,.28);p=q;dir=add(dir,[-.16,.02,.02])}}
C(add(add(wr,wa,1.4),hd,2),add(add(wr,wa,4),hd,6),1.6,1.25,1.4);C(add(add(wr,wa,4),hd,6),add(add(wr,wa,5),hd,9.2),1.1,.95,.4);C(add(add(wr,wa,5),hd,9.2),add(add(wr,wa,5),hd,12),.95,.75,.3);
G='legs';
C([8.2,93,-.5],[10.2,52,0],8,4.8,3.5);C([12.2,89,.5],[13,62,1.8],4.4,2.9,3);C([9.3,87,3.4],[10.2,60,3.4],3.7,2.4,1.5);C([6,80,0],[6.7,64,1],3.6,2.9,2.5);L([7.2,59.5,2.5],[2.7,5,2.8],1.3,8);L([13.1,61,2.2],[2,4.6,2.6],1.3,-6);
L([10.3,50.2,3.2],[2.7,3.2,2.3],1.2);C([10.3,50,0],[10.6,45,-.2],4.7,4.2,2);
C([10.6,45,-.6],[11.4,9,-1.5],4.3,2.7,2);L([8.4,35.5,-2.4],[3.5,9.5,4],2,3);L([13.4,37,-2.2],[2.9,9,3.8],2,-3);C([10,44,2.6],[11,13,.6],1.35,1.1,1.3);
L([8.7,9,-.8],[1.3,1.6,1.6],1);L([14.1,7.9,-1.2],[1.1,1.6,1.5],1);
C([11.4,4.4,-4],[12.6,3.6,6],3.1,2.5,2.5);C([11,6,1],[12,3,10],2.4,1.7,2);C([10.6,2.1,9],[10.4,1.7,15.4],1.8,1.5,.8);for(let i=0;i<4;i++)C([12.6+i*1.25,2,8.5-i*.6],[13+i*1.5,1.3,14.8-i*1.2],1.2,.85,.7);
for(const p of P)if(!p.t)p.dd=p.d[0]**2+p.d[1]**2+p.d[2]**2;
const prim=(p,x,y,z)=>{if(p.t){let X=x-p.c[0],Y=y-p.c[1],Z=z-p.c[2];const u=X*p.cs+Y*p.sn,v=Y*p.cs-X*p.sn,a=u/p.r[0],b=v/p.r[1],c=Z/p.r[2],k0=Math.sqrt(a*a+b*b+c*c);if(k0<1e-4)return-Math.min(...p.r);const e=a/p.r[0],f=b/p.r[1],g=c/p.r[2];return k0*(k0-1)/Math.sqrt(e*e+f*f+g*g)}
 const X=x-p.a[0],Y=y-p.a[1],Z=z-p.a[2],h=Math.max(0,Math.min(1,(X*p.d[0]+Y*p.d[1]+Z*p.d[2])/p.dd)),a=X-p.d[0]*h,b=Y-p.d[1]*h,c=Z-p.d[2]*h;return Math.sqrt(a*a+b*b+c*c)-p.r1-(p.r2-p.r1)*h};
const GS=['head','torso','arms','legs'],by=GS.map(g=>P.filter(p=>p.g===g)),JK=[0,1.8,2.2,2];
const grp=(l,x,y,z)=>{let d=1e3;for(const p of l){const e=prim(p,x,y,z),k=p.k;if(p.s<0){const h=Math.max(0,k-Math.abs(-e-d))/k;d=Math.max(d,-e)+h*h*k*.25}else{const h=Math.max(0,k-Math.abs(d-e))/k;d=Math.min(d,e)-h*h*k*.25}}return d};
const bb=[[0,154,182.5],[0,80,166],[0,70,156],[0,-2,104]];let ID=0;
const map=(x,y,z)=>{x=Math.sqrt(x*x+.02);let d=1e3,m=1e3;for(let i=0;i<4;i++){if(y<bb[i][1]-3||y>bb[i][2]+3)continue;if(i===2&&x<8)continue;const e=grp(by[i],x,y,z);if(e<m){m=e;ID=i}const k=JK[i]||1.8,h=Math.max(0,k-Math.abs(d-e))/k;d=Math.min(d,e)-h*h*k*.25}return d};
const X0=-42,X1=42,Y0=-2,Y1=184,W=Math.round((X1-X0)*R),H=Math.round((Y1-Y0)*R),HW=W/2;
const dep=new Float32Array(W*H).fill(-99),id=new Uint8Array(W*H).fill(9),nx=new Float32Array(W*H),ny=new Float32Array(W*H),nz=new Float32Array(W*H);
for(let j=0;j<H;j++)for(let i=HW;i<W;i++){const x=X0+(i+.5)/R,y=Y1-(j+.5)/R;let z=19,hit=0;for(let s=0;s<90&&z>-16;s++){const d=map(x,y,z);if(d<.012){hit=1;break}z-=Math.max(.012,d*.8)}if(!hit)continue;const p=ID,e=.07;let a=map(x+e,y,z)-map(x-e,y,z),b=map(x,y+e,z)-map(x,y-e,z),c=map(x,y,z+e)-map(x,y,z-e);const l=Math.hypot(a,b,c)||1;a/=l;b/=l;c/=l;
 for(const[q,s]of[[j*W+i,1],[j*W+W-1-i,-1]]){dep[q]=z;id[q]=p;nx[q]=a*s;ny[q]=b;nz[q]=c}}
const out=Buffer.alloc(W*H*2);
for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const q=j*W+i;if(id[q]>8)continue;const N=nz[q],rim=Math.pow(1-Math.max(0,N),1.7);
 const key=Math.max(0,nx[q]*-.45+ny[q]*.5+N*.74),s=Math.max(1,Math.round(R*.35));const gx=(q+s<W*H&&id[q+s]<9?nx[q+s]:nx[q])-(id[q-s]<9?nx[q-s]:nx[q]),gy=(q+s*W<W*H&&id[q+s*W]<9?ny[q+s*W]:ny[q])-(q>s*W&&id[q-s*W]<9?ny[q-s*W]:ny[q]);
 const cv=-(gx-gy);// >0: surco
 const crease=Math.min(1,Math.max(0,cv)*1.1),ridge=Math.min(1,Math.max(0,-cv)*.8);
 const y=Y1-(j+.5)/R,w=y+dep[q]*.28,f=Math.abs(((w/1.5)%1+1)%1-.5)*2,line=Math.max(0,1-(1-f)*1.5*R/ (1.15*Math.max(1,1)) );
 let ed=0;for(const o of[1,-1,W,-W])if(dep[q]-dep[q+o]>1.1)ed=1;
 const hair=id[q]===0&&y>171&&dep[q]<8&&((y-174)/8.5)**2+(dep[q]+2.5)**2/79+((X0+(i+.5)/R)/7.75)**2<1.06&&Math.abs(((y-174)/8.5)**2+(dep[q]+2.5)**2/79+((X0+(i+.5)/R)/7.75)**2-1)<.05;let v=.02+.34*key**3+.75*rim+.3*ridge-.3*crease+.1*line*(.4+key)+(ed?.35:0)-(hair?.14:0);
 out[q*2]=Math.max(6,Math.min(255,v*255));out[q*2+1]=id[q]+1}
fs.writeFileSync(OUT+'.raw',out);fs.writeFileSync(OUT+'.json',JSON.stringify({W,H}));console.log(W,H,P.length);
