"""Sports fields with their real markings, and the parts of a few landmarks that open data leaves plain.
Reads raw/land_use.parquet; edits data/world.json and data/outer.json in place. Runs last, after buses.py."""
import json,math,collections
import numpy as np, shapely, pyarrow.parquet as pq
from shapely import affinity
from shapely.geometry import Polygon,LineString,Point,MultiPolygon,box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
W=json.load(open('data/world.json'));O=json.load(open('data/outer.json'));T=O['tiles'];TS=260
if O.get('sights'): raise SystemExit('sights already added: run spans.py, rails.py and buses.py first')
key=lambda x,z:f'{math.floor(x/TS)},{math.floor(z/TS)}'
def world(g): return shapely.transform(g,lambda c:np.c_[82267.2175*(c[:,0]+71.07)-1.672*(c[:,1]-42.354)+205.66,-0.428*(c[:,0]+71.07)-111131.453*(c[:,1]-42.354)-111.13])
def polys(g): return [p for p in getattr(g,'geoms',[g]) if p.geom_type=='Polygon' and p.area>.05] if not g.is_empty else []
def flat(p,n=1): return [round(v,n) for q in list(p.exterior.coords)[:-1] for v in q]
B=O['B'];inw=lambda p:B['x0']+20<p.x<B['x1']-20 and B['z0']+20<p.y<B['z1']-20
core=lambda p:-985<p.x<928 and -745<p.y<752
solid=shapely.STRtree(SB:=[Polygon(np.reshape(b['p'],(-1,2))).buffer(.3) for t in [W]+list(T.values()) for b in t.get('buildings',[])])
TURF,CLAY,GREEN,BLUE,TRACK,LINE,PLASTIC=range(7)
out=collections.defaultdict(list);props=collections.defaultdict(list);n=collections.Counter()
def home(p): return None if not inw(p) else 'core' if core(p) else (k:=key(p.x,p.y)) if key(p.x,p.y) in T else None
def put(kind,g,clip=None,tile=None):
    if clip is not None: g=g.intersection(clip)
    for p in polys(g):
        # one block owns a whole field, so markings never split
        if tile: out[tile].append([kind,flat(orient(p),2),[flat(h if isinstance(h,Polygon) else Polygon(h),2) for h in p.interiors]])
def grid(r,cw,cl):
    """courts of about cw x cl in a rotated rectangle: centres, direction of the long side, cell size"""
    c=list(r.exterior.coords);a,b,d=map(np.array,(c[0],c[1],c[2]));u,v=b-a,d-b;best=None
    for x,y in((u,v),(v,u)):
        X,Y=math.hypot(*x),math.hypot(*y);i,j=max(1,round(X/cw)),max(1,round(Y/cl));s=abs(math.log(X/i/cw))+abs(math.log(Y/j/cl))
        if best is None or s<best[0]: best=(s,x/X,y/Y,X/i,Y/j,i,j)
    _,x,y,w,l,i,j=best;o=np.array(r.centroid.coords[0])
    return [(o+x*(a-(i-1)/2)*w+y*(b-(j-1)/2)*l) for a in range(i) for b in range(j)],math.atan2(y[1],y[0]),w,l
def place(g,c,a): return affinity.translate(affinity.rotate(g,a,origin=(0,0),use_radians=True),*c)   # drawn with the long side along x
def rect(x0,z0,x1,z1): return box(min(x0,x1),min(z0,z1),max(x0,x1),max(z0,z1))
def stroke(*L,w=.12): return shapely.union_all([(l if hasattr(l,'geom_type') else LineString(l)).buffer(w/2,cap_style='square',quad_segs=2) for l in L])
def diamond(P,tile,ours):
    """finds home plate: the corner whose quarter circle covers the field best"""
    best=None;ring=P.exterior;R=math.sqrt(P.area*4/math.pi)*1.05
    for s in np.arange(0,ring.length,2.):
        q=ring.interpolate(s);c=np.array(q.coords[0])
        for a in range(0,360,10):
            t=[math.radians(a+d) for d in range(-45,46,15)];w=Polygon([c]+[c+R*np.array((math.cos(v),math.sin(v))) for v in t])
            i=w.intersection(P).area/P.area+.015*math.cos(math.radians(a+45))
            if best is None or i>best[0]: best=(i,c,math.radians(a))
    _,c,a=best
    if P.distance(Point(-2032,700))<5: c,a=np.array((-2075.,757.)),math.radians(-51.4)   # Fenway: foul lines run to the two poles
    f=np.array((math.cos(a),math.sin(a)))
    big=P.area>7000;d=27.4 if P.area>5500 else 18.3 if P.area>1200 else min(18.3,math.sqrt(P.area)*.6)
    c=c+f*(7 if big else 4);at=lambda r,t:c+r*np.array((math.cos(a+math.radians(t)),math.sin(a+math.radians(t))))
    b=[c,at(d,-45),at(d*math.sqrt(2),0),at(d,45)];m=at(d*.672,0)
    arc=Point(m).buffer(d*1.06,quad_segs=10).intersection(Polygon([at(-6,0),at(d*3,-52),at(d*3,52)])).union(Point(c).buffer(d*.15,quad_segs=5))
    grass=Polygon(b).buffer(-1.1).difference(shapely.union_all([Point(q).buffer(d*.12,quad_segs=5) for q in b]+[Point(m).buffer(d*.1,quad_segs=5)]))
    put(CLAY,arc.difference(grass) if ours else arc,P,tile)
    if big: put(CLAY,P.difference(P.buffer(-4.5)),None,tile)
    far=lambda t:LineString([at(1,t),at(R*1.3,t)]).intersection(P.buffer(-1))
    put(LINE,stroke(far(-45),far(45)),P,tile)
    for q in b[1:]: put(LINE,place(rect(-.3,-.3,.3,.3),q,a+math.pi/4),None,tile)
    put(LINE,place(rect(-.3,-.3,.3,.3),c,a),None,tile);put(LINE,place(rect(-.1,-.35,.1,.35),m,a),None,tile)
    if not big: props[tile].append([3,*[round(float(v),1) for v in at(-3.2 if P.contains(Point(at(-3.2,0))) else -2.5,0)],round(a,2),6])
    return c,a
def football(P,tile,lines=True):
    for c,a,w,l in [grid(P.minimum_rotated_rectangle,64,100)]:
        for q in c:
            L,H=min(l-3,105)/2,min(w-3,68)/2
            if L<14 or H<8: continue
            k=min(1,L/50);A,D=16.5*k,20.2*k
            if P.buffer(1).intersection(place(rect(-L,-H,L,H),q,a)).area<2.9*L*H: continue
            g=[[(-L,-H),(L,-H),(L,H),(-L,H),(-L,-H)],[(0,-H),(0,H)],Point(0,0).buffer(9.15*k,quad_segs=6).exterior]+[[(s*L,-D),(s*(L-A),-D),(s*(L-A),D),(s*L,D)] for s in(1,-1)]
            put(LINE,place(stroke(*g,w=.14),q,a),P,tile)
            for s in(1,-1): z=place(Point(s*(L+.6),0),q,a);props[tile].append([2,round(z.x,1),round(z.y,1),round(a+(math.pi if s>0 else 0),2),round(max(3,7.3*k),1)])
seen=[]
for r in sorted(pq.read_table('raw/land_use.parquet').to_pylist(),key=lambda r:-shapely.from_wkb(r['geometry']).area):
    t=dict(r['source_tags'] or []);sp=t.get('sport') or '';su=t.get('surface') or ''
    if r['class'] not in('pitch','track') and not(r['class']=='recreation_ground' and sp=='tennis'): continue
    P=world(shapely.from_wkb(r['geometry']))
    if P.geom_type!='Polygon' or P.area<30: continue
    tile=home(P.centroid)
    if not tile or any(SB[i].intersection(P).area>P.area*.3 for i in solid.query(P)): continue
    # the same diamond is sometimes mapped twice
    if any(q.intersection(P).area>P.area*.5 for q in seen): continue
    if r['class']=='pitch': seen.append(P)
    s=sp.split(';')[0];R=P.minimum_rotated_rectangle;n[s or r['class']]+=1
    if r['class']=='track' or s in('running','athletics'): put(CLAY if su in('sand','dirt') else TRACK,P,None,tile);continue
    if s in('tennis','pickleball','racquet','futsal'):
        put(GREEN,P,None,tile);tn=s=='tennis';cs,a,w,l=grid(R,17 if tn else 10,36 if tn else 18)
        for c in cs:
            k=min(1,(l-1.5)/(23.8 if tn else 13.4),(w-1)/(11 if tn else 6.1));L,H=(11.9*k,5.5*k) if tn else (6.7*k,3.05*k)
            if not P.buffer(.5).contains(Point(c)): continue
            put(BLUE,place(rect(-L,-H,L,H),c,a),P,tile)
            g=[[(-L,-H),(L,-H),(L,H),(-L,H),(-L,-H)]]
            if tn: g+=[[(-L,y),(L,y)] for y in(-4.1*k,4.1*k)]+[[(x,-4.1*k),(x,4.1*k)] for x in(-6.4*k,6.4*k)]+[[(-6.4*k,0),(6.4*k,0)]]
            else: g+=[[(x,-H),(x,H)] for x in(-2.1*k,2.1*k)]+[[(x*2.1*k,0),(x*L,0)] for x in(1,-1)]
            put(LINE,place(stroke(*g,w=.09),c,a),P,tile)
            if s!='futsal': props[tile].append([0,round(float(c[0]),1),round(float(c[1]),1),round(a,2),round(2*H+1,1)])
    elif s=='basketball':
        put(GREEN,P,None,tile);cs,a,w,l=grid(R,16,28)
        for c in cs:
            L,H=min(14.3,l/2-.7),min(7.6,w/2-.5)
            if L<5 or H<3 or not P.buffer(.5).contains(Point(c)): continue
            g=[[(-L,-H),(L,-H),(L,H),(-L,H),(-L,-H)]]+([[(0,-H),(0,H)],Point(0,0).buffer(1.8,quad_segs=6).exterior] if L>9 else []);sd=(1,-1) if L>9 else(1,)
            for q in sd:
                k=L-5.8;put(TRACK,place(rect(q*k,-2.4,q*L,2.4),c,a),P,tile)
                y=min(6.6,H-.4);g+=[[(q*L,-2.4),(q*k,-2.4),(q*k,2.4),(q*L,2.4)],[(q*L,-y),(q*(L-1.6),-y)]+[(q*(L-1.6-6.0*math.sin(v)),-y*math.cos(v)) for v in np.linspace(.15,math.pi-.15,14)]+[(q*(L-1.6),y),(q*L,y)]]
                z=place(Point(q*(L+.3),0),c,a);props[tile].append([1,round(z.x,1),round(z.y,1),round(a+(math.pi if q>0 else 0),2),0])
            put(LINE,place(stroke(*g,w=.09),c,a),P,tile)
    elif s=='boules': put(CLAY,P,None,tile)
    else:
        real=su!='artificial_turf';put(TURF if real else PLASTIC,P,None,tile)
        if real and P.area>5000:   # mown stripes
            c=P.centroid;a=math.atan2(*(np.array(R.exterior.coords[1])-R.exterior.coords[0])[::-1]);E=P.length
            put(PLASTIC,shapely.union_all([place(rect(-E,k*12,E,k*12+6),(c.x,c.y),a+math.pi/4) for k in range(-12,13)]),P,tile)
        if s in('baseball','softball'): diamond(P,tile,su!='dirt' and P.area>1200)
        elif s in('soccer','american_football','multi',''): football(P,tile)
# no trees on the playing surface
F=shapely.STRtree(FS:=[p.buffer(.8) for p in seen]);cut=0
for t in [W]+list(T.values()):
    L=t.get('trees',[]);step=2 if L and not isinstance(L[0],(list,dict)) else 1
    at=[(L[i:i+step],(L[i],L[i+1]) if step==2 else (L[i][0],L[i][1]) if isinstance(L[i],list) else (L[i]['x'],L[i]['z'])) for i in range(0,len(L),step)]
    ok=[r for r,q in at if not any(FS[i].contains(Point(q)) for i in F.query(Point(q)))];cut+=len(at)-len(ok)
    if len(ok)<len(at): t['trees']=[v for r in ok for v in r]
print('trees taken off fields',cut)
# nets, goals and backstops leave mapped paths open
N=np.reshape(W['nodes']+O['nodes'],(-1,2)).astype(float);way=shapely.STRtree([LineString([N[E[i]],N[E[i+1]]]) for E in(W['edges'],O['edges']) for i in range(0,len(E),4) if E[i+2]&12]);off=0
for k in props:
    def clear(q):
        t,x,z,a,w=q;d=np.array((-math.sin(a),math.cos(a)))*max(w/2,.2)*(1.6 if t==3 else 1);c=np.array((x,z))
        return not len(way.query(LineString([c-d,c+d]),'dwithin',1.2 if t!=1 else .8))
    L=[q for q in props[k] if clear(q)];off+=len(props[k])-len(L);props[k]=L
print('props taken off paths',off)
W['fields']=out.pop('core',[]);W['props']=props.pop('core',[])
for k in set(out)|set(props): T[k]['fields']=out[k];T[k]['props']=props[k]

# ---------------------------------------------------------------- landmarks
nid=[max(p['id'] for t in T.values() for p in t.get('parts',[]))]
def part(tile,g,m,h,y,lm,**kw):
    for p in polys(shapely.make_valid(g).simplify(.15)):
        if p.area<3: continue
        nid[0]+=1;T[tile].setdefault('parts',[]).append(dict(p=flat(orient(p)),h=round(h,1),m=round(m,1),y=y,id=nid[0],lm=lm,mat='',rs='flat',rh=0,rm='',rd=0,ro=0,**kw))
def take(tile,x,z):
    """removes the plain building at a point, to be rebuilt from parts"""
    L=T[tile]['buildings'];i=next(i for i,b in enumerate(L) if Polygon(np.reshape(b['p'],(-1,2))).contains(Point(x,z)));b=L.pop(i);return Polygon(np.reshape(b['p'],(-1,2))).buffer(0),b['y'],b['h']
def split(g):
    """parts carry no holes: cut anything ring-shaped in two"""
    r=[]
    for p in polys(g):
        if p.interiors: x0,z0,x1,z1=p.bounds;c=Polygon(p.interiors[0]).centroid.x;r+=split(p.intersection(box(x0,z0,c,z1)))+split(p.intersection(box(c,z0,x1,z1)))
        else: r.append(p)
    return r
g,y,_=take('-8,2',-2110,740)
F=next(shapely.Polygon(np.reshape(f[1],(-1,2))) for f in T['-8,2']['fields'] if f[0]==TURF and Polygon(np.reshape(f[1],(-1,2))).distance(Point(-2032,700))<5)
for k in range(12):
    d=F.buffer(5+k*2.6 if k else 0);h=1.3+k*.85
    for p in split(g.intersection(F.buffer(5+(k+1)*2.6)).difference(d)): part('-8,2',p,max(0,h-1.6) if k>2 else 0,h,y,'seat',col=k)
for p in split(g.difference(F.buffer(5+12*2.6))): part('-8,2',p,0,13.5,y,'ballpark')
g,y,h=take('3,-6',856,-1467);part('3,-6',g,0,11,y,'arena0');part('3,-6',g,11,h-4,y,'arena1');part('3,-6',g.buffer(-9),h-4,h+3,y,'arena1')
g,y,h=take('4,-4',1193,-822);part('4,-4',g.buffer(-6,join_style='mitre'),0,17,y,'cityhall0');part('4,-4',g,17,h,y,'cityhall1')
g,y,h=take('9,0',2430,15);e=np.array((35.1,20.5))/40.6;q=np.array((2423.6,-14.4));m=np.array((-e[1],e[0]));cut=Polygon([q-e*60+m*15,q+e*100+m*15,q+e*100+m*99,q-e*60+m*99])
part('9,0',g.intersection(cut),0,12,y,'ica0');part('9,0',g,12,h,y,'ica1')
g,y,h=take('-5,4',-1104,1173);part('-5,4',g,0,17,y,'symphony');part('-5,4',g.buffer(-7,join_style='mitre'),17,23,y,'symphony')
# the Cathedral of the Holy Cross: nave, transepts and chancel below, roofs and towers in src/landmarks.js
CU=np.array((.924,.383));CV=np.array((-.383,.924));cr=lambda u0,u1,v0,v1:Polygon([CU*u+CV*v for u,v in((u0,v0),(u1,v0),(u1,v1),(u0,v1))])
g,y,_=take('0,5',244,1362);part('0,5',unary_union([cr(701.5,792.2,1156,1174.2),cr(761.3,776.8,1141.4,1188.4)]),0,17,y,'cathedral')
part('0,5',cr(700.5,711.5,1174,1184),0,36,y,'cathtower');part('0,5',cr(704.5,713.5,1146.5,1156.2),0,27,y,'cathtower')
# the Museum of Fine Arts: granite, a cornice, a glass wing, and the garden court left open
b=next(b for b in T['-7,5']['buildings'] if Polygon(np.reshape(b['p'],(-1,2))).contains(Point(-1784,1470)));court=Polygon(np.reshape(b['o'][0],(-1,2))).buffer(0)
g,y,_=take('-7,5',-1784,1470);g=g.difference(court)
for q_ in split(g): part('-7,5',q_,0,14,y,'mfa')
for q_ in split(g.buffer(.6,join_style='mitre').difference(g.buffer(-1.2,join_style='mitre'))): part('-7,5',q_,13.2,14.9,y,'mfaband')
FU=np.array((.890,-.455));FN=np.array((.455,.890));fr=lambda c,w,d:Polygon([np.array(c)+FU*i*w/2+FN*j*d/2 for i,j in((-1,-1),(1,-1),(1,1),(-1,1))])
part('-7,5',fr((-1733,1478),62,34),14,19.5,y,'mfaglass')
for i in(-1,0,1): part('-7,5',fr(np.array((-1800,1455))+FU*i*24,15,9),14,16.2,y,'mfaglass')
# the Museum of Science on the old dam
g,y,_=take('0,-7',125,-1600);MU=np.array((.826,.565));MN=np.array((-.565,.826));mr=lambda c,w,d:Polygon([np.array(c)+MU*i*w/2+MN*j*d/2 for i,j in((-1,-1),(1,-1),(1,1),(-1,1))])
for q_ in split(g): part('0,-7',q_,0,14,y,'mos')
part('0,-7',mr((150,-1602),26,20),14,30,y,'mostower');part('0,-7',mr((97,-1640.5),34,9).difference(g),0,9,y,'mosglass')
g,y,_=take('0,-7',-3,-1701);part('0,-7',g,0,16,y,'garage')
for t in T.values():
    t['signs']=[x for x in t.get('signs',[]) if not(x['n']=='Museum of Science' and x['x']>900)]
CLR=[]   # no trees inside these
def drop(tile,g):
    """takes the parts inside g away, to be drawn anew"""
    T[tile]['parts']=[p for p in T[tile]['parts'] if not g.contains(Polygon(np.reshape(p['p'],(-1,2))).representative_point())]
quad4=lambda c,u,a0,a1,b0,b1:Polygon([np.array(c)+np.array(u)*a+np.array((-u[1],u[0]))*b for a,b in((a0,b0),(a1,b0),(a1,b1),(a0,b1))])
# the Old State House: brick below, gable roof, balcony and white tower in src/landmarks.js
SH=((1236.65,-636.8),(.9983,-.0575));drop('4,-3',quad4(*SH,-18,18,-7,7));part('4,-3',quad4(*SH,-16.5,16.5,-6.05,6.05),0,10.8,8.4,'oldstate')
# Paul Revere's house
g,y,_=take('5,-5',1548,-1191);part('5,-5',g,0,5.6,y,'revere')
# Rowes Wharf: the path to the water runs through a great arch
g,y,_=take('7,-2',1824,-350);RW=box(1790,-395,1860,-381)
for q_ in split(g.difference(RW)): part('7,-2',q_,0,26.5,y,'rowes')
part('7,-2',g.intersection(RW),18.2,26.5,y,'rowes')
near=lambda x,z:int(np.argmin(np.hypot(*(np.reshape(W['nodes']+O['nodes'],(-1,2)).astype(float)-(x,z)).T)));a_,b_=near(1808.1,-389),near(1841.1,-386.8)
O['edges']+=[a_,b_,12,32];T['7,-2'].setdefault('paths',[]).append(dict(p=[1808.1,-389.,1841.1,-386.8],w=5.,b=0,s=0))
# the aquarium: bare concrete and folded steel; the big-screen theater beside it
for p in T['7,-3']['parts']: p['lm']='aqua'
for x,z in((1866,-692),(1855,-690),(1888,-685)): g,y,h_=take('7,-3',x,z);part('7,-3',g,0,h_,y,'aquasteel')
g,y,h_=take('7,-3',1840,-645);part('7,-3',g,0,h_,y,'imax')
# the milk bottle at the children's museum, and MIT's columns
drop('7,0',Point(1835,148.7).buffer(5));drop('-7,-3',quad4((-1609,-750),(.912,-.409),-23,23,31,34.5))
# the reflecting pool, 180 m long
PO=quad4((-905,905),(-.67,.7423),-30,150,-12.6,12.6);CLR+=[PO.buffer(1.5),quad4((-1609,-750),(.912,-.409),-24,24,30,42)]
CN=np.array(list(W['nodes'])+list(O['nodes']),float).reshape(-1,2)
for D_ in(W['edges'],O['edges']):
    for i in range(0,len(D_),4):
        if D_[i+2]&15 and PO.intersects(LineString([CN[D_[i]],CN[D_[i+1]]])): D_[i+2]&=~15
for t in [W]+list(T.values()): # the footpaths stop at its rim
    r=[]
    for f in t.get('paths',[]):
        l=LineString(np.reshape(f['p'],(-1,2)))
        r+=[f] if not l.intersects(PO) else [dict(f,p=[round(v,1) for c in m.coords for v in c]) for m in getattr(l.difference(PO),'geoms',[l.difference(PO)]) if m.length>1]
    if 'paths' in t: t['paths']=r
    L=t.get('trees',[]);t['trees']=[v for i in range(0,len(L),2) if not any(c.contains(Point(L[i],L[i+1])) for c in CLR) for v in L[i:i+2]]
for p in T['5,-4']['parts']:
    if p['id']==877: p['m']=17.;p['lm']='cupola'   # the cupola of Faneuil Hall sits on the roof
T['5,-3']['parts']=[p for p in T['5,-3']['parts'] if p['id']!=869]
for b in T['5,-4']['buildings']:
    if Polygon(np.reshape(b['p'],(-1,2))).contains(Point(1458,-790)): b['s']=2
for k,v in(('-8,2',['fenway']),('-8,1',['citgo']),('5,-3',['customhouse']),('5,0',['southstation']),('5,-4',['quincy']),('4,-2',['oldsouthmh']),('0,5',['cathedral']),('-7,5',['mfa']),('0,-7',['mos']),('4,-3',['oldstate']),('5,-5',['revere']),('7,-2',['rowes']),('7,-3',['aquarium']),('7,0',['milk']),('6,0',['teaships']),('4,0',['gate']),('-4,3',['pool']),('-7,-3',['mit'])): T[k]['sights']=v
O['sights']=1
W['sights']=['theaters']
W['signs'].append(dict(n='Citizens Opera House',k=4,x=847.4,z=-107.4,a=2.13,w=5,y=7.9))
for x in W['signs']: # the name hangs on the front of the marquee
    if x['n'] in('Paramount Theatre','Citizens Opera House','Modern Theatre','Emerson Colonial Theatre','Cutler Majestic Theater','Wilbur Theatre','Shubert Theatre'): x['x']=round(x['x']+math.sin(x['a'])*2.5,1);x['z']=round(x['z']-math.cos(x['a'])*2.5,1)
# traffic and routes go by the width a street is drawn with
NN_=np.array(W['nodes']+O['nodes'],float).reshape(-1,2);RS=[];RW=[];fx=0
for t in [W]+list(T.values()):
    for r in t.get('roads') or []:
        if r['k'] in(1,2):
            p=np.reshape(r['p'],(-1,2)).astype(float)
            for a,b in zip(p,p[1:]):
                if math.dist(a,b)>.1: RS.append(shapely.LineString([a,b]));RW.append(r['w'])
RT_=shapely.STRtree(RS)
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        a,b=NN_[E[i]],NN_[E[i+1]];l=math.dist(a,b)
        if not E[i+2]&3 or l<.3: continue
        m=shapely.Point((a+b)/2);c=[(RS[j].distance(m),RW[j]) for j in RT_.query(m.buffer(1)) if abs(np.dot(b-a,np.diff(np.array(RS[j].coords),axis=0)[0]))>.97*l*RS[j].length]
        if c and min(c)[0]<1 and abs(E[i+3]/10-min(c)[1])>.25: E[i+3]=round(min(c)[1]*10);fx+=1
print('street widths corrected',fx)
# two walls in the same place shimmer: the lower building's wall steps back a hand's breadth
json.dump(W,open('data/world.json','w'),separators=(',',':'),ensure_ascii=False);json.dump(O,open('data/outer.json','w'),separators=(',',':'),ensure_ascii=False)
import importlib.util
sp=importlib.util.spec_from_file_location('twins','tools/check/twins.py');tw=importlib.util.module_from_spec(sp);sp.loader.exec_module(tw)
mv=set()
for _,a,b,*_ in tw.out:
    A,B=[(W if k=='W' else T[k])[w][i] for k,w,i,_ in(a,b)];top=lambda b:(b['y']+b['h'],Polygon(np.reshape(b['p'],(-1,2))).area);mv.add(a if top(A)<top(B) else b)
for k,w,i,j in mv:
    b=(W if k=='W' else T[k])[w][i];p=b['p'];q_=(j+1)%(len(p)//2);u=np.array((p[2*q_]-p[2*j],p[2*q_+1]-p[2*j+1]));u=u/np.hypot(*u);g=Polygon(np.reshape(p,(-1,2)));s_=-1 if g.exterior.is_ccw else 1
    for v in(j,q_): p[2*v]=round(float(p[2*v]+s_*u[1]*.12),2);p[2*v+1]=round(float(p[2*v+1]-s_*u[0]*.12),2)
print('doubled walls moved',len(mv))
json.dump(W,open('data/world.json','w'),separators=(',',':'),ensure_ascii=False);json.dump(O,open('data/outer.json','w'),separators=(',',':'),ensure_ascii=False)
print('fields',dict(n),'props',sum(len(t.get('props',[])) for t in [W]+list(T.values())),'kB',sum(len(json.dumps([t.get('fields',[]),t.get('props',[])],separators=(',',':'))) for t in [W]+list(T.values()))//1000)
