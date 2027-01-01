"""Opens the covered passages the map knows about: an archway through the building, and the way through it back in the network.
Run after buses.py and before links.py. Reads raw/segment.parquet."""
import json,math,sys,collections,numpy as np,shapely,pyarrow.parquet as pq
from shapely.geometry import Polygon,LineString,Point,box
from shapely.geometry.polygon import orient
from scipy.spatial import cKDTree
O=json.load(open('data/outer.json'));W=json.load(open('data/world.json'));T=O['tiles']
if O.get('passages'): sys.exit('passages are already open; start again from data/flat')
N=np.reshape(W['nodes']+O['nodes'],(-1,2)).astype(float);NT=cKDTree(N);E=W['edges']+O['edges']
have={(min(E[i],E[i+1]),max(E[i],E[i+1])) for i in range(0,len(E),4)}
FOOT={'footway','pedestrian','path','cycleway','track'};CAR={'residential','unclassified','living_street','tertiary','secondary','primary'}
ALWAYS=[Point(165,-890)]  # the station at Charles Street stands on legs; the map does not say so
NEVER=[Point(1824,-350),Point(856,-1467)]  # landmarks that sights.py shapes itself
P2=lambda p:np.reshape(p,(-1,2)).astype(float)
def polys(g): return [p for p in getattr(g,'geoms',[g]) if p.geom_type=='Polygon' and p.area>1.5]
def whole(g):
    """pieces without holes"""
    r=[]
    for p in polys(g):
        if p.interiors: x0,z0,x1,z1=p.bounds;c=Polygon(p.interiors[0]).centroid.x;r+=whole(p.intersection(box(x0,z0,c,z1)))+whole(p.intersection(box(c,z0,x1,z1)))
        else: r.append(orient(p))
    return r
B=[]
for k,t in T.items():
    for w in('buildings','parts'):
        for b in t.get(w,[]):
            g=Polygon(P2(b['p']),[P2(h) for h in b.get('o') or [] if len(h)>5])
            B.append((g if g.is_valid else g.buffer(0),k,w,b))
BT=shapely.STRtree([b[0] for b in B]);cut=collections.defaultdict(list);ways=[];skip=collections.Counter()
vals=lambda v,k='values':[((x.get('between') or [0,1]),x[k]) for x in v or []]
for r in pq.read_table('raw/segment.parquet').to_pylist():
    if r['subtype']!='road' or r['class'] not in FOOT|CAR|{'service','unknown'} or not r['geometry']: continue
    g=r['geometry'];g=shapely.from_wkb(g) if isinstance(g,bytes) else g
    if g.geom_type!='LineString': continue
    c=np.array(g.coords);c=np.c_[82267.2175*(c[:,0]+71.07)-1.672*(c[:,1]-42.354)+205.66,-0.428*(c[:,0]+71.07)-111131.453*(c[:,1]-42.354)-111.13]
    near=BT.query(LineString(c),'intersects')
    if not len(near): continue
    L=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))];fl=vals(r['road_flags']);lev=vals(r['level_rules'],'value');n=len(c)-1
    if L[-1]<.5: continue
    mid=(L[1:]+L[:-1])/2/L[-1];F=[{x for (s,e),v in fl if s<=m<=e for x in v} for m in mid];V=[sum(v for (s,e),v in lev if s<=m<=e) for m in mid]
    foot=r['class'] in FOOT;wd=3.2 if foot else 4.8;clr=3.7 if foot else 4.6;den=[x for x in r['access_restrictions'] or [] if x['access_type']=='denied']
    one=any((x['when'] or {}).get('heading')=='backward' and not (x['when'] or {}).get('mode') for x in den);back=any((x['when'] or {}).get('heading')=='forward' and not (x['when'] or {}).get('mode') for x in den)
    nobike=any('bicycle' in ((x['when'] or {}).get('mode') or []) and not (x['when'] or {}).get('heading') for x in den)
    i=0
    while i<n:
        force=[j for j in near if any(B[j][0].contains(a) for a in ALWAYS)]
        good=lambda i:V[i]==0 and ('is_covered' in F[i] or 'is_tunnel' in F[i] or any(B[j][0].intersects(LineString(c[i:i+2])) for j in force))
        if not good(i): i+=1;continue
        k=i
        while k<n and good(k): k+=1
        l=LineString(c[i:k+1]);hit=[]
        for j in near:
            x=B[j][0].intersection(l).length;b=B[j][3]
            if any(B[j][0].contains(a) for a in NEVER): continue
            if x<.6 or B[j][2]=='parts' and b.get('m',0)>=clr: continue
            hit.append((j,x))
        ok=bool(hit) and l.length<75 and not r['class']=='steps'
        for j,x in hit:
            b=B[j][3];p=B[j][0]
            if B[j][2]=='parts' and (b.get('lm') or b.get('rs')!='flat' or b.get('m',0)>0): ok=False;skip['shape']+=1
            if b['h']<clr+.9: ok=False;skip['low']+=1
        if ok:
            for j,_ in hit: cut[j].append((l,wd,clr))
            k_=(516 if nobike or r['subclass']=='sidewalk' else 40 if r['class']=='cycleway' else 12) if foot else (11|64 if r['class'] in CAR else 72)
            if one or back: k_=(k_&~2)|256 if not foot else k_
            ways.append((c[i:k+1][::-1] if back else c[i:k+1],k_,wd))
        elif hit: skip['long' if l.length>=75 else 'other']+=1
        i=k
nid=max(p['id'] for t in T.values() for p in t.get('parts',[]));dead=set();C=[];added=0
for j,L in cut.items():
    g,tile,kind,b=B[j];clr=max(x[2] for x in L);z=shapely.union_all([l.buffer(w/2+.55,cap_style='square',join_style='mitre') for l,w,_ in L]);C.append(z)
    low=whole(shapely.make_valid(g.difference(z)));top=whole(shapely.make_valid(g.intersection(z)));dead.add(id(b))
    if kind=='parts':
        for m,S in((0,low),(clr,top)):
            for s in S: nid+=1;T[tile]['parts'].append(dict(b,p=[round(v,1) for a in list(s.exterior.coords)[:-1] for v in a],m=m,id=nid))
    else:
        o=P2(b['p']);seg=[LineString([o[i],o[(i+1)%len(o)]]) for i in range(len(o))]
        for up,S in((0,low),(1,top)):
            for s in S:
                q=list(s.exterior.coords)[:-1];e=[]
                if orient(Polygon(o)).exterior.is_ccw!=Polygon(o).exterior.is_ccw: q=q[::-1]
                for a,d in zip(q,q[1:]+q[:1]):
                    m=Point((a[0]+d[0])/2,(a[1]+d[1])/2);i=min(range(len(seg)),key=lambda i:seg[i].distance(m));v=b['e'][i] if seg[i].distance(m)<.08 else None
                    if up: v=-1 if v in(None,-1) else min(v,-clr-1.6)
                    elif v is None: v=0 if not any(t_.distance(m)<.08 for t_ in top) else 0
                    elif v==1 and math.dist(a,d)<2.3: v=0
                    e.append(v)
                n={k:v for k,v in b.items() if k!='o'};n.update(p=[round(v,1) for a in q for v in a],e=e);n.update({'u':clr} if up else {})
                T[tile]['buildings'].append(n)
for t in T.values():
    for w in('buildings','parts'): t[w]=[b for b in t.get(w,[]) if id(b) not in dead]
Z=shapely.STRtree(C)
for t in T.values():
    for k in('signs','docks'): t[k]=[s for s in t.get(k,[]) if not len(Z.query(Point(s['x'],s['z']),'dwithin',.8))]
for c,k,w in ways:
    d,ix=NT.query(c)
    for a,b,da,db in zip(ix,ix[1:],d,d[1:]):
        if a==b or max(da,db)>.25 or (min(a,b),max(a,b)) in have: continue
        have.add((min(a,b),max(a,b)));O['edges']+=[int(a),int(b),k,round(w*10)];added+=1
O['passages']=len(cut)
json.dump(O,open('data/outer.json','w'),separators=(',',':'),ensure_ascii=False)
print('passages',len(ways),'through',len(cut),'buildings; ways put back',added,dict(skip))
