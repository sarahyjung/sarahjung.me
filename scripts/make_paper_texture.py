"""Generates an original crumpled-receipt-paper texture (seamless vertically)."""
import numpy as np, sys
from PIL import Image, ImageFilter
OUT = sys.argv[1] if len(sys.argv) > 1 else 'crumpled-paper.jpg'
W,H=1212,1700; ext=int(H*0.35); HH=H+ext
rng=np.random.default_rng(483)
h=np.zeros((HH,W),np.float32)
def fold(L,amp):
    cx,cy=rng.uniform(-50,W+50),rng.uniform(-50,HH+50)
    ang=rng.uniform(0,np.pi); nx,ny=np.cos(ang),np.sin(ang)
    R=int(L*2.2); x0,x1=max(0,int(cx-R)),min(W,int(cx+R)); y0,y1=max(0,int(cy-R)),min(HH,int(cy+R))
    if x0>=x1 or y0>=y1: return
    y,x=np.mgrid[y0:y1,x0:x1].astype(np.float32)
    d=(x-cx)*nx+(y-cy)*ny; along=-(x-cx)*ny+(y-cy)*nx
    win=np.exp(-(along/L)**2-(d/(L*0.7))**2)
    h[y0:y1,x0:x1]+=amp*rng.choice([-1,1])*np.abs(d)*win
for i in range(140): fold(rng.uniform(250,600),rng.uniform(.04,.09))
for i in range(700): fold(rng.uniform(70,220),rng.uniform(.05,.12))
for i in range(1600): fold(rng.uniform(20,70),rng.uniform(.04,.10))
t=np.linspace(0,1,ext)[:,None]
h[:ext]=h[:ext]*t+h[H:H+ext]*(1-t); h=h[:H]
gy,gx=np.gradient(h)
norm=np.sqrt(gx**2+gy**2+1)
shade=(gx*0.45+gy*0.55+0.70)/norm
lo,hi=np.percentile(shade,1),np.percentile(shade,99.5)
shade=np.clip((shade-lo)/(hi-lo),0,1)
grain=np.asarray(Image.fromarray((rng.standard_normal((H,W))*40+128).clip(0,255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(np.float32)/255-0.5
base=0.80+0.20*shade+grain*0.03
img=np.stack([base*244,base*244,base*242],-1).clip(0,255).astype(np.uint8)
Image.fromarray(img).filter(ImageFilter.GaussianBlur(0.6)).save(OUT,quality=80)
