"""Adds everything the T and the railroads show above ground, and what open lots are really made of. Run after spans.py.
Tracks get a height (deck, or terrain), trains get whole routes with the hidden stretches marked, platforms and
portals are placed, and parking lots, rail yards, work sites and industrial yards stop being plain sidewalk.
Writes tile "rails"/"lots", and "trains"/"platforms"/"portals" into data/outer.json. python3 tools/rails.py"""
import json,math,heapq,collections,numpy as np,pyarrow.parquet as pq,shapely
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
from scipy.spatial import cKDTree
W=json.load(open('data/world.json'));O=json.load(open('data/outer.json'));TS=260
X0,X1,Z0,Z1=-2470,2600,-1820,1560;CORE=box(-985,-745,928,752);WIN=box(X0,Z0,X1,Z1)
D=O['dem'];H=np.cumsum(D['dd']).reshape(D['h'],D['w'])/100.
def q(x,z):
    i=min(max((x-D['x0'])/D['s'],0),D['w']-1.001);j=min(max((z-D['z0'])/D['s'],0),D['h']-1.001);a,b=int(i),int(j);u,v=i-a,j-b
    return (H[b,a]*(1-u)+H[b,a+1]*u)*(1-v)+(H[b+1,a]*(1-u)+H[b+1,a+1]*u)*v
def xy(a):
    u,v=a[:,0]+71.07,a[:,1]-42.354
    return np.stack([82267.2175*u-1.67203801*v+205.662368,-0.427766522*u-111131.453*v-111.134116],-1)
geo=lambda b:shapely.transform(shapely.from_wkb(b),xy);P2=lambda p:np.reshape(p,(-1,2)).astype(float);dm=lambda v:round(float(v)*10)
rows=lambda n:pq.read_table(f'raw/{n}.parquet').to_pylist();name=lambda r:(r['names'] or {}).get('primary') or '' if r['names'] else ''
inw=lambda x,z:X0<x<X1 and Z0<z<Z1;incore=lambda x,z:-985<x<928 and -745<z<752
tkey=lambda x,z:f'{math.floor(x/TS)},{math.floor(z/TS)}'
for t in O['tiles'].values(): t.pop('rails',None);t.pop('lots',None)
O['core']=core={'rails':[],'lots':[]}
def tile(x,z): return core if incore(x,z) else O['tiles'].get(tkey(x,z))
# two halves of one street that stop a few metres apart in the core are joined
_n=np.array(W['nodes']).reshape(-1,2);_nb=collections.defaultdict(dict)
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        a,b,k,w=E[i:i+4]
        if k&3: _nb[a][b]=_nb[b][a]=(k,w)
_c=[n for n in _nb if n<len(_n)];_t=cKDTree(_n[_c])
for n in _c:
    if len(_nb[n])!=1: continue
    p_,(k,w)=next(iter(_nb[n].items()))
    if k&3!=3 or k&256 or p_>=len(_n): continue
    u=_n[n]-_n[p_]
    for m in sorted((_c[j] for j in _t.query_ball_point(_n[n],4.5)),key=lambda m:math.dist(_n[m],_n[n])):
        v=_n[m]-_n[n]
        if m not in(n,p_) and m not in _nb[n] and u@v>.95*math.hypot(*u)*math.hypot(*v): W['edges']+=[int(n),int(m),int(k),int(w)];_nb[n][m]=_nb[m][n]=(k,w);print('street joined at',_n[n]);break
# deck heights of the rail bridges
dk=[];dh=[]
for s in O['spans']:
    if s['k']==5:
        p=P2(s['p'])/10
        for i in range(len(p)-1): dk.append(LineString(p[i:i+2]));dh.append((s['h'][i]/100,s['h'][i+1]/100))
DT=shapely.STRtree(dk)
def deckh(x,z):
    P=Point(x,z);b=None
    for j in DT.query(P.buffer(.6)):
        d=dk[j].distance(P)
        if d<.6 and(b is None or d<b[0]): t=dk[j].project(P,normalized=True);b=(d,dh[j][0]*(1-t)+dh[j][1]*t)
    return b and b[1]
# ---- tracks
KIND={'standard_gauge':0,'subway':1,'light_rail':2};pts=[];ix={};adj=collections.defaultdict(list);nt=0;vis_line=[]
def node(x,z):
    k=(round(x,1),round(z,1))
    if k not in ix: ix[k]=len(pts);pts.append((float(x),float(z)))
    return ix[k]
for r in rows('segment'):
    if r['subtype']!='rail' or r['class'] not in KIND: continue
    c=np.array(geo(r['geometry']).coords);l=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]
    if l[-1]<.5: continue
    # finer points so that heights and tile cuts are smooth
    fl=[(x['between'] or [0,1],x['values']) for x in r['rail_flags'] or []];lv=[(x['between'] or [0,1],x['value']) for x in r['level_rules'] or []]
    run=[];n=name(r)
    def flush():
        global nt
        if len(run)>1:
            h=np.array([v[2] for v in run]);g=h.copy();dkd=np.array([v[3] for v in run])
            for _ in range(6): m=np.r_[h[0],(h[:-2]+h[1:-1]*2+h[2:])/4,h[-1]];h=np.where(dkd,g,np.clip(m,g,g+.5))
            i=0;keys=[tile((a[0]+b[0])/2,(a[1]+b[1])/2) for a,b in zip(run,run[1:])];dd=[a[3] and b[3] for a,b in zip(run,run[1:])]
            while i<len(keys):
                j=i
                while j<len(keys) and keys[j] is keys[i] and dd[j]==dd[i]: j+=1
                if keys[i] is not None: keys[i].setdefault('rails',[]).append(dict(p=[dm(v) for a in run[i:j+1] for v in a[:2]],h=[round(v*100) for v in h[i:j+1]],k=KIND[r['class']],d=int(dd[i])));nt+=1
                i=j
            vis_line.append(LineString([v[:2] for v in run]))
        run.clear()
    for i in range(len(c)-1):
        L=l[i+1]-l[i]
        if L<.05: continue
        m=(l[i]+l[i+1])/2/l[-1];F={f for (a,b),v in fl if a<=m<=b for f in v};V=sum(v for (a,b),v in lv if a<=m<=b)
        hid='is_tunnel' in F or ('is_covered' in F and V<1) or V<0;k=max(1,math.ceil(L/5));q0=[c[i]+(c[i+1]-c[i])*t/k for t in range(k+1)]
        for a,b in zip(q0,q0[1:]):
            A,B=node(*a),node(*b);d=math.dist(a,b)
            if A!=B: adj[A].append((B,d,hid,n));adj[B].append((A,d,hid,n))
            if hid or not(inw(*a) and inw(*b)): flush();continue
            for p in((a,b) if not run else (b,)): h=deckh(*p);run.append((p[0],p[1],q(*p) if h is None else h,h is not None))
    flush()
print('track pieces',nt,'km %.1f'%(sum(l.length for l in vis_line)/1000))
P=np.array(pts);T=cKDTree(P)
# ---- train routes: shortest run through the track graph without impossible turns
def path(a,b,avoid=None):
    dist={};prev={};h=[(0,a,-1)];ang=lambda i,j:math.atan2(P[j][1]-P[i][1],P[j][0]-P[i][0])
    while h:
        d,i,f=heapq.heappop(h)
        if (i,f) in dist: continue
        dist[i,f]=d
        if i==b:
            out=[i];k=(i,f)
            while k in prev: k=prev[k];out.append(k[0])
            return out[::-1],d
        for j,l,hid,n in adj[i]:
            if f>=0 and math.cos(ang(i,j)-ang(f,i))<.6: continue
            if (j,i) in dist: continue
            c=l
            if avoid is not None and avoid.query(P[j])[0]<2.2: c=l*4
            heapq.heappush(h,(d+c,j,i));
            if (j,i) not in prev or prev[j,i][1]>d+c: prev[j,i]=(i,d+c,f)
    return None
def path2(a,m,b,avoid=None):
    """a to b by way of m"""
    r=path3(a,b,m,avoid);return r
def near(p,nm='',k=1,r=60):
    c=[i for i in T.query_ball_point(p,r) if any(nm in e[3] for e in adj[i])];return min(c,key=lambda i:math.dist(P[i],p)) if c else None
def dij(a,b,avoid):
    ang=lambda i,j:math.atan2(P[j][1]-P[i][1],P[j][0]-P[i][0]);best={};pv={};h=[(0.,a,-1,None)]
    while h:
        d,i,f,up=heapq.heappop(h)
        if (i,f) in best: continue
        best[i,f]=d;pv[i,f]=up
        if i==b:
            out=[];k=(i,f)
            while k: out.append(k[0]);k=pv[k]
            return out[::-1]
        for j,l,hid,n in adj[i]:
            if (j,i) in best or (f>=0 and math.cos(ang(i,j)-ang(f,i))<.6): continue
            heapq.heappush(h,(d+l*(5 if j in avoid else 1),j,i,(i,f)))
hidden={};
for i in adj:
    for j,l,hd,n in adj[i]: hidden[min(i,j),max(i,j)]=hd
RT=[# line, cars, start, end (approximate), names at the ends
 ('red',6,(620,-560),(-900,-1000),'Red Line'),('green',2,(1000,-1330),(-260,-1990),'Green Line'),('green',2,(-1800,447),(-2700,350),'Green Line (B)'),
 ('green',2,(-1130,1210),(-1640,1562),'Green Line (E)'),('cr',6,(1340,470),(-2900,390),''),('cr',6,(1310,500),(-1400,1900),'Northeast Corridor'),('cr',5,(1350,480),(1000,1680),''),
 ('orange',6,(400,700),(-1160,1568),'Orange Line'),('cr',5,(760,-1580),(420,-1950),'')]
trains=[]
def simplify(ids):
    p=[P[i] for i in ids];hd=[hidden[min(a,b),max(a,b)] for a,b in zip(ids,ids[1:])];out=[]
    for i,(x,z) in enumerate(p):
        ho=bool(hd[max(0,i-1)] and hd[min(len(hd)-1,i)]) or not inw(x,z);y=None if ho else deckh(x,z);out.append((x,z,q(x,z) if y is None else y,int(ho)))
    return out
for line,cars,A,B,nm in RT:
    used=set()
    for t in(0,1):
        ca=[i for i in T.query_ball_point(A,90) if any(nm in e[3] for e in adj[i]) and i not in used];cb=[i for i in T.query_ball_point(B,110) if any(nm in e[3] for e in adj[i]) and i not in used];best=None
        ca=sorted(ca,key=lambda i:math.dist(P[i],A))[::max(1,len(ca)//5)][:5];cb=sorted(cb,key=lambda i:math.dist(P[i],B))[::max(1,len(cb)//5)][:5]
        for a in ca:
            for b in cb:
                r=dij(a,b,used)
                if r:
                    L=sum(math.dist(P[i],P[j])*(5 if j in used else 1) for i,j in zip(r,r[1:]))
                    if best is None or L<best[0]: best=(L,r)
        if not best: print('no way',line,t,len(ca),len(cb));continue
        ids=best[1];used|={i for v in ids for i in T.query_ball_point(P[v],1.2)};v=simplify(ids)
        # keep a train's length of hidden track at each end, drop long tunnels
        L=np.r_[0,np.cumsum([math.dist(a[:2],b[:2]) for a,b in zip(v,v[1:])])];vs=[i for i in range(len(v)) if not v[i][3]]
        if not vs: print('all hidden',line);continue
        lo=np.searchsorted(L,L[vs[0]]-190);hi=np.searchsorted(L,L[vs[-1]]+190);v=v[max(0,lo):hi+1]
        trains.append(dict(l=line,c=cars,p=[dm(c) for a in v for c in a[:2]],h=[round(a[2]*100) for a in v],v=''.join('01'[1-a[3]] for a in v)))
# right-hand running: each pair runs opposite ways, with the other track on the left
for a,b in zip(trains[::2],trains[1::2]):
    pa,pb=P2(a['p']),P2(b['p']);i=len(pa)//2;d=pa[min(i+3,len(pa)-1)]-pa[i-3];o=pb[np.argmin(np.hypot(*(pb-pa[i]).T))]-pa[i]
    flip=a if d[0]*o[1]-d[1]*o[0]>0 else b   # z points down the map: a positive cross product is the right-hand side
    n=len(flip['h']);flip['p']=[v for k in range(n-1,-1,-1) for v in flip['p'][2*k:2*k+2]];flip['h']=flip['h'][::-1];flip['v']=flip['v'][::-1]
# ---- platforms you can see, and where trains stop
pl=[];ST=shapely.STRtree(vis_line)
for r in rows('infrastructure'):
    if r['class']!='platform': continue
    tg=dict(r['source_tags'] or []);g=geo(r['geometry'])
    if tg.get('railway')!='platform' or tg.get('location')=='underground' or (r['level'] or 0)<0 or 'light_rail' not in tg and 'train' not in tg and 'subway' not in tg: continue
    if g.geom_type=='LineString': g=g.buffer(1.6,cap_style='flat')
    c=g.representative_point()
    if not WIN.contains(c) or not len(ST.query(g.buffer(5),'intersects')): continue
    for h in(g.geoms if g.geom_type=='MultiPolygon' else [g]):
        if h.area<25: continue
        h=h.simplify(.25);hs=[y for y in(deckh(*p) for i in ST.query(h.buffer(5),'intersects') for p in list(vis_line[i].coords) if h.buffer(6).contains(Point(p))) if y is not None]
        y=np.median(hs) if hs else None;ln='green' if 'light_rail' in tg else 'red' if 'subway' in tg else 'cr'
        pl.append(dict(p=[round(v,1) for a in h.exterior.coords[:-1] for v in a],y=round(float(y),2) if y is not None else None,l=ln,n=name(r).split(' - ')[0].split(' (')[0],c=1 if tg.get('covered')=='yes' else 0))
# the raised Science Park and Charles stations: OSM keeps their platforms, all good; mark stops on the routes
for t in trains:
    p=P2(t['p'])/10;L=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];st=[]
    for f in pl:
        if f['l']!=t['l']: continue
        g=Polygon(P2(f['p']));c=g.centroid;i=np.argmin(np.hypot(p[:,0]-c.x,p[:,1]-c.y))
        if g.distance(Point(p[i]))<4.5 and t['v'][i]=='1' and all(abs(L[i]-s)>120 for s in st): st.append(round(float(L[i]),1))
    t['s']=sorted(st)
# ---- portals: where a track goes from daylight into a tunnel
po=[]
for t in trains:
    p=P2(t['p'])/10;v=t['v'];L=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    for i in range(1,len(v)):
        if v[i]==v[i-1]: continue
        sg=1 if v[i]=='0' else -1;j=i if sg>0 else i-1;k=j;
        while 0<=k<len(v) and v[k]=='0': k+=sg
        if abs(L[min(max(k,0),len(v)-1)]-L[j])<45 or not(X0+12<p[j][0]<X1-12 and Z0+12<p[j][1]<Z1-12): continue
        d=p[j]-p[max(0,min(len(p)-1,j-3*sg))];d/=math.hypot(*d) or 1;o=p[j-sg]
        if all(math.dist(o,a[:2])>2 for a in po): po.append([round(float(o[0]),1),round(float(o[1]),1),round(math.atan2(d[1],d[0]),3),t['h'][j-sg]/100,1 if t['l']=='cr' else 0])
for x,z,a,w in O.get('mouths',[]): po.append([x,z,a,round(float(q(x-2*math.cos(a),z-2*math.sin(a))),2),round(w/2+.5,2)])
# ---- what open ground is made of
allb=W['buildings']+W['lparts']+[b for t in O['tiles'].values() for b in t.get('buildings',[])+t.get('parts',[])]
BL=[shapely.make_valid(Polygon(P2(b['p']))) for b in allb if len(b['p'])>=6];BT=shapely.STRtree(BL)
G=[shapely.make_valid(Polygon(P2(g['p']))) for t in [W]+list(O['tiles'].values()) for g in t.get('greens',[]) if len(g['p'])>=6];GT=shapely.STRtree(G)
sea=unary_union([Polygon(P2(w['p']),[P2(h) for h in w['h']]).buffer(0) for w in W['waters']+O['waters']]);shapely.prepare(sea)
def src():
    for r in rows('infrastructure'):
        tg=dict(r['source_tags'] or [])
        if r['class']=='parking' and tg.get('parking','surface') in('surface','street_side','lane','rooftop')[:3] and not tg.get('building') and (r['level'] or 0)>=0: yield 1,geo(r['geometry'])
    for r in rows('land_use'):
        k={'railway':2,'construction':3,'industrial':4,'brownfield':3}.get(r['class'])
        if k: yield k,geo(r['geometry'])
def polys(g): return [p for p in getattr(g,'geoms',[g]) if p.geom_type=='Polygon']
seen=[];tot=collections.Counter();cars=0
raw=[(k,shapely.make_valid(g)) for k,g in src() if g.geom_type in('Polygon','MultiPolygon') and g.intersects(WIN)]
trk=unary_union([l.buffer(3.4,cap_style='flat') for l in vis_line])
park=unary_union([g for k,g in raw if k==1])
# yards the map does not outline: ground wrapped by several tracks
raw.append((2,trk.buffer(3).buffer(-3)))
for k,g in raw:
    g=g.intersection(WIN)
    if k in(3,4): g=g.difference(park).difference(trk)
    js=BT.query(g,'intersects');cut=[BL[j] for j in js]+[G[j] for j in GT.query(g,'intersects')]
    if cut: g=g.difference(unary_union(cut))
    g=g.difference(sea);x0,z0,x1,z1=g.bounds if not g.is_empty else (0,0,-1,-1)
    for part in [(core,CORE)]+[(O['tiles'].get(f'{i},{j}'),box(i*TS,j*TS,i*TS+TS,j*TS+TS).difference(CORE)) for i in range(math.floor(x0/TS),math.floor(x1/TS)+1) for j in range(math.floor(z0/TS),math.floor(z1/TS)+1)]:
        if part[0] is None: continue
        for p in polys(g.intersection(part[1])):
            p=p.simplify(.2)
            if p.area<30 or p.geom_type!='Polygon': continue
            part[0].setdefault('lots',[]).append(dict(p=[round(v,1) for a in p.exterior.coords[:-1] for v in a],h=[[round(v,1) for a in h.coords[:-1] for v in a] for h in p.interiors if Polygon(h).area>4],k=k));tot[k]+=p.area
# the Zakim's south tower came in as an apartment block (game.js builds the bridge), and tiny huts as four-storey towers
hut=0
for t in O['tiles'].values():
    t['buildings']=[b for b in t.get('buildings',[]) if not(abs(b['h']-98)<.1 and Point(b['p'][:2]).distance(Point(842,-1668))<15)]
    for b in t['buildings']:
        if 7<b['h']<20 and not b.get('m') and Polygon(P2(b['p'])).area<50: b['h']=3.8;hut+=1
# streets that run into a building are garages and docks: no through traffic
CN=P2(W['nodes']+O['nodes']);gb=[b for b in W['buildings']+[b for t in O['tiles'].values() for b in t['buildings']] if len(b['p'])>=6 and not (b.get('m') or 0)>2.5];GB=shapely.STRtree([shapely.make_valid(Polygon(P2(b['p']))).buffer(-1.2) for b in gb]);shut=0
for D_ in(W,O):
    E=D_['edges']
    for i in range(0,len(E),4):
        if E[i+2]&3 and not E[i+2]&4096:
            l=LineString([CN[E[i]],CN[E[i+1]]])
            if l.length>1 and sum(GB.geometries[j].intersection(l).length for j in GB.query(l,'intersects'))>.6*l.length: E[i+2]&=~3;shut+=1
print('huts',hut,'streets through walls closed',shut)
# buildings the map forgot, and the wharves and floating docks along the water
seen=shapely.STRtree([shapely.make_valid(Polygon(P2(b['p']))) for D_ in [W]+list(O['tiles'].values()) for k in('buildings','parts','lparts') for b in D_.get(k,[]) if len(b['p'])>=6]);new=0
for r in pq.read_table('raw/building.parquet').to_pylist():
    g=geo(r['geometry']);
    if g.geom_type!='Polygon' or g.area<60: continue
    c=g.representative_point()
    if not WIN.contains(c) or 'Hatch' in str(r['names']) or len(seen.query(g.buffer(-1),'intersects')): continue
    p=shapely.orient_polygons(g.simplify(.3)).exterior.coords[:-1];t=tile(c.x,c.y)
    if t is None: continue
    h=r.get('height') or (r.get('num_floors') or 0)*3.6 or (4 if g.area<150 else 9)
    (W if t is core else t)['buildings'].append(dict(p=[round(v,1) for a in p for v in a],h=round(h,1),y=round(min(q(*a) for a in p),1),s=0,e=[0]*len(p),k=int(g.area)%251,r=0,m=0,g=0));new+=1
sea=unary_union([Polygon(P2(w['p']),[P2(h) for h in w['h']]).buffer(0) for w in O['waters'] if not w.get('y')]);WH=[]
for r in pq.read_table('raw/infrastructure.parquet').to_pylist():
    if r['subtype']!='pier': continue
    g=geo(r['geometry']);line_=g.geom_type.endswith('LineString')
    if not WIN.intersects(g): continue
    for p in polys(shapely.make_valid(g.buffer(1.2,cap_style='flat') if line_ else g).intersection(sea.buffer(1))):
        if p.area<12: continue
        p=p.simplify(.25);big=not line_ and p.area>260
        y=min(2.6,max(1.2,max(q(*a) for a in p.exterior.coords))) if big else .5
        WH.append(dict(p=[round(v,1) for a in p.exterior.coords[:-1] for v in a],h=[[round(v,1) for a in i.coords[:-1] for v in a] for i in p.interiors],y=round(y,2)))
O['wharves']=WH;print('missing buildings added',new,'wharves',len(WH),'kB',len(json.dumps(WH))//1000)
# nothing grows or stands on the tracks
line=unary_union([l.buffer(2.3) for l in vis_line]);shapely.prepare(line);gone=0
for t in O['tiles'].values():
    for k,n in(('trees',2),('fences',6)):
        a=t.get(k)
        if not a: continue
        out=[]
        for i in range(0,len(a),n):
            g=Point(a[i:i+2]) if n==2 else LineString([a[i:i+2],a[i+2:i+4]])
            if line.intersects(g): gone+=1
            else: out+=a[i:i+n]
        t[k]=out
    for k,a in(t.get('fur') or {}).items(): t['fur'][k]=[v for i in range(0,len(a),2) if not line.contains(Point(a[i:i+2])) for v in a[i:i+2]]
# real lamp posts where people have mapped them, garage doors where a driveway meets a wall
fb=[b for t in [W]+list(O['tiles'].values()) for b in t.get('buildings',[]) if len(b['p'])>=6 and not(b.get('m') or 0)>2.5];FB=shapely.STRtree([shapely.make_valid(Polygon(P2(b['p']))) for b in fb])
RL=shapely.STRtree([LineString(P2(r['p'])).buffer(r['w']/2+.1) for t in [W]+list(O['tiles'].values()) for r in t.get('roads',[]) if not r.get('hi')])
for t in [W]+list(O['tiles'].values()): t.pop('lamps',None)
nl=0
for r in pq.read_table('raw/infrastructure.parquet').to_pylist():
    if r['class'] not in('street_lamp','lighting'): continue
    g=geo(r['geometry']).centroid
    if not WIN.contains(g) or len(FB.query(g,'intersects')) or len(RL.query(g,'intersects')) or line.contains(g): continue
    t=W if incore(g.x,g.y) else O['tiles'].get(tkey(g.x,g.y))
    if t is not None: t.setdefault('lamps',[]).extend([round(g.x,1),round(g.y,1)]);nl+=1
GA=[]
for t in [W]+list(O['tiles'].values()):
    for r in t.get('roads',[]):
        if r['k']!=0 or r.get('hi'): continue
        l=LineString(P2(r['p']))
        for j in FB.query(l,'intersects'):
            B_=FB.geometries[j]
            if B_.geom_type!='Polygon' or l.intersection(B_).length<4 or fb[j]['h']<3.4: continue
            c=np.array(B_.exterior.coords);ccw=B_.exterior.is_ccw
            for a,b in zip(c,c[1:]):
                s=LineString([a,b])
                if s.length<3.4 or not s.intersects(l): continue
                p=s.intersection(l)
                if p.geom_type!='Point': continue
                w=min(r['w'],4.6,s.length-.6);d=min(max(s.project(p),w/2+.3),s.length-w/2-.3);p=s.interpolate(d);u=(b-a)/s.length;n=np.array([u[1],-u[0]]) if ccw else np.array([-u[1],u[0]])
                if len(FB.query(Point(p.x+n[0]*1.5,p.y+n[1]*1.5),'intersects')) or any(math.dist((p.x,p.y),g[:2])<w for g in GA): continue
                GA.append([round(p.x,2),round(p.y,2),round(math.atan2(n[1],n[0]),3),round(w,1),round(min(3.1,fb[j]['h']-.5),1)])
O['garages']=GA;print('real lamps',nl,'garage doors',len(GA))
# no route through a solid building
walled=0
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        if not E[i+2]&12 or (CN[E[i]]==CN[E[i+1]]).all(): continue
        l=LineString([CN[E[i]],CN[E[i+1]]])
        for j in FB.query(l,'intersects'):
            if E[i+2]&4096 and fb[j]['h']<10: continue
            if fb[j]['h']>1.2 and FB.geometries[j].buffer(-.25).intersection(l).length>.3: E[i+2]&=~12;walled+=1;break
print('ways through walls closed',walled)
# a way on the ground cannot turn onto a deck far above it
wd=[(Polygon(P2(w['p'])).buffer(0),w['y']) for w in O['wharves']];WDT=shapely.STRtree([w[0] for w in wd]);sl=[LineString(np.array(s_['p'],float).reshape(-1,2)/10) for s_ in O['spans']];SLT=shapely.STRtree(sl);on=set();cliff=0
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        if E[i+2]&4096: on|={E[i],E[i+1]}
def lift(nd):
    g=Point(CN[nd]);y=max([q(g.x,g.y)]+[wd[j][1] for j in WDT.query(g,'intersects')]);b=99
    for j in SLT.query(g,'dwithin',.8):
        c=np.array(sl[j].coords);b=min(b,abs(float(np.interp(sl[j].project(g),np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))],np.array(O['spans'][j]['h'])/100))-y))
    return b if b<99 else 0
hi_={nd for nd in on if lift(nd)>.8}
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        if E[i+2]&12 and not E[i+2]&(4096|1024) and (E[i] in hi_ or E[i+1] in hi_): E[i+2]&=~12;cliff+=1
print('ways that met a deck in mid air closed',cliff)
# a bridge railing opens where a way at the same level passes through it
wl=[];wf=[]
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        if E[i+2]&12 and not E[i+2]&1024 and (CN[E[i]]!=CN[E[i+1]]).any(): wl.append(LineString([CN[E[i]],CN[E[i+1]]]));wf.append(E[i+2]&4096)
WLT=shapely.STRtree(wl);opened=0;cums=[np.r_[0,np.cumsum(np.hypot(*np.diff(np.array(l.coords),axis=0).T))] for l in sl]
for s_,l in zip(O['spans'],sl):
    if s_['k'] not in(0,1): continue
    c=np.array(l.coords)
    for i in range(len(c)-1):
        u=c[i+1]-c[i];L_=math.hypot(*u)
        if L_<.05: continue
        n=np.array([-u[1],u[0]])/L_;hh=np.array(s_['h'][i:i+2])/100
        for bit,o in((1,s_['w']/2+s_['l'][i]/10),(2,-s_['w']/2-s_['r'][i]/10)):
            if not s_['e'][i]&bit: continue
            r=LineString([c[i]+n*(o-.1*np.sign(o)),c[i+1]+n*(o-.1*np.sign(o))])
            for j in WLT.query(r.buffer(.35),'intersects'):
                x=shapely.shortest_line(wl[j],r).centroid;y=hh.mean()
                if wf[j]:
                    lv=[float(np.interp(sl[k].project(x),cums[k],np.array(O['spans'][k]['h'])/100)) for k in SLT.query(x,'dwithin',14) if O['spans'][k] is not s_ and O['spans'][k]['k']!=5 and sl[k].distance(x)<O['spans'][k]['w']/2+max([0]+O['spans'][k]['l']+O['spans'][k]['r'])/10+.3]
                    near=any(abs(v-y)<.9 for v in lv)
                else: near=abs(q(x.x,x.y)-y)<.7
                if near:   # and there is something to ride onto just outside it
                    f=np.array(shapely.shortest_line(wl[j],r).coords[-1])+n*np.sign(o)*1.1;out=Point(f)
                    near=abs(q(*f)-y)<.9 or any(abs(float(np.interp(sl[k].project(out),cums[k],np.array(O['spans'][k]['h'])/100))-y)<.9 for k in SLT.query(out,'dwithin',14) if O['spans'][k] is not s_ and O['spans'][k]['k']!=5 and sl[k].distance(out)<O['spans'][k]['w']/2+max([0]+O['spans'][k]['l']+O['spans'][k]['r'])/10+.3)
                if near: s_['e'][i]&=~bit;opened+=1;break
print('railings opened where a way passes',opened)
# a fence that runs across a path has a gate there
way=[];wide=[]
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        if E[i+2]&12 and not E[i+2]&4096 and (CN[E[i]]!=CN[E[i+1]]).any(): l=LineString([CN[E[i]],CN[E[i+1]]]);way.append(l);wide.append(l.buffer(max(.95,min(E[i+3]/20-.35,6)),quad_segs=3))
dk_=[];dh_=[]
for s_ in O['spans']:
    if s_['k'] in(0,1):
        p_=np.array(s_['p'],float).reshape(-1,2)/10
        for i in range(len(p_)-1): dk_.append(LineString(p_[i:i+2]).buffer(max(1,s_['w']/2-.4),cap_style='flat' if s_['k'] else 'round',quad_segs=3));dh_.append((s_['h'][i]+s_['h'][i+1])/200)
DKT=shapely.STRtree(dk_)
for E in(W['edges'],O['edges']): # the first yards of a way onto a deck are still on the ground
    for i in range(0,len(E),4):
        if E[i+2]&12 and E[i+2]&4096 and (CN[E[i]]!=CN[E[i+1]]).any():
            l=LineString([CN[E[i]],CN[E[i+1]]]);j=DKT.query(l,'intersects');l=l.difference(shapely.union_all([dk_[k] for k in j])) if len(j) else l
            if .4<l.length: wide.append(l.buffer(1.1,quad_segs=3))
WT=shapely.STRtree(wide);gates=0
for t in [W]+list(O['tiles'].values()):
    a=t.get('fences') or [];out=[]
    for i in range(0,len(a),6):
        l=LineString([a[i:i+2],a[i+2:i+4]])
        if len(WT.query(l,'intersects')) or any(-.6<dh_[j]-q(*l.centroid.coords[0])<1.3 for j in DKT.query(l,'intersects')): gates+=1
        else: out+=a[i:i+6]
    if a: t['fences']=out
print('gates opened in fences',gates)
print('cleared off the tracks',gone)
# trees, lamps and street furniture step aside from the lines people and bikes follow
WL=shapely.STRtree(way);stats={}
def step(x,z,r):
    g=Point(x,z);j,d=WL.query_nearest(g,return_distance=True,all_matches=False)
    if d[0]>=r: return x,z
    c=np.array(way[j[0]].coords);u=(c[1]-c[0])/way[j[0]].length;n=np.array([-u[1],u[0]]);o=np.array([x,z])-c[0];k=o@n;s0=1 if k>=0 else -1
    for off in(r+.05,r+.6,r+1.4,r+2.4):
        for sd in(s0,-s0):
            m=np.array([x,z])+n*(sd*off-k);h=Point(*np.round(m,1))
            if WL.query_nearest(h,return_distance=True,all_matches=False)[1][0]>=r-.06 and not len(RL.query(h,'dwithin',.35)) and not len(FB.query(h,'dwithin',.7)) and not line.contains(h): return round(float(m[0]),1),round(float(m[1]),1)
def stand(a,r,k):
    out=[];c=stats.setdefault(k,[0,0])
    for i in range(0,len(a),2):
        v=step(a[i],a[i+1],r)
        if v is None: c[1]+=1;continue
        c[0]+=v!=(a[i],a[i+1]);out+=v
    return out
for t in [W]+list(O['tiles'].values()):
    for k,r in(('trees',1.15),('lamps',.9)):
        if t.get(k): t[k]=stand(t[k],r,k)
    for k,r in(('bench',1.2),('bin',.9),('hydrant',.8),('rack',1.5),('fountain',1.2)):
        if (t.get('fur') or {}).get(k): t['fur'][k]=stand(t['fur'][k],r,k)
print('stepped aside, removed',stats)
# stop and yield signs: O.halts holds [from node, to node, metres before the to node, 0 stop / 1 yield], tile "stopS" the posts
CA=[];nb=collections.defaultdict(set);wd={}
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        a,b,k,w=E[i:i+4]
        if k&3: nb[a].add(b);nb[b].add(a);wd[a,b]=wd[b,a]=w/10
        if k&1: CA.append((a,b))
        if k&2: CA.append((b,a))
CS=set(CA);CT=shapely.STRtree([LineString([CN[a],CN[b]]) for a,b in CA]);sigN=set(W['signals'])|set(O['signals']);O['halts']=[];posts=[]
for t in [W]+list(O['tiles'].values()): t.pop('stopS',None);t.pop('jets',None)
def ahead(a,b): # metres to the next junction when driving a -> b, and whether it has lights
    d=0
    for _ in range(12):
        if len(nb[b])>2 or b in sigN: return d,b in sigN
        n=[c for c in nb[b] if c!=a and (b,c) in CS]
        if not n: return 1e9,False
        a,b=b,n[0];d+=math.dist(CN[a],CN[b])
        if d>40: break
    return 1e9,False
FT=[]
for r in rows('infrastructure')+rows('water'):
    if r['class']=='fountain':
        tg=dict(r['source_tags'] or []);g=geo(r['geometry']);c=g.centroid
        if tg.get('indoor')!='yes' and tg.get('drinking_water')!='yes' and inw(c.x,c.y): FT.append((g.area,c.x,c.y,tg.get('fountain')=='splash_pad'))
    if r['class'] not in('stop','give_way'): continue
    g=geo(r['geometry'])
    if not inw(g.x,g.y): continue
    both=dict(r['source_tags'] or []).get('direction')=='both';o=[]
    for j in CT.query(g.buffer(2.5),'intersects'):
        a,b=CA[j];l=CT.geometries[j];s_=l.project(g);d,lit=ahead(a,b);rem=l.length-s_
        if not lit and d+rem<35: o.append((d+rem,l.distance(g),a,b,rem))
    o.sort(key=lambda e:(round(e[0]/3),e[1]));seen=[]
    for d,_,a,b,rem in o:
        u=(CN[b]-CN[a])/math.dist(CN[a],CN[b])
        if any(u@v>-.8 for v in seen): continue
        if seen and not both: break
        seen.append(u);k=int(r['class']=='give_way');O['halts']+=[int(a),int(b),round(rem,1),k];n=np.array([-u[1],u[0]])
        for off in np.arange(wd[a,b]/2+.6,wd[a,b]/2+4,.3):
            m=np.array([g.x,g.y])+n*off;h=Point(m)
            if len(RL.query(h,'dwithin',.3)) or len(FB.query(h,'dwithin',.4)) or line.contains(h) or WL.query_nearest(h,return_distance=True,all_matches=False)[1][0]<.85: continue
            t=tile(*m);t=W if t is core else t
            if t is not None and not any(math.dist(m,q_)<3 for q_ in posts): posts.append(m);t.setdefault('stopS',[]).extend([round(float(m[0]),1),round(float(m[1]),1),round(math.atan2(-u[1],-u[0]),2),k])
            break
# fountains: x, z, radius, 0 stone basin / 1 stands in a pool / 2 jets out of the pavement
WA=shapely.STRtree([Polygon(P2(w['p'])).buffer(0) for w in W['waters']+O['waters']]);fn=0;done=[]
for ar,x,z,pad in sorted(FT,reverse=True):
    if any(math.dist((x,z),q_)<9 for q_ in done) or len(FB.query(Point(x,z),'intersects')) or len(RL.query(Point(x,z),'dwithin',1)): continue
    done.append((x,z));r=min(3.4,math.sqrt(ar/math.pi)*.8) if ar else 1.7;d=WL.query_nearest(Point(x,z),return_distance=True,all_matches=False)[1][0]
    k=2 if pad else 1 if len(WA.query(Point(x,z),'intersects')) else 0
    if k<2: r=min(r,d-.9);k=k if r>=.9 else 2
    t=tile(x,z);t=W if t is core else t
    if t is not None: t.setdefault('jets',[]).extend([round(x,1),round(z,1),round(max(r,1.2),1),k]);fn+=1
print('stop lines',len(O['halts'])//4,'posts',len(posts),'fountains',fn)
TR=cKDTree(np.array([v for t in O['tiles'].values() for v in np.reshape(t.get('trees',[]),(-1,2)).tolist()]))
# parked cars in the lots, in rows along the longest side
RD=[LineString(P2(r['p'])).buffer(r['w']/2+.6) for t in [W]+list(O['tiles'].values()) for r in t.get('roads',[])];RD+=[l.buffer(1.1) for l in way];RTr=shapely.STRtree(RD);rnd=np.random.default_rng(7)
for t in [core]+list(O['tiles'].values()):
    out=[]
    for f in t.get('lots',[]):
        if f['k']!=1: continue
        g=Polygon(P2(f['p']),[P2(h) for h in f['h'] if len(h)>5]).buffer(0)
        if g.area<140: continue
        c=np.array(g.minimum_rotated_rectangle.exterior.coords);e=np.diff(c,axis=0);l=np.hypot(*e.T);i=int(np.argmax(l));u=e[i]/l[i];n=np.array([-u[1],u[0]]);o=c[i];
        if (np.array(g.centroid.coords[0])-o)@n<0: n=-n
        W_=l[(i+1)%4];y=2.9;fl=0
        while y<W_-1.5:
            for x in np.arange(1.6,l[i]-1.2,2.75):
                m=o+u*x+n*y;b=LineString([m-n*2.3,m+n*2.3]).buffer(.95,cap_style='flat')
                if g.contains(b) and TR.query(m)[0]>2.6 and not line.intersects(b) and not len(RTr.query(b,'intersects')): out+=[dm(m[0]),dm(m[1]),round(math.atan2(n[1],n[0])*100)+(0 if rnd.random()<.8 else 314),int(rnd.random()<.62)]
            fl^=1;y+=12 if fl else 5.3
    if out: t['stalls']=out;cars+=len(out)//4
    else: t.pop('stalls',None)
O['trains'],O['platforms'],O['portals']=trains,pl,po
json.dump(W,open('data/world.json','w'),separators=(',',':'),ensure_ascii=False)
json.dump(O,open('data/outer.json','w'),separators=(',',':'),ensure_ascii=False)
for t in trains: L=P2(t['p'])/10;print(t['l'],'m',round(np.hypot(*np.diff(L,axis=0).T).sum()),'open',t['v'].count('1'),'of',len(t['v']),L[0],L[-1],'stops',t['s'])
print('platforms',len(pl),collections.Counter(p['n'] for p in pl),'portals',len(po));print('lots m2',{k:round(v) for k,v in tot.items()},'stalls',cars)
print('kB added',sum(len(json.dumps(t.get(k,[]),separators=(',',':'))) for t in [core]+list(O['tiles'].values()) for k in('rails','lots','stalls'))//1000,len(json.dumps(trains))//1000)
