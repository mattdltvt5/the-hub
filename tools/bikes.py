"""Corrects data/outer.json with official sources. Safe to run again.
usage: bikes.py bike_network.geojson station_information.json
  bike_network: "Existing Bike Network 2024", data.boston.gov (Boston only, so Cambridge keeps its earlier lanes)
  station_information: gbfs.bluebikes.com"""
import json,sys,math,collections,numpy as np
from scipy.spatial import cKDTree
W=json.load(open('data/flat/world.json'));O=json.load(open('data/flat/outer.json'));B=O['B'];T=O['tiles']
def xy(lon,lat): u,v=lon+71.07,lat-42.354; return 82267.2175*u-1.67203801*v+205.662368,-0.427766522*u-111131.453*v-111.134116
BOTH={'BL','SBL','BFBL','SBLBL','BL-PEAKBUS','CFBL','CFSBL','CFBS'};ONE={'BLSL','SBLSL'};CONTRA={'CFBL','CFSBL','CFBS'}
P=[]
for f in json.load(open(sys.argv[1]))['features']:
    k=f['properties'].get('ExisFacil');g=f['geometry']
    if k not in BOTH|ONE or not g: continue
    for c in [g['coordinates']] if g['type']=='LineString' else g['coordinates']:
        q=[xy(*p[:2]) for p in c]
        for (a,b),(d,e) in zip(q,q[1:]):
            l=math.hypot(d-a,e-b)
            for i in range(int(l/3)+1): P.append((a+(d-a)*i*3/max(l,.01),b+(e-b)*i*3/max(l,.01),math.atan2(e-b,d-a),1 if k in ONE else 3 if k in CONTRA else 2))
P=np.array(P);tr=cKDTree(P[:,:2])
def facility(x,z,h):
    best=None
    for i in tr.query_ball_point((x,z),10):
        if abs(math.sin(P[i,2]-h))<.42:
            d=math.hypot(P[i,0]-x,P[i,1]-z)
            if best is None or d<best[0]: best=(d,int(P[i,3]))
    return best[1] if best else 0
# the river line between Cambridge and Boston, west to east
RX,RZ=[-2470,-1550,-900,-222,60,330,700],[-60,-190,-560,-940,-1400,-1700,-1900]
boston=lambda x,z: z>np.interp(x,RX,RZ)
n=collections.Counter()
for t in T.values():
    for r in t.get('roads',[]):
        if r['k']!=1: continue
        p=np.reshape(r['p'],(-1,2));m=p[len(p)//2]
        if not boston(*m): n['cambridge']+=1; continue
        v=[]
        for a,b in zip(p,p[1:]):
            l=math.hypot(*(b-a));h=math.atan2(b[1]-a[1],b[0]-a[0])
            v+=[facility(*(a+(b-a)*s),h) for s in np.linspace(.1,.9,max(1,int(l/5)))]
        c=collections.Counter(v);hit=sum(x>0 for x in v)/max(1,len(v));f=max((k for k in c if k),key=c.get) if hit>.55 else 0
        had=bool(r.pop('cr',0))|bool(r.pop('cl',0))
        if f and r['w']>=6:
            r['cr']=1
            if (not r['o'] and f!=1) or (r['o'] and f==3): r['cl']=1
        n[('had' if had else 'none')+'>'+('lane' if r.get('cr') else 'none')]+=1
N=np.array(W['nodes']+O['nodes']).reshape(-1,2);E=O['edges']
for i in range(0,len(E),4):
    k=E[i+2]
    if not k&3: continue
    a,b=N[E[i]],N[E[i+1]];m=(a+b)/2
    if boston(*m): E[i+2]=(k|32) if facility(*m,math.atan2(*(b-a)[::-1])) else k&~32
# stations
R=[(np.reshape(r['p'],(-1,2)),r['w']) for r in W['roads']+[r for t in T.values() for r in t.get('roads',[])] if r['k']==1]
S=[(np.concatenate([p[:-1],p[1:]],1),w) for p,w in R];Sg=np.concatenate([s for s,_ in S]);Sw=np.concatenate([[w]*len(s) for s,w in S])
def curb(x,z): # move a point standing in the roadway to the sidewalk edge
    d=Sg[:,2:]-Sg[:,:2];t=np.clip(((x-Sg[:,0])*d[:,0]+(z-Sg[:,1])*d[:,1])/np.maximum((d**2).sum(1),1e-6),0,1);q=Sg[:,:2]+d*t[:,None];g=np.hypot(q[:,0]-x,q[:,1]-z);i=int(np.argmin(g-Sw/2));need=Sw[i]/2+1.3
    if g[i]>=need: return x,z
    u=(np.array([x,z])-q[i])/g[i] if g[i]>.3 else np.array([-d[i,1],d[i,0]])/np.hypot(*d[i]);return tuple(q[i]+u*need)
st=[]
for s in json.load(open(sys.argv[2]))['data']['stations']:
    x,z=xy(s['lon'],s['lat'])
    if B['x0']+20<x<B['x1']-20 and B['z0']+20<z<B['z1']-20: st.append((x,z,s['name'],s.get('capacity') or 15))
core=[(d['x'],d['z']) for d in W['docks']];old=sum(len(t.get('docks',[])) for t in T.values())
for t in T.values(): t['docks']=[]
CB=W['B'];add=0
for x,z,name,c in st:
    if min(math.hypot(x-a,z-b) for a,b in core)<60: n['core']+=1; continue
    if CB['x0']<x<CB['x1'] and CB['z0']<z<CB['z1']: n['new in core box']+=1; print('new in core box',name,round(x),round(z)); continue
    x,z=curb(x,z);k=f"{math.floor(x/260)},{math.floor(z/260)}"
    if k in T: T[k]['docks'].append(dict(x=round(x,1),z=round(z,1),n=name,c=c));add+=1
    else: n['no tile']+=1
json.dump(O,open('data/flat/outer.json','w'),separators=(',',':'),ensure_ascii=False)
print(dict(n),'docks',old,'->',add)
