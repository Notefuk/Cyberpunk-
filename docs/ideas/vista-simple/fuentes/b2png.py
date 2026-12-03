import sys,json
from PIL import Image
n=sys.argv[1];m=json.load(open(n+'.json'));d=open(n+'.raw','rb').read()
L=Image.frombytes('L',(m['W'],m['H']),d[0::2]);
from PIL import ImageDraw,ImageFilter
R=m['W']/84;q=4
def paint(pts,w,val,blur=.12):
    # trazo en cm, espejado
    M=Image.new('L',(L.width,int(30*R)),0);M=M.resize((M.width*2,M.height*2));dr=ImageDraw.Draw(M)
    for s in (1,-1):
        P=[((42+s*x)*R*2,(184-y)*R*2) for x,y in pts]
        for k in range(len(P)-1):
            for t in range(24):
                u=(k+t/24)/(len(P)-1);x=P[k][0]+(P[k+1][0]-P[k][0])*t/24;y=P[k][1]+(P[k+1][1]-P[k][1])*t/24;r=(w[0]+(w[1]-w[0])*u)*R;dr.ellipse((x-r,y-r,x+r,y+r),fill=255)
    M=M.filter(ImageFilter.GaussianBlur(blur*R*2)).resize((L.width,int(30*R)));L.paste(val,(0,0),M)
def arc(x0,y0,x1,y1,h,n=8): return [(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n+h*4*(i/n)*(1-i/n)) for i in range(n+1)]
paint(arc(1.5,171.1,5.1,171.1,.65),(.36,.16),22)
paint(arc(1.6,168.9,4.6,169,-.45),(.12,.2),12,.07)
paint(arc(1.8,169.9,4.4,169.9,.35),(.07,.07),40,.08)
paint(arc(0,163,1.9,162.95,-.05),(.14,.09),14,.07)
paint([(.55,165.75),(1,165.85)],(.2,.16),16,.1)
L.save(n+'_l.png')
I=Image.new('RGB',L.size,(8,12,20));I.paste(Image.new('RGB',L.size,(90,230,255)),mask=L);I.save(n+'.png')
h=I.crop((m['W']//2-int(m['W']*.16),0,m['W']//2+int(m['W']*.16),int(m['H']*.2)));h=h.resize((h.width*3,h.height*3));h.save(n+'_head.png')
o=Image.new('RGB',(I.width+h.width+10,max(I.height,h.height)));o.paste(I,(0,0));o.paste(h,(I.width+10,0));o.save(n+'_v.png')
