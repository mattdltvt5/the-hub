"""Terrarium elevation tiles (USGS 3DEP on AWS Open Data) -> raw/dem_ll.npz"""
import io, math, numpy as np, urllib.request, concurrent.futures as cf
from PIL import Image
Z=15; W,S,E,N=-71.108,42.334,-71.033,42.376
def t(lon,lat):
    n=2**Z; return (lon+180)/360*n,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
x0,y0=map(int,t(W,N)); x1,y1=map(int,t(E,S))
def get(a):
    x,y=a; d=urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png",timeout=30).read()
    im=np.asarray(Image.open(io.BytesIO(d)).convert('RGB')).astype(float); return a,im[...,0]*256+im[...,1]+im[...,2]/256-32768
out=np.zeros(((y1-y0+1)*256,(x1-x0+1)*256))
with cf.ThreadPoolExecutor(16) as ex:
    for (x,y),im in ex.map(get,[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]): out[(y-y0)*256:(y-y0+1)*256,(x-x0)*256:(x-x0+1)*256]=im
np.savez_compressed('raw/dem_ll.npz',d=out,x0=x0,y0=y0,z=Z); print(out.shape,out.min(),out.max())
