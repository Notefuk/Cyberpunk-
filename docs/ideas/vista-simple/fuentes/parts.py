import json,base64,io
from PIL import Image
m=json.load(open('bh.json'));d=open('bh.raw','rb').read();W,H=m['W'],m['H']
L=Image.open('bh_l.png');I=Image.frombytes('L',(W,H),d[1::2])
R=W/84;k=2.85;out=''
L=L.point(lambda v:min(255,int(255*(v/255)**.82)))
for i,n in enumerate(('head','torso','arms','legs'),1):
    M=I.point(lambda v:255 if v==i else 0);x=Image.new('L',(W,H));x.paste(L,(0,0),M)
    b=M.getbbox();b=(max(0,b[0]-2),max(0,b[1]-2),min(W,b[2]+2),min(H,b[3]+2));c=x.crop(b).convert('RGB');f=io.BytesIO();c.save(f,'WEBP',quality=82,method=6)
    X,Y,w,h=150+(b[0]/R-42)*k,6+b[1]/R*k,(b[2]-b[0])/R*k,(b[3]-b[1])/R*k
    g=f'x="{X:.2f}" y="{Y:.2f}" width="{w:.2f}" height="{h:.2f}"'
    out+=f'<mask id="m-{n}" maskUnits="userSpaceOnUse" {g}><image {g} preserveAspectRatio="none" href="data:image/webp;base64,{base64.b64encode(f.getvalue()).decode()}"/></mask>|<g data-part="{n}"><rect {g} mask="url(#m-{n})"/></g>\n'
    print(n,g,len(f.getvalue()))
open('parts.txt','w').write(out)
