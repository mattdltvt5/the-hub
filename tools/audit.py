"""Compares the game's map with the open data behind it and lists what is missing or impossible. python3 tools/audit.py"""
import json,math,collections,numpy as np,pyarrow.parquet as pq,shapely
from shapely.geometry import LineString,Point,Polygon,box
from shapely.ops import unary_union
W=json.load(open('data/world.json'));O=json.load(open('data/outer.json'));Ts=[W]+list(O['tiles'].values())
X0,X1,Z0,Z1=-2470,2600,-1820,1560;WIN=box(X0,Z0,X1,Z1)
def xy(a):
    u,v=a[:,0]+71.07,a[:,1]-42.354
    return np.stack([82267.2175*u-1.67203801*v+205.662368,-0.427766522*u-111131.453*v-111.134116],-1)
def geo(b): return shapely.transform(shapely.from_wkb(b),xy)
P2=lambda p:np.reshape(p,(-1,2)).astype(float);poly=lambda p:shapely.make_valid(Polygon(P2(p)))
get=lambda k:[x for t in Ts for x in t.get(k,[])]
roads=[LineString(P2(r['p'])).buffer(r['w']/2) for r in get('roads')];paths=[LineString(P2(r['p'])).buffer(r['w']/2) for r in get('paths')]
B=get('buildings');blds=[poly(b['p']) for b in B if len(b['p'])>=6]
gr=[poly(g['p'] if isinstance(g,dict) else g) for g in get('greens') if len(g['p'] if isinstance(g,dict) else g)>=6]
sea=unary_union([Polygon(P2(w['p']),[P2(h) for h in w['h']]).buffer(0) for w in W['waters']+O['waters']])
R=unary_union(roads);BU=unary_union(blds);GR=unary_union(gr);PA=unary_union(paths)
pave=WIN.difference(unary_union([R,BU,GR,PA,sea.buffer(.1)]));print('area km2: all %.2f roads %.2f buildings %.2f green %.2f water %.2f plain paving %.2f'%tuple(a.area/1e6 for a in(WIN,R,BU,GR,sea.intersection(WIN),pave)))
def rows(n): return [r for r in pq.read_table(f'raw/{n}.parquet').to_pylist()]
shapely.prepare(pave);acc=collections.defaultdict(lambda:[0,0,''])
for f in('land_use','infrastructure','land'):
    for r in rows(f):
        g=geo(r['geometry'])
        if g.geom_type not in('Polygon','MultiPolygon') or not g.intersects(pave): continue
        a=shapely.make_valid(g).intersection(pave).area;k=(f,r.get('subtype'),r.get('class'));acc[k][0]+=a;acc[k][1]+=1
        if a>8000 and len(acc[k][2])<90: acc[k][2]+=f" {(r['names'] or {}).get('primary') if r['names'] else ''}@{g.representative_point().x:.0f},{g.representative_point().y:.0f}"
print('what the plain paving really is (m2, count):')
for k,v in sorted(acc.items(),key=lambda e:-e[1][0])[:42]: print(' ',round(v[0]),v[1],k,v[2])
pts=[poly(b['p']) for b in get('parts')+get('lparts') if len(b['p'])>=6];print('building parts',len(pts))
tb=shapely.STRtree(blds+pts)
hit=collections.Counter();ex=[]
for r,g in zip(get('roads'),roads):
    if r['k'] not in(0,1,2) or r.get('hi'): continue
    a=sum(blds[j].intersection(LineString(P2(r['p'])).buffer(1.5)).area for j in tb.query(g,'intersects') if j<len(blds))
    if a>25: hit[r['k']]+=1;ex.append((round(a),(W['names']+O['names'])[r['n']],[round(v) for v in r['p'][:2]]))
print('roads through buildings',dict(hit),sorted(ex,reverse=True)[:22])
ob=[(geo(r['geometry']),r) for r in rows('building')];cen=shapely.STRtree([b.representative_point() for b in blds]);miss=[]
for g,r in ob:
    p=g.representative_point()
    if g.geom_type!='Point' and WIN.contains(p) and g.area>60 and not len(tb.query(g.buffer(-1),'intersects')): miss.append((round(g.area),(r['names'] or {}).get('primary') if r['names'] else '',round(p.x),round(p.y),r.get('height')))
print('buildings missing',len(miss),sorted(miss,key=lambda e:-e[0])[:25])
hs=[b['h'] for b in B if 'h' in b];print('buildings',len(B))
pier=[(geo(r['geometry']),r) for r in rows('infrastructure') if r['subtype']=='pier']
print('piers',len(pier),'polygon area over water',round(sum(g.intersection(sea).area for g,_ in pier if g.geom_type=='Polygon')),'line length',round(sum(g.intersection(sea).length for g,_ in pier if g.geom_type=='LineString')))
T=[P2(t[:2] if isinstance(t,list) else [t['x'],t['z']])[0] for t in W['trees'][:0]]
seg=rows('segment');tun=collections.Counter();mouth=[]
for r in seg:
    if r['subtype']!='road' or r['class'] in('footway','steps','path','pedestrian','cycleway'): continue
    for f in r['road_flags'] or []:
        if 'is_tunnel' in f['values']:
            g=geo(r['geometry']);s,e=f['between'] or [0,1];n=(r['names'] or {}).get('primary') if r['names'] else ''
            if WIN.intersects(g): tun[n or r['class']]+=round(g.length*(e-s))
            for t in(s,e):
                if 0<t<1: p=g.interpolate(t,normalized=True);mouth.append((n or r['class'],round(p.x),round(p.y))) if WIN.contains(p) else 0
print('road tunnels',tun.most_common(20));print('tunnel mouths',mouth)
