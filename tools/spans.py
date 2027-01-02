"""Works out every bridge in the ridden world as a real second level: who passes over whom, deck heights with
sensible ramps and clearance, and sunken highways where the street above cannot climb. Rewrites the terrain in
data/outer.json, flags bridge pieces in both data files and stores the decks as outer.json "spans".
Reads the flat city from data/flat/ (what world.py and bikes.py make; copy it there) and writes data/.
python3 tools/spans.py [report]"""
import json,re,math,collections,sys,heapq,numpy as np,pyarrow.parquet as pq,shapely
from shapely.geometry import LineString,Point,Polygon,MultiPolygon,box
from shapely.ops import unary_union
from scipy.spatial import cKDTree
W=json.load(open('data/flat/world.json'));O=json.load(open('data/flat/outer.json'));N=W['names']+O['names']
X0,X1,Z0,Z1=-2470,2600,-1820,1560;T2=.17
def xy(a):
    a=np.asarray(a,float);u,v=a[...,0]+71.07,a[...,1]-42.354
    return np.stack([82267.2175*u-1.67203801*v+205.662368,-0.427766522*u-111131.453*v-111.134116],-1)
D=O['dem'];H=np.cumsum(D['dd']).reshape(D['h'],D['w'])/100.;L=H.ravel().copy()
if D['li']: L[np.cumsum(D['li'])]=np.array(D['lv'])/100.
L=L.reshape(H.shape).copy()
def q(x,z):
    i=min(max((x-D['x0'])/D['s'],0),D['w']-1.001);j=min(max((z-D['z0'])/D['s'],0),D['h']-1.001);a,b=int(i),int(j);u,v=i-a,j-b
    return (L[b,a]*(1-u)+L[b,a+1]*u)*(1-v)+(L[b+1,a]*(1-u)+L[b+1,a+1]*u)*v
FAST={'motorway','trunk'};RAIL={'standard_gauge','light_rail','subway'};FOOT={'footway','path','cycleway','pedestrian','track','steps','bridleway'}
P2=lambda p:np.reshape(p,(-1,2)).astype(float)
allroads=W['roads']+[r for t in O['tiles'].values() for r in t.get('roads',[])]
water=[Polygon(P2(w['p']),[P2(h) for h in w['h']]).buffer(0) for w in W['waters']+O['waters'] if w['a']>3000]
SEA=unary_union(water);shapely.prepare(SEA)
blds=[Polygon(P2(b['p'])).buffer(0) for b in W['buildings']+[b for t in O['tiles'].values() for b in t.get('buildings',[])] if len(b['p'])>=6];BT=shapely.STRtree(blds)
# game roads as short pieces, for widths and lanes
RS=[];RI=[]
for r in allroads:
    p=P2(r['p'])
    for a,b in zip(p,p[1:]): RS.append(LineString([a,b]));RI.append(r)
RT=shapely.STRtree(RS)
ang=lambda a,b:math.atan2(b[1]-a[1],b[0]-a[0])
def game_road(a,b):
    m=Point((a+b)/2);best=None
    for j in RT.query(m.buffer(1.6)):
        c=np.array(RS[j].coords);d=RS[j].distance(m)
        if d<1.6 and abs(math.sin(ang(a,b)-ang(*c)))<.2 and RI[j]['k'] in(0,1,2) and (best is None or d<best[0]): best=(d,RI[j])
    return best and best[1]
rg=lambda r,k='values':[((x.get('between') or [0,1]),x[k]) for x in (r or [])]
S=[];under=[];plain=collections.Counter();steps=[]
key=lambda p:(round(p[0],1),round(p[1],1))
for r in pq.read_table('raw/segment.parquet').to_pylist():
    if r['subtype'] not in('road','rail'): continue
    c=xy(np.array(shapely.from_wkb(r['geometry']).coords)[:,:2]);l=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]
    if l[-1]<.2 or c[:,0].max()<X0 or c[:,0].min()>X1 or c[:,1].max()<Z0 or c[:,1].min()>Z1: continue
    m=(l[1:]+l[:-1])/2/l[-1];fl=rg(r['road_flags'] or r['rail_flags']);lv=rg(r['level_rules'],'value');n=(r.get('names') or {}).get('primary') or ''
    f=[{x for (s,e),v in fl if s<=t<=e for x in v} for t in m];v=[sum(v for (s,e),v in lv if s<=t<=e) for t in m]
    road=r['subtype']=='road'
    for i in range(len(m)):
        if 'is_tunnel' in f[i] or v[i]<0: continue
        a,b=c[i],c[i+1];br='is_bridge' in f[i]
        # the source ends this bridge at the inner kerbs; it really spans the whole underpass
        if road and not br and not n.startswith('Commonwealth') and abs((a+b)[0]/2+1330)<18 and -17<(a+b)[1]/2-431<23 and abs((b-a)[1])>1.5*abs((b-a)[0]): br=True;v[i]=max(v[i],1);f[i]=f[i]|{'is_bridge'}
        inb=lambda:len(BT.query(Point((a+b)/2),'intersects'))>0
        g=dict(a=a,b=b,cls=r['class'],n=n,v=v[i],br=br,road=road,sub=r['subclass'],id=r['id'])
        if road and br and v[i]<4 and 'is_covered' not in f[i] and not(r['class'] in FOOT and inb()): S.append(g)
        elif r['class'] in RAIL and br and 'is_covered' not in f[i] or r['class'] in RAIL and v[i]>0: S.append(dict(g,br=True,rail=1))
        else:
            if r['class'] in RAIL:
                for p in(a,b): plain[key(p)]+=1
            if not(road and br): under.append(g)
            if road and r['class']!='steps' and not br:
                for p in ((a,) if i==0 else ())+((b,) if i==len(m)-1 else ()): plain[key(p)]+=1
                if i>0: plain[key(a)]+=1
                if i<len(m)-1: plain[key(b)]+=1
            if road and r['class']=='steps': steps.append(g)
# stairs that lead up to a bridge belong to it
ends=collections.Counter(key(p) for s in S for p in(s['a'],s['b']));grow=True
while grow:
    grow=False
    for s in steps[:]:
        if (ends[key(s['a'])] or ends[key(s['b'])]) and not (plain[key(s['a'])] and plain[key(s['b'])] and not s['n']) :
            steps=[t for t in steps if t is not s];s['stair']=1;S.append(s);ends[key(s['a'])]+=1;ends[key(s['b'])]+=1;grow=True
# ---- the survey saw roofs, cranes and ships along the harbor as ground: lumps narrower than some 40 m go, down to quay level
from scipy import ndimage
def shore():
    global L
    f=np.add.outer((np.arange(5)-2)**2,(np.arange(5)-2)**2)<=6.3;low=ndimage.grey_opening(L,footprint=f);new=np.maximum(low,np.minimum(L,2.8))
    far=shapely.STRtree([Point((s['a']+s['b'])/2) for s in S if s['cls'] not in FOOT]);old=L.copy();n=0;out=L.copy()
    for b,a in zip(*np.nonzero(L-new>.5)):
        p=Point(D['x0']+a*D['s'],D['z0']+b*D['s'])
        if SEA.distance(p)<90 and not len(far.query(p,'dwithin',distance=24)): out[b,a]=new[b,a];n+=1
    # a hump on the quay beside the Summer Street bridge, too close to it for the rule above
    for x,z,r,y in((1772,222,40,2.),):
        for b in range(int((z-r-D['z0'])/8),int((z+r-D['z0'])/8)+2):
            for a in range(int((x-r-D['x0'])/8),int((x+r-D['x0'])/8)+2):
                if math.hypot(D['x0']+a*8-x,D['z0']+b*8-z)<r and out[b,a]>y: out[b,a]=y;n+=1
    # round off what is left of the steps
    ch=ndimage.binary_dilation(out!=old,iterations=1);sm=ndimage.uniform_filter(out,3);L=np.where(ch&(out>.5),np.minimum(old,np.where(sm>.5,(out+sm)/2,out)),out)
    def at(G,x,z):
        i=min(max((x-D['x0'])/D['s'],0),D['w']-1.001);j=min(max((z-D['z0'])/D['s'],0),D['h']-1.001);a,b=int(i),int(j);u,v=i-a,j-b
        return (G[b,a]*(1-u)+G[b,a+1]*u)*(1-v)+(G[b+1,a]*(1-u)+G[b+1,a+1]*u)*v
    m=0
    for T in [W]+list(O['tiles'].values()):
        for v in T.values():
            if not isinstance(v,list): continue
            for o in v:
                if not isinstance(o,dict) or not isinstance(o.get('y'),(int,float)): continue
                P=[(o['x'],o['z'])] if 'x' in o else list(zip(o['p'][::2],o['p'][1::2])) if isinstance(o.get('p'),list) else []
                if not P: continue
                d=min(at(old,*c) for c in P)-min(at(L,*c) for c in P)
                if abs(d)>.05: o['y']=round(o['y']-d,1);m+=1
    print('shore: lumps lowered',n,'points, things on them',m)
shore()
# a footbridge starts to climb on its approach: take in the unbranched path that leads to it
at=collections.defaultdict(list)
for u in under:
    if u['road'] and u['cls'] in FOOT and u['cls']!='steps' and u['sub'] not in('sidewalk','crosswalk'): at[key(u['a'])].append(u);at[key(u['b'])].append(u)
gone=set()
def beside_road(a,b): # a sidewalk keeps to the level of its street
    m=Point((a+b)/2)
    return any(RI[j]['k'] in(1,2) and RS[j].distance(m)<RI[j]['w']/2+5.5 and abs(math.sin(ang(a,b)-ang(*np.array(RS[j].coords))))<.3 for j in RT.query(m.buffer(14)))
for s in [s for s in S if s['cls'] in FOOT and not s.get('stair')]:
    for p in(s['a'],s['b']):
        k=key(p);left=48
        while left>0 and ends[k]==1 and plain[k]==1:
            c=[u for u in at[k] if id(u) not in gone]
            if len(c)!=1: break
            u=c[0];l=math.hypot(*(u['b']-u['a']));gone.add(id(u));o=key(u['b']) if key(u['a'])==k else key(u['a'])
            if len(BT.query(LineString([u['a'],u['b']]),'intersects')) or beside_road(u['a'],u['b']): gone.discard(id(u)); break
            S.append(dict(u,v=s['v'],br=True,ext=1));plain[k]-=1;plain[o]-=1;ends[k]+=1;ends[o]+=1;left-=l;k=o
under=[u for u in under if id(u) not in gone or not any(e.get('ext') and e['a'] is u['a'] for e in S)]
# widths
for s in S:
    s['foot']=s['cls'] in FOOT;g=None if s['foot'] or s.get('rail') else game_road(s['a'],s['b']);s['g']=g
    if s.get('rail'): s['w']=3.6;s['side']=.5
    elif s['foot']: s['w']=3.4 if not s.get('stair') else 2.6;s['side']=0
    else:
        s['w']=g['w'] if g else 9.9 if s['cls'] in FAST and s['sub']!='link' else 6.8
        s['side']=.7 if s['cls'] in FAST or s['cls']=='motorway' or (g and g['k']==2) or s['sub']=='link' else 2.6 if s['cls']!='service' else .5
# footways that are just the sidewalk of a road bridge need no deck of their own
DR=[s for s in S if not s['foot']];DT=shapely.STRtree([LineString([s['a'],s['b']]) for s in DR])
for s in S:
    if s['foot'] and not s.get('stair'):
        l=math.hypot(*(s['b']-s['a']));k=max(1,math.ceil(l/4));hits=[]
        for t in (np.arange(k)+.5)/k:   # the line may run past many short pieces of the road
            m=Point(s['a']+(s['b']-s['a'])*t);best=None
            for j in DT.query(m.buffer(16)):
                d=DR[j];x=DT.geometries[j].distance(m)
                if d['v']==s['v'] and abs(math.sin(ang(s['a'],s['b'])-ang(d['a'],d['b'])))<.3 and x<d['w']/2+5.2 and d['side']>1 and (best is None or x-d['w']/2<best[0]): best=(x-d['w']/2,d)
            hits.append(best)
        if hits[len(hits)//2]:
            s['on']=1
            for b in hits:
                if b: b[1]['side']=min(5.5,max(b[1]['side'],b[0]+1.5))
# ---- graph of deck points
pts=[];ix={};adj=collections.defaultdict(list)
def node(p):
    k=key(p)
    if k not in ix: ix[k]=len(pts);pts.append((float(p[0]),float(p[1])))
    return ix[k]
for s in S:
    a,b=s['a'],s['b'];l=math.hypot(*(b-a));n=max(1,math.ceil(l/4));s['nodes']=[node(a+(b-a)*i/n) for i in range(n+1)]
    for i,j in zip(s['nodes'],s['nodes'][1:]):
        d=math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1])
        if i!=j: adj[i].append((j,d,.55 if s.get('stair') else 1));adj[j].append((i,d,.55 if s.get('stair') else 1))
PT=np.array(pts);tree=cKDTree(PT);own=collections.defaultdict(list)
for s in S:
    for i in s['nodes']: own[i].append(s)
wide=lambda i:max(s['w']/2+s['side'] for s in own[i])
for i in range(len(PT)):
    for j in tree.query_ball_point(PT[i],20):
        if j<=i: continue
        a,b=own[i][0],own[j][0];d=math.hypot(*(PT[i]-PT[j]))
        if a['v']==b['v'] and not a.get('stair') and not b.get('stair') and d<wide(i)+wide(j)+1.5 and abs(math.sin(ang(a['a'],a['b'])-ang(b['a'],b['b'])))<.35:
            t=PT[j]-PT[i];u=(a['b']-a['a'])/math.hypot(*(a['b']-a['a']))
            if abs(t@u)<2.6: adj[i].append((j,d*.04+abs(t@u),0));adj[j].append((i,d*.04+abs(t@u),0))
G=np.array([q(*p) for p in PT]);wet=np.array([SEA.intersects(Point(p)) for p in PT])
pin=np.zeros(len(PT),bool);deg=np.array([len([e for e in adj[i] if e[2]]) for i in range(len(PT))])
for i in range(len(PT)):
    k=key(PT[i])
    if (plain[k] or deg[i]==1) and not wet[i]: pin[i]=True
    # the edge of the map
    if not(X0+15<PT[i][0]<X1-15 and Z0+15<PT[i][1]<Z1-15): pin[i]=False
# ---- crossings
clear=lambda u:3.0 if u['cls'] in FOOT else (4.6 if u['road'] and u['cls'] not in FAST else 4.5) if u['road'] else 3.6
UL=[LineString([u['a'],u['b']]) for u in under];UT=shapely.STRtree(UL);SL=[LineString([s['a'],s['b']]) for s in S];ST=shapely.STRtree(SL)
need=[];stack=[]
for si,s in enumerate(S):
    if s.get('stair') or s.get('ext'): continue
    for j in UT.query(SL[si],'crosses'):
        u=under[j]
        if u['v']>=s['v'] and s['v']>0 and u['v']>0: continue
        p=SL[si].intersection(UL[j])
        if not u['road'] and u['cls'] not in('standard_gauge','light_rail','subway'): continue
        half=6 if u['cls'] in FAST else 2 if u['cls'] in FOOT else 4
        for i in s['nodes']:
            d=math.hypot(PT[i][0]-p.x,PT[i][1]-p.y)
            if d<=half+4: need.append((i,q(p.x,p.y)+clear(u),j,(p.x,p.y)))
    for j in ST.query(SL[si],'crosses'):
        u=S[j]
        if u['v']<s['v'] and not u.get('on') and not u.get('stair') and not s.get('on'):
            p=SL[si].intersection(SL[j]);lo=min(u['nodes'],key=lambda i:math.hypot(PT[i][0]-p.x,PT[i][1]-p.y))
            for i in s['nodes']:
                if math.hypot(PT[i][0]-p.x,PT[i][1]-p.y)<10: stack.append((i,lo,clear(u)))
rail=np.array([all(s.get('rail') for s in own[i]) for i in range(len(PT))]);tram=np.array([all(s['cls']=='light_rail' for s in own[i]) for i in range(len(PT))])
fast=np.array([all(s['cls'] in FAST or s['sub']=='link' for s in own[i]) for i in range(len(PT))]);foot=np.array([all(s['foot'] for s in own[i]) for i in range(len(PT))])
over_fast=set(i for i,_,j,_ in need if under[j]['cls'] in FAST and 380<PT[i][1]<800)
def spread(src,g,sign):
    """sign +1: lowest ceiling reachable from fixed points; -1: highest floor implied by the needs"""
    best=np.full(len(PT),np.inf);h=[]
    for i,v in src: v*=sign; h.append((v,i))
    heapq.heapify(h)
    while h:
        v,i=heapq.heappop(h)
        if v>=best[i]: continue
        best[i]=v
        for j,d,k in adj[i]:
            n=v+d*(g[i] if k==1 or k==0 else .62)
            if n<best[j]: heapq.heappush(h,(n,j))
    return best*sign
Lraw=L.copy()
def solve(final=False):
    G=np.array([q(*p) for p in PT])
    grade=np.where(foot,.105,np.where(fast,.075,.06));grade[rail]=.045;grade[tram]=.075
    # streets over the turnpike stay nearly level: the highway is what sinks
    pike=np.array([(not foot[i]) and (not fast[i]) and (not rail[i]) and 440<PT[i][1]<760 and -1700<PT[i][0]<1000 for i in range(len(PT))]);grade[pike]=.055 if final else .03
    lo=np.where(wet,np.where(foot,3.0,np.where(rail,2.4,3.6)),G+.02);lo[wet]=np.maximum(lo[wet],0)
    # the Zakim and the Leverett bridge fly well above the boats
    hi=np.array([bool(wet[i]) and PT[i][1]<-1600 and any('Fitzgerald' in s['n'] or 'Leverett' in s['n'] for s in own[i]) for i in range(len(PT))]);lo[hi]=np.maximum(lo[hi],10)
    lo[tram]=np.maximum(lo[tram],np.maximum(G[tram],0)+7.6)   # the Lechmere viaduct stays up all the way over
    for i,v,_,_ in need: lo[i]=max(lo[i],v)
    fixed=[(i,G[i]) for i in range(len(PT)) if pin[i]];ub=spread(fixed,grade,1)
    h=None
    for rnd in range(4):
        f=spread([(i,lo[i]) for i in range(len(PT))],grade,-1);h=np.minimum(f,ub);h[pin]=G[pin]
        for i,j,c in stack: lo[i]=max(lo[i],h[j]+c)
    floor=np.minimum(f,ub);nb=[[(j,1/max(d,.3)) for j,d,k in adj[i]] for i in range(len(PT))]
    I=np.repeat(range(len(PT)),[len(n) for n in nb]);J=np.array([j for n in nb for j,_ in n]);w=np.array([x for n in nb for _,x in n]);sw=np.bincount(I,w,len(PT))
    for _ in range(500):
        a=np.bincount(I,w*h[J],len(PT))/np.maximum(sw,1e-9);h=np.where(sw>0,np.clip(h*.3+a*.7,floor,np.maximum(ub,floor)),h);h[pin]=G[pin]
    return h,G,lo,ub
h,G,lo,ub=solve()
# ---- sink the lower road where the deck above could not get high enough
# city underpasses that the source data does not mark as sunken: the middle lanes of Commonwealth Avenue below Mass Ave
DIP=[(-1327.,431.,95.)];dips=[(x,z,r,[LineString([u['a'],u['b']]) for u in under if u['n'].startswith('Commonwealth') and u['road'] and u['cls'] not in FOOT and math.dist((u['a']+u['b'])/2,(x,z))<r+15]) for x,z,r in DIP]
dipped=lambda u,p:u['n'].startswith('Commonwealth') and any(math.dist(p,(x,z))<25 for x,z,_ in DIP)
low=[]
for i,v,j,p in need:
    d=v-h[i]
    if d>.25 and (under[j]['cls'] in FAST or not under[j]['road'] or 'Haul' in under[j]['n'] or 'Bypass' in under[j]['n'] or dipped(under[j],p)): low.append((p,min(d,9.5)))
if low:
    LP=np.array([p for p,_ in low]);LD=np.array([d for _,d in low]);LT=cKDTree(LP)
    ug=[UL[j] for j,u in enumerate(under) if u['cls'] in FAST or (not u['road'] and u['cls'] in('standard_gauge','subway','light_rail')) or 'Haul' in u['n'] or 'Bypass' in u['n']]
    
    # only the lanes that pass below, followed out from the crossing
    dl_=[]
    for x,z,r,L_ in dips:
        got=[l for l in L_ if any(l.distance(Point(p))<.5 for p,_ in low)];grow=True
        while grow:
            new=[l for l in L_ if l not in got and any(l.distance(g)<.1 for g in got) and l.distance(Point(x,z))<r];got+=new;grow=bool(new)
        dl_+=got
    print('underpass lanes',len(dl_),'m',round(sum(l.length for l in dl_)));dz=unary_union([l.buffer(3) for l in dl_]) if dl_ else Point(1e6,1e6);ug+=dl_
    U=shapely.STRtree(ug)
    solid=[LineString(P2(r['p'])).buffer(r['w']/2+.3) for r in allroads if r['k']==1 and 'Haul' not in N[r['n']] and 'Bypass' not in N[r['n']]]
    onb=unary_union([l.buffer(9 if not s['foot'] else 6) for l,s in zip(SL,S) if not s.get('stair')])
    solid=[g for g in shapely.difference(solid,onb) if not g.is_empty]+[LineString(P2(r['p'])).buffer(.8) for r in W['paths']+[p for t in O['tiles'].values() for p in t.get('paths',[])] if not r.get('b')]
    zone=unary_union([Point(x,z).buffer(32) for x,z,_ in DIP]);solid=[g if g.distance(dz)>0 else g.difference(dz.buffer(1.6)).difference(onb.intersection(zone)) for g in solid]
    solid=[g for g in solid if not g.is_empty];solid+=[Point(PT[i]).buffer(1 if math.dist(PT[i],(-1330,431))<30 else (3 if foot[i] else wide(i))+1) for i in range(len(PT)) if pin[i]];KT=shapely.STRtree(solid);cut=0;blocked=0
    for b in range(D['h']):
        for a in range(D['w']):
            x,z=D['x0']+a*8,D['z0']+b*8
            js=LT.query_ball_point((x,z),160)
            if not js: continue
            pt=Point(x,z);near=U.query_nearest(pt,return_distance=True,all_matches=False)
            if near[1][0]>13: continue
            d=np.hypot(LP[js,0]-x,LP[js,1]-z);dep=(LD[js]-(np.maximum(0,d-9)*.075 if dz.distance(Point(x,z))<14 else np.maximum(0,d-18)*.045)).max()
            if dep<=.1: continue
            if len(KT.query(box(x-5,z-5,x+5,z+5),'intersects')): blocked+=1; continue
            L[b,a]=max(L[b,a]-dep,.25 if SEA.distance(pt)<60 else -1.2);cut+=1
    print('sunk nodes',cut,'kept for neighbours',blocked)
# ---- tunnel mouths: the road dives over the last stretch and goes in under its neighbours
MO=[];con=collections.defaultdict(list);open_=collections.defaultdict(list)
for r in pq.read_table('raw/segment.parquet').to_pylist():
    n=(r.get('names') or {}).get('primary') or ''
    if r['subtype']!='road' or not(r['class'] in FAST or re.match('Huntington|Legends',n)): continue
    c=xy(np.array(shapely.from_wkb(r['geometry']).coords)[:,:2])
    if c[:,0].max()<X0 or c[:,0].min()>X1 or c[:,1].max()<Z0 or c[:,1].min()>Z1: continue
    g=LineString(c);iv=[f['between'] or [0,1] for f in r['road_flags'] or [] if 'is_tunnel' in f['values']];cut=sorted({0,1,*[t for a in iv for t in a]})
    for a,b in zip(cut,cut[1:]):
        if (b-a)*g.length<.1: continue
        t=any(x<=(a+b)/2<=y for x,y in iv);l=shapely.ops.substring(g,a,b,normalized=True);p=np.array(l.coords)
        far=lambda e:np.array(l.interpolate(min(12,l.length) if e==0 else max(0,l.length-12)).coords[0])
        for e in(0,-1): con[key(p[e])].append((t,p[e],p[e]-far(e)))
        if not t:
            for x,y in zip(p,p[1:]): d=math.dist(x,y);open_[key(x)].append((key(y),d));open_[key(y)].append((key(x),d))
for k,v in con.items():
    a=[x for x in v if not x[0]];b=[x for x in v if x[0]]
    if len(a)!=1 or len(b)!=1 or not(X0+15<k[0]<X1-15 and Z0+15<k[1]<Z1-15): continue
    r=game_road(k-a[0][2]*.3,k-a[0][2]*.1) if math.hypot(*a[0][2])>1 else None
    if r is None or r.get('hi') or (SL and min(l.distance(Point(k)) for l,s in zip(SL,S) if not s['foot'])<4): continue
    d=a[0][2]/math.hypot(*a[0][2]);MO.append((np.array(k),d,r['w']))
AP=[];AD=[]
for p,d,w in MO:
    D_={key(p):0};hq=[(0,key(p))]
    while hq:
        x,k=heapq.heappop(hq)
        if x>D_[k]: continue
        for k2,l in open_[k]:
            m=max(1,int(l//3))
            for i in range(m+1):
                if x+l*i/m<112: AP.append((k[0]+(k2[0]-k[0])*i/m,k[1]+(k2[1]-k[1])*i/m));AD.append(5.6-(x+l*i/m)*.05)
            if x+l<112 and x+l<D_.get(k2,1e9): D_[k2]=x+l;heapq.heappush(hq,(x+l,k2))
if MO:
    AT=cKDTree(np.array(AP));AD=np.array(AD);solid=[LineString(P2(r['p'])).buffer(r['w']/2+.3) for r in allroads if r['k']==1]+[LineString(P2(r['p'])).buffer(.8) for r in W['paths']+[p for t in O['tiles'].values() for p in t.get('paths',[])] if not r.get('b')]+[BT.geometries[j].buffer(-1) for j in range(len(BT.geometries))]
    KM=shapely.STRtree(solid);KH=shapely.STRtree([LineString(P2(r['p'])).buffer(r['w']/2) for r in allroads if r['k']==1]+[BT.geometries[j].buffer(-1) for j in range(len(BT.geometries))]);nc=nb_=0;L0=L.copy();rows_=[]
    def q0(x,z):
        global L
        k,L=L,L0;v=q(x,z);L=k;return v
    def qr(x,z):
        global L
        k,L=L,Lraw;v=q(x,z);L=k;return v
    # how deep each grid node would like to be, which ones may move at all, and then one least-squares solve for the whole
    # city: near the wish at the mouths, without folds along any road
    from scipy.sparse import coo_matrix
    MP=cKDTree(np.array([p for p,_,_ in MO]));var={};want=[];wt=[];ub_=[]
    for b in range(D['h']):
        for a in range(D['w']):
            x,z=D['x0']+a*8,D['z0']+b*8;d0,j0=AT.query((x,z))
            if d0>24: continue
            if any((np.array((x,z))-MO[k][0])@MO[k][1]>1 for k in MP.query_ball_point((x,z),22)): nb_+=1;continue
            if d0<5.5: shut_=len(KH.query(box(x-1.2,z-1.2,x+1.2,z+1.2),'intersects'))
            else: shut_=len(KM.query(box(x-2.5,z-2.5,x+2.5,z+2.5),'intersects'))
            top=L0[b,a]-(.25 if SEA.distance(Point(x,z))<60 else -1.1)
            if shut_ or top<.1: nb_+=1;continue
            js=AT.query_ball_point((x,z),10.5);dep=max([AD[j] for j in js] or [0])-(Lraw[b,a]-L0[b,a])
            var[b,a]=len(want);want.append(min(max(dep,0),top));wt.append(.12+.5*(MP.query((x,z))[0]<16) if js else .02);ub_.append(max(top,.11))
    I_=[];J_=[];V_=[];n_=0
    for r in allroads:
        l=LineString(P2(r['p']))
        if l.length<9 or AT.query(l.centroid.coords[0])[0]>l.length/2+24: continue
        t=np.arange(0,l.length-.5,3);A_=shapely.get_coordinates(shapely.line_interpolate_point(l,t));d=(shapely.get_coordinates(shapely.line_interpolate_point(l,t+.5))-A_)*2;nr_=AT.query(A_)[0]<26
        for o in(-.36,0,.36):
            C=A_+np.stack([-d[:,1],d[:,0]],1)*o*r['w'];co=[]
            for x,z in C:
                fx=(x-D['x0'])/8;fz=(z-D['z0'])/8;a,b=int(fx),int(fz);u,v=fx-a,fz-b
                co.append([((b,a),(1-u)*(1-v)),((b,a+1),u*(1-v)),((b+1,a),(1-u)*v),((b+1,a+1),u*v)])
            for k in range(3,len(C)-3):
                if not nr_[k]: continue
                for m_,c_ in((k-3,1),(k+3,1),(k,-2)):
                    for node,w in co[m_]:
                        if node in var: I_.append(n_);J_.append(var[node]);V_.append(w*c_)
                n_+=1
    want=np.array(want);wt=np.array(wt);A_=coo_matrix((V_,(I_,J_)),(n_,len(want))).tocsr();rw_=np.ones(n_)
    ub_=np.array(ub_);dl=np.minimum(want*.3,ub_)
    for _ in range(6): # projected gradient with momentum; folds that are still too sharp count more in the next round
        R_=A_.multiply(rw_[:,None]).tocsr();v=np.random.default_rng(1).random(len(want))
        for _ in range(25): v=R_.T@(R_@v);v/=np.linalg.norm(v)
        st=1/(1.05*np.linalg.norm(R_.T@(R_@v))+.62**2);y=dl;m_=1
        for _ in range(500):
            nw=np.clip(y-st*(R_.T@(R_@y)+wt**2*(y-want)),0,ub_);m2_=(1+math.sqrt(1+4*m_*m_))/2;y=nw+(m_-1)/m2_*(nw-dl);dl=nw;m_=m2_
        f_=abs(A_@dl);rw_*=np.clip(f_/.7,1,2.5)
    print('folds left over 1 m',int((f_>1).sum()),'worst',round(float(f_.max()),2))
    for(b,a),k in var.items():
        if dl[k]>.03: L[b,a]=L0[b,a]-dl[k];nc+=1
    print('depth at the mouths',sorted(round(float(q0(*(p-d*3))-q(*(p-d*3))),1) for p,d,_ in MO))
    print('tunnel mouths',len(MO),'nodes dug',nc,'kept for neighbours',nb_)
O['mouths']=[[round(float(p[0]),1),round(float(p[1]),1),round(math.atan2(d[1],d[0]),3),w] for p,d,w in MO]
need=[(i,q(*p)+clear(under[j]),j,p) for i,_,j,p in need]
h,G,lo,ub=solve(True)
# the hairpin of the Fiedler ramp is a level landing
A_=[i for i in range(len(PT)) if foot[i] and math.dist(PT[i],(-36.4,-304.6))<3.2]
if A_:
    mean=np.mean(h[A_]);R_=[i for i in range(len(PT)) if foot[i] and 'Fiedler' in own[i][0]['n'] and math.dist(PT[i],(-36.4,-304.6))<24 and not pin[i] and i not in A_];h[A_]=mean
    for _ in range(300):
        for i in R_:
            if adj[i]: ww=[1/max(d,.3) for _,d,_ in adj[i]];h[i]=sum(h[j]*x for (j,_,_),x in zip(adj[i],ww))/sum(ww)
rep=collections.defaultdict(list)
for i,v,j,p in need:
    s=own[i][0];rep[(s['n'] or s['id'][:8],s['cls'])].append((h[i]-(v-clear(under[j])),under[j]['n'] or under[j]['cls'],round(p[0]),round(p[1]),clear(under[j])))
if __name__=='__main__' and 'report' in sys.argv:
    for k,v in sorted(rep.items(),key=lambda e:min(a[0]-a[4] for a in e[1])):
        m=min(v,key=lambda a:a[0]-a[4])
        if m[0]<m[4]-.6: print(k,'clearance %.1f of %.1f'%(m[0],m[4]),m[1:4],'of',len(v))
    g=[abs(h[i]-h[j])/d for i in adj for j,d,k in adj[i] if k==1 and d>1];print('spans',len(S),'points',len(PT),'pinned',pin.sum(),'max height',h.max(),'grades p50/p95/max',np.percentile(g,[50,95,100]).round(3))
    for n in('Arthur Fiedler Footbridge','Dartmouth Street Overpass','Gloucester Street Overpass','Silber Way','Frances Appleton Bridge','Longfellow Bridge','Massachusetts Avenue','Berkeley Street','Arlington Street','Tremont Street'):
        print(n,[tuple(np.round(e[:1],1))+e[1:4] for e in sorted({(round(a[0],1),)+a[1:] for k,v in rep.items() if k[0]==n for a in v})][:5])

# ---- low approaches lie on earth: the ground beside them rises to meet the deck, except where something passes below
def embank():
    from scipy.sparse import coo_matrix
    var={};rows=[];tgt=[];wgt=[];cap=[]
    free=cKDTree(np.array([p for _,_,_,p in need]));seen=set()
    def cell_(x,z):
        fx=(x-D['x0'])/8;fz=(z-D['z0'])/8;a,b=int(fx),int(fz);u,v=fx-a,fz-b
        return [((b,a),(1-u)*(1-v)),((b,a+1),u*(1-v)),((b+1,a),(1-u)*v),((b+1,a+1),u*v)]
    for s in S:
        if s.get('stair') or s.get('on'): continue
        u=(s['b']-s['a'])/math.hypot(*(s['b']-s['a']));n=np.array([-u[1],u[0]]);W2=s['w']/2+s['side']
        for i in s['nodes']:
            if not(X0+20<PT[i][0]<X1-20 and Z0+20<PT[i][1]<Z1-20): continue
            for o in(-W2-1.5,-W2,-W2/2,0,W2/2,W2,W2+1.5):
                x,z=PT[i]+n*o;g=h[i]-q(x,z);c=cell_(x,z);on=abs(o)<=W2
                if g<1.1 and not s.get('rail') and not wet[i]: rows.append(c);tgt.append(max(0,g-.02));wgt.append(1. if on else .5);cap.append(g if on else 9)
                elif on and g<9: rows.append(c);tgt.append(0);wgt.append(0);cap.append(g-.05)
    for c,w in zip(rows,wgt):
        if w:
            for k,_ in c:
                if k in var or k in seen: continue
                seen.add(k);x,z=D['x0']+k[1]*8,D['z0']+k[0]*8
                if free.query((x,z))[0]<13 or SEA.distance(Point(x,z))<9: continue
                var[k]=len(var)
    I=[];J=[];V=[]
    for r,c in enumerate(rows):
        for k,w in c:
            if k in var: I.append(r);J.append(var[k]);V.append(w)
    A=coo_matrix((V,(I,J)),(len(rows),len(var))).tocsr();t=np.array(tgt);w=np.array(wgt);cp=np.maximum(np.array(cap),0);r=np.zeros(len(var));y=r;m=1.
    # neighbours rise together
    I=[];J=[];V=[];nr=0
    for (b,a),i in var.items():
        for k in((b,a+1),(b+1,a)):
            if k in var: I+=[nr,nr];J+=[i,var[k]];V+=[.25,-.25];nr+=1
    R=coo_matrix((V,(I,J)),(nr,len(var))).tocsr();st=1/60.
    for _ in range(4000):
        e=A@y;gr=A.T@(w*(e-t)+6*np.maximum(0,e-cp))+R.T@(R@y)+.03*y;nw=np.clip(y-st*gr,0,1.1);m2=(1+math.sqrt(1+4*m*m))/2;y=nw+(m-1)/m2*(nw-r);r=nw;m=m2
    for _ in range(60): # never through the deck
        over=A@r-cp;bad=over>.005
        if not bad.any(): break
        for j in np.where(bad)[0]:
            a0,a1=A.indptr[j],A.indptr[j+1];ix_=A.indices[a0:a1];v=A.data[a0:a1];d=float(v@r[ix_]-cp[j])
            if d>0 and v@v>1e-6: r[ix_]=np.maximum(0,r[ix_]-v*d/(v@v))
    f=w==1;print('banks: nodes',int((r>.03).sum()),'gap before p50/p90 %.2f %.2f after %.2f %.2f'%(*np.percentile(t[f],[50,90]),*np.percentile((t-A@r)[f],[50,90])),'through deck',int(((A@r-cp)>.03).sum()))
    for (b,a),i in var.items(): L[b,a]+=r[i]
embank();G=np.array([q(*p) for p in PT])

# ================================================================ write
QA=8  # sections a deck side is tested in
wtr=[Polygon(P2(w['p'])).buffer(0) for w in W['waters'] if 'Lagoon' in w['n'] and 'Storrow' not in w['n']];LAG=unary_union(wtr);old=[]
for p in W['paths']:  # the Public Garden lagoon keeps the footbridge already built there
    if p.get('b'):
        c=P2(p['p']);m=c[len(c)//2] if len(c)>2 else c.mean(0)
        if LAG.contains(Point(m)): old.append(LineString(c).buffer(1.5))
old=unary_union(old);pc=[]
for si,s in enumerate(S):
    if s['foot'] and not re.search('Fiedler|Overpass|Appleton',s['n']) and old.distance(SL[si])<22: continue
    if s.get('on') or old.contains(SL[si]) or old.contains(Point((s['a']+s['b'])/2)): continue
    for a,b in zip(s['nodes'],s['nodes'][1:]):
        if a==b: continue
        ga,gb=G[a],G[b]
        if max(h[a]-ga,h[b]-gb)<.06 and not(wet[a] or wet[b]): continue
        d=PT[b]-PT[a];l=math.hypot(*d);u=d/l;pc.append(dict(s=s,si=si,a=a,b=b,u=u,n=np.array([-u[1],u[0]]),l=l,m=(PT[a]+PT[b])/2,h=(h[a]+h[b])/2,sd=[s['side'],s['side']],rail=[1,1]))
MT=cKDTree(np.array([p['m'] for p in pc]))
for p in pc:   # neighbours running alongside share the gap between them
    for j in MT.query_ball_point(p['m'],24):
        o=pc[j]
        if o is p or o['s'] is p['s'] or abs(o['h']-p['h'])>1 or abs(p['u']@o['n'])>.3: continue
        r=o['m']-p['m'];
        if abs(r@p['u'])>3.2: continue
        k=0 if r@p['n']>0 else 1;gap=abs(r@p['n'])-p['s']['w']/2-o['s']['w']/2
        if abs(r@p['n'])>1: p['sd'][k]=min(p['sd'][k],max(0,gap*(.5 if o['s']['side']>.4 and p['s']['side']>.4 else 1)))
def body(p):
    a,b,n,w=PT[p['a']],PT[p['b']],p['n'],p['s']['w']/2;e=p['u']*.15
    return Polygon([a-e+n*(w+p['sd'][0]),b+e+n*(w+p['sd'][0]),b+e-n*(w+p['sd'][1]),a-e-n*(w+p['sd'][1])])
dg=collections.Counter(i for p in pc for i in(p['a'],p['b']))
chain=lambda p,o:any(i in(o['a'],o['b']) and dg[i]==2 for i in(p['a'],p['b']))
BD=[body(p) for p in pc];BDT=shapely.STRtree(BD)
# a crosswalk on a road bridge is paint on the road, not a slab of its own
flatc=set()
for i,p in enumerate(pc):
    if p['s']['foot'] and not p['s'].get('stair'):
        for j in BDT.query(Point(p['m']),'intersects'):
            o=pc[j]
            if not o['s']['foot'] and not o['s'].get('rail') and abs(o['h']-p['h'])<.75 and abs((p['m']-o['m'])@o['n'])<o['s']['w']/2+.3: flatc.add(i);break
pc=[p for i,p in enumerate(pc) if i not in flatc];BD=[body(p) for p in pc];BDT=shapely.STRtree(BD);print('links: crossings laid on their bridge',len(flatc))
for i,p in enumerate(pc):
    for k,sg in((0,1),(1,-1)):
        off=p['s']['w']/2+p['sd'][k]
        for t in(.12,.5,.88):
            for ex in(.45,1.6 if p['s']['side']>.4 else .45):
                q0=PT[p['a']]*(1-t)+PT[p['b']]*t+p['n']*sg*(off+ex);hh=h[p['a']]*(1-t)+h[p['b']]*t
                for j in BDT.query(Point(q0),'intersects'):
                    if j!=i and abs(pc[j]['h']-hh)<.9 and not chain(p,pc[j]): p['rail'][k]=0
for p in pc:
    if p['s'].get('rail'): p['rail']=[1,1]
SP=[];run=None
for p in pc:
    s=p['s']
    if not(run and run['s'] is not None and run['s']['id']==s['id'] and run['end']==p['a'] and run['s']['w']==s['w'] and bool(run['s'].get('stair'))==bool(s.get('stair'))):
        g=s['g'];k=4 if s.get('stair') else 5 if s.get('rail') else 0 if s['foot'] else 2 if s['side']==.7 else 3 if s['cls']=='service' else 1
        run=dict(s=s,end=None,o=dict(p=[round(v*10) for v in PT[p['a']]],h=[round(h[p['a']]*100)],w=round(s['w'],1),k=k,l=[],r=[],e=[],n=s['n'],b=1 if g and(g.get('cl') or g.get('cr')) else 0,o=g['o'] if g else 1))
        SP.append(run['o'])
    o=run['o'];run['end']=p['b'];run['s']=s;o['p']+=[round(v*10) for v in PT[p['b']]];o['h'].append(round(h[p['b']]*100));o['l'].append(round(p['sd'][0]*10));o['r'].append(round(p['sd'][1]*10));o['e'].append(p['rail'][0]+2*p['rail'][1])
# ---- the street data: pieces up on a deck leave the ground
kept=set((p['si'],p['a'],p['b']) for p in pc);KS=[];KU=[];KF=[]
for si,s in enumerate(S):
    for a,b in zip(s['nodes'],s['nodes'][1:]):
        if a!=b and((si,a,b) in kept or (s.get('on') and max(h[a]-G[a],h[b]-G[b])>.06)): KU.append(max(h[a]-G[a],h[b]-G[b])>.45 or wet[a] or wet[b]);KS.append(LineString([PT[a],PT[b]]));KF.append(2 if s.get('rail') else s['foot'])
KT2=shapely.STRtree(KS)
def up(m,u,foot,tol,high=0):
    for j in KT2.query(Point(m).buffer(tol)):
        c=np.array(KS[j].coords);v=c[1]-c[0];v/=math.hypot(*v) or 1
        if KF[j]==foot and (KU[j] or not high) and KS[j].distance(Point(m))<tol and abs(v[0]*u[1]-v[1]*u[0])<.25: return True
def split(r,foot):
    c=P2(r['p']);out=[];cur=[c[0]];st=None
    for a,b in zip(c,c[1:]):
        l=math.hypot(*(b-a));n=max(1,math.ceil(l/4))
        if l<.01: continue
        for i in range(n):
            A=a+(b-a)*i/n;B=a+(b-a)*(i+1)/n;f=bool(up((A+B)/2,(b-a)/l,foot,1.7,1))
            if st is not None and f!=st: out.append((st,cur));cur=[A]
            elif i>0 and len(cur)>1 and st==f and np.allclose(cur[-1],A): cur.pop()
            cur.append(B);st=f
    out.append((st,cur));res=[]
    for f,p in out:
        q0=dict(r);q0['p']=[round(float(v),1) for x in p for v in x]
        if f: q0['hi']=1
        res.append(q0)
    return res if any(f for f,_ in out) else [r]
n0=0
for T in [W]+list(O['tiles'].values()):
    if 'roads' in T: T['roads']=[x for r in T['roads'] for x in split(r,r['k']==3)]
    if 'paths' in T: T['paths']=[x if not(T is W and r.get('b') and old.contains(Point(P2(r['p']).mean(0)))) else r for r in T['paths'] for x in split(r,True)]
    n0+=sum('hi' in r for r in T.get('roads',[])+T.get('paths',[]));T.pop('decks',None)
C=np.array(W['nodes']+O['nodes']).reshape(-1,2);ne=0
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        a,b=C[E[i]],C[E[i+1]];l=math.hypot(*(b-a))
        if l<.05: continue
        if up((a+b)/2,(b-a)/l,not E[i+2]&3,1.7) or up((a+b)/2,(b-a)/l,bool(E[i+2]&3),1.0): E[i+2]|=4096;ne+=1
# short links that lie on a deck without following its line, between ways that are up
upn=collections.Counter(E[i+k] for E in(W['edges'],O['edges']) for i in range(0,len(E),4) if E[i+2]&4096 for k in(0,1))
HB=[b for b,p in zip(BD,pc) if p['h']-(G[p['a']]+G[p['b']])/2>.3];HT=shapely.STRtree(HB);nl=0;more=True
while more:
    more=False
    for E in(W['edges'],O['edges']):
        for i in range(0,len(E),4):
            if E[i+2]&4096 or not E[i+2]&12 or not(upn[E[i]] or upn[E[i+1]]): continue
            l=LineString([C[E[i]],C[E[i+1]]])
            if l.length<.05: continue
            on_=[HB[j] for j in HT.query(l,'intersects')]
            if on_ and l.intersection(unary_union(on_)).length>.8*l.length: E[i+2]|=4096;upn[E[i]]+=1;upn[E[i+1]]+=1;nl+=1;more=True
print('links on decks',nl)
# ---- the source map leaves some ramps ending just short of the street: join them up
nb=collections.defaultdict(set);ups=set()
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        nb[E[i]].add(E[i+1]);nb[E[i+1]].add(E[i])
        if E[i+2]&4096: ups|={E[i],E[i+1]}
fied={i for r in W['roads'] if 'Fiedler' in N[r['n']] for q0 in(r['p'][:2],r['p'][-2:]) for i in cKDTree(C).query_ball_point(q0,1.5)}
walk={n for E in(W['edges'],O['edges']) for i in range(0,len(E),4) if E[i+2]&12 for n in E[i:i+2]}
CT=cKDTree(C);nW=len(W['nodes'])//2;nj=0
for n in sorted(ups|{m for n in ups for m in nb[n] if len(nb[m])==1}):
    if len(nb[n])!=1: continue
    i=tree.query(C[n])[1]
    if h[i]-G[i]>.6 or wet[i]: continue
    c=sorted((math.hypot(*(C[m]-C[n])),m) for m in CT.query_ball_point(C[n],22 if n in fied else 11.5) if m!=n and m not in nb[n] and m not in ups and m in walk)
    for d,m in c:
        l=LineString([C[n],C[m]])
        if d<.3 or len(BT.query(l,'intersects')) or l.intersects(SEA): continue
        core=n<nW and m<nW;(W if core else O)['edges']+=[n,m,40,30];nj+=1
        P=dict(p=[round(float(v),1) for q0 in(C[n],C[m]) for v in q0],w=3.0,b=0,s=0);x,z=(C[n]+C[m])/2
        T=W if core else O['tiles'].get(f'{math.floor(x/260)},{math.floor(z/260)}')
        if T is not None: T.setdefault('paths',[]).append(P)
        break
print('ramps joined to the street',nj)
# ---- walls and fences that would cut through a deck, its landing or a joined ramp go
lowdeck=[b.buffer(.35) for b,p in zip(BD,pc) if p['h']-(G[p['a']]+G[p['b']])/2<2.3]
lowdeck+=[LineString([C[E[i]],C[E[i+1]]]).buffer(1.6) for E,F in((W['edges'],W),(O['edges'],O)) for i in range(0,len(E),4) if E[i+2]==40 and E[i+3]==30 and (E[i] in ups or E[i+1] in ups)]
lowdeck+=[Point(PT[i]).buffer(max(s['w'] for s in own[i])/2+1.2) for i in range(len(PT)) if pin[i]]
LT2=shapely.STRtree(lowdeck);nf=0
for T in [W]+list(O['tiles'].values()):
    F=T.get('fences') or [];K=[]
    for i in range(0,len(F),6):
        if len(LT2.query(LineString([F[i:i+2],F[i+2:i+4]]),'intersects')): nf+=1
        else: K+=F[i:i+6]
    if 'fences' in T: T['fences']=K
print('fence pieces cleared',nf)
# ---- buildings beside a sunken highway reach down to it
nb=0;H0=L;
def low_at(p,A):
    xs=[];
    for x,z in p: i=int(round((x-D['x0'])/8));j=int(round((z-D['z0'])/8));xs.append((Lraw[min(max(j,0),D['h']-1),min(max(i,0),D['w']-1)]-A[min(max(j,0),D['h']-1),min(max(i,0),D['w']-1)]))
    return max(xs)
for T in [W]+list(O['tiles'].values()):
    for b in T.get('buildings',[]):
        d=low_at(P2(b['p']),L)
        if d>.3 and 'y' in b: b['y']=round(b['y']-d,1);b['h']=round(b['h']+d,1);nb+=1
# ---- a walkway that passes right under a bridge dips to leave headroom
SPL=[LineString(np.array(s['p'],float).reshape(-1,2)/10) for s in SP];SPT=shapely.STRtree(SPL);dip=0
for a,s in enumerate(SP):
    if s['k']!=0: continue
    c=np.array(SPL[a].coords);cum=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))];h=np.array(s['h'],float)/100;h0=h.copy()
    for b in SPT.query(SPL[a],'crosses'):
        o=SP[b];cb=np.array(SPL[b].coords);cub=np.r_[0,np.cumsum(np.hypot(*np.diff(cb,axis=0).T))]
        X=SPL[a].intersection(SPL[b])
        for x in getattr(X,'geoms',[X]):
            x=x.centroid;d=SPL[a].project(x)
            if not 10<d<cum[-1]-10: continue
            y=np.interp(d,cum,h);yo=np.interp(SPL[b].project(x),cub,np.array(o['h'])/100)
            if .8<yo-y<3: h=np.minimum(h,np.maximum(yo-3+np.maximum(0,np.abs(cum-d)-o['w']/2-1)*.08,max(1,q(x.x,x.y)+.1)))
    h=np.minimum(h0,np.maximum(h,np.maximum(h0[0]-.09*cum,h0[-1]-.09*(cum[-1]-cum))))
    if (h<h0-.02).any(): s['h']=[int(round(v*100)) for v in h];dip+=1
print('walkways dipped under bridges',dip)
# ---- a walkway drawn over the edge of a road bridge lies level with it
lev=0;BUF=[l.buffer(o['w']/2+max(o['l']+o['r']+[0])/10+.4) for l,o in zip(SPL,SP)];BFT=shapely.STRtree(BUF)
for a,s in enumerate(SP):
    if s['k']!=0: continue
    c=np.array(SPL[a].coords);h=np.array(s['h'],float)/100;new=h.copy();hit=np.zeros(len(h),bool)
    for i,x in enumerate(c):
        for b in BFT.query(Point(x),'intersects'):
            o=SP[b]
            if o['k']!=1: continue
            cb=np.array(SPL[b].coords);cub=np.r_[0,np.cumsum(np.hypot(*np.diff(cb,axis=0).T))];y=np.interp(SPL[b].project(Point(x)),cub,np.array(o['h'])/100)
            if abs(y-h[i])<.9 and y>new[i]-.9: new[i]=max(y,new[i]) if hit[i] else y;hit[i]=True
    if hit.sum()<2 or abs(new-h).max()<.12: continue
    cum=np.r_[0,np.cumsum(np.hypot(*np.diff(c,axis=0).T))]
    for i in np.where(~hit)[0]: # ease back to its own height within 25 m
        j=np.where(hit)[0][np.argmin(abs(cum[np.where(hit)[0]]-cum[i]))];new[i]=h[i]+(new[j]-h[j])*max(0,1-abs(cum[i]-cum[j])/25)
    s['h']=[int(round(v*100)) for v in new];lev+=1
print('walkways levelled with the bridge beside them',lev)
# ---- a deck that floats less than a step above the ground is pressed towards it, easing back to its own height at 2.2 m.
# The new height depends only on the spot and the gap, so decks that met before still meet.
def press(g): return g if g<=0 or g>=2.2 else g*.3 if g<.75 else .225+(g-.75)*(2.2-.225)/(2.2-.75)
# Road bridges keep their height, and so does whatever touches one: their lanes would sink into the pavement.
RD_=shapely.STRtree([LineString(np.array(s['p'],float).reshape(-1,2)/10).buffer(s['w']/2+max(s['l']+s['r']+[0])/10+3) for s in SP if s['k'] in(1,2)])
pr_=0
for s in SP:
    if s['k'] in(1,2,5): continue
    p=np.array(s['p'],float).reshape(-1,2)/10
    for i,(x,z) in enumerate(p):
        y=q(x,z);g=s['h'][i]/100-y
        if 0<g<2.2 and not len(RD_.query(Point(x,z),'intersects')): s['h'][i]=int(round((y+press(g))*100));pr_+=1
print('links: deck points pressed to the ground',pr_)
# ---- where two road bridges meet, the sidewalk of one does not lie across the lanes of the other (-10: none here)
RP=[(a,LineString(p[i:i+2]).buffer(s['w']/2-.3,cap_style='flat'),(s['h'][i]+s['h'][i+1])/200) for a,s in enumerate(SP) if s['k'] in(1,2) for p in[np.array(s['p'],float).reshape(-1,2)/10] for i in range(len(p)-1) if math.dist(p[i],p[i+1])>.05]
RPT=shapely.STRtree([e[1] for e in RP]);cutw=0
for a,s in enumerate(SP):
    if s['k']!=1: continue
    p=np.array(s['p'],float).reshape(-1,2)/10
    for i in range(len(p)-1):
        l=math.dist(p[i],p[i+1])
        if l<.05: continue
        u=(p[i+1]-p[i])/l;n=np.array([-u[1],u[0]]);y=(s['h'][i]+s['h'][i+1])/200
        for side,sg in(('l',1),('r',-1)):
            w=s[side][i]/10
            if w<=.3: continue
            c=s['w']/2;g=Polygon([p[i]+n*sg*(c+.2),p[i+1]+n*sg*(c+.2),p[i+1]+n*sg*(c+w),p[i]+n*sg*(c+w)])
            if g.area>.1 and unary_union([RP[j][1] for j in RPT.query(g,'intersects') if RP[j][0]!=a and abs(RP[j][2]-y)<.7]).intersection(g).area>.35*g.area: s[side][i]=-10;cutw+=1
print('links: sidewalk pieces taken off other lanes',cutw)
# ---- decks that hardly leave the ground, and ways that would pass under one without headroom
AN=np.array(list(W['nodes'])+list(O['nodes']),float).reshape(-1,2);way_=[]
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        if E[i+2]&12 and not E[i+2]&4096 and math.dist(AN[E[i]],AN[E[i+1]])>.1: way_.append((E,i,LineString([AN[E[i]],AN[E[i+1]]])))
WY=shapely.STRtree([e[2] for e in way_]);flat_=0;shut=set();keepS=[]
for s in SP:
    p=np.array(s['p'],float).reshape(-1,2)/10;l=LineString(p);cum=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    over=lambda d:float(np.interp(d,cum,np.array(s['h'])/100)-q(*l.interpolate(d).coords[0]))
    J=[(j,l.project(l.intersection(way_[j][2]).centroid)) for j in WY.query(l,'crosses')]
    J=[(j,over(d)) for j,d in J if 3<d<l.length-3]
    if s['k']==0 and l.length<30 and J and max(over(d) for d in np.linspace(0,l.length,16))<.8:
        flat_+=1;b=l.buffer(.6)
        for E in(W['edges'],O['edges']):
            for i in range(0,len(E),4):
                if E[i+2]&4096 and b.contains(Point(AN[E[i]])) and b.contains(Point(AN[E[i+1]])): E[i+2]&=~4096
        x,z=l.centroid.coords[0];T=O['tiles'].get(f'{math.floor(x/260)},{math.floor(z/260)}')
        if W['B']['x0']<x<W['B']['x1'] and W['B']['z0']<z<W['B']['z1']: T=W
        if T is not None: T.setdefault('paths',[]).append(dict(p=[round(float(v),1) for a in p for v in a],w=3.0,b=0,s=0))
        continue
    keepS.append(s)
    if s['k']!=5: shut|={j for j,o in J if .3<o<1.98}
    if s['k'] in(1,2): # or under the low side of a ramp
        body=l.buffer(s['w']/2+max([0]+s['l']+s['r'])/10+.3,cap_style='flat')
        for j,_ in J:
            g=way_[j][2].intersection(body)
            if g.length>.3 and .3<min(over(l.project(Point(x))) for h in getattr(g,'geoms',[g]) for x in h.coords)<1.98: shut.add(j)
    if s['k'] in(0,1,3): # and those that run into its side
        body=l.buffer(s['w']/2+max([0]+s['l']+s['r'])/10-.3,cap_style='flat')
        for j in WY.query(body,'intersects'):
            g=way_[j][2].intersection(body)
            if g.length<.3: continue
            d=[l.project(Point(x)) for x in np.array(getattr(g,'geoms',[g])[0].coords)]
            if min(d)>3 and max(d)<l.length-3 and .45<min(over(x) for x in d) and max(over(x) for x in d)<1.7: shut.add(j)
for j in shut: E,i,_=way_[j];E[i+2]&=~12
# nobody can ride past the edge of the map, so no route may go there
out_=0;bd=O['B']
for E,i,l in way_:
    a,b,c,d=l.bounds
    if a<bd['x0']+15 or c>bd['x1']-15 or b<bd['z0']+15 or d>bd['z1']-15: E[i+2]&=~12;out_+=1
print('ways past the edge closed',out_)
SP=keepS
# ---- walkways and yards marked as bridges that never rise more than a big step are laid on the ground,
# unless that would leave a ledge against a deck that stays
def over_(s,l,cum,d): return float(np.interp(d,cum,np.array(s['h'])/100)-q(*l.interpolate(d).coords[0]))
LD=[]
for s in SP:
    p=np.array(s['p'],float).reshape(-1,2)/10;l=LineString(p);cum=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    LD.append((l,cum,l.buffer(s['w']/2+max([0]+s['l']+s['r'])/10+.2),max(over_(s,l,cum,d) for d in np.linspace(0,l.length,max(4,int(l.length/2))))))
LT=shapely.STRtree([e[2] for e in LD])
low={i for i,s in enumerate(SP) if (s['k'] in(0,3,4) and LD[i][3]<1.15 or s['k']==1 and LD[i][3]<.62) and LD[i][0].intersection(SEA).length<1}
while True:
    bad=set()
    for i in low:
        for j in LT.query(LD[i][0],'intersects'):
            if j in low: continue
            l,cum,b,_=LD[j];c=LD[i][0].intersection(b)
            if any(over_(SP[j],l,cum,l.project(Point(x)))>.35 for g in getattr(c,'geoms',[c]) for x in g.coords): bad.add(i)
    if not bad: break
    low-=bad
LB=shapely.STRtree([LD[i][0].buffer(.6) for i in sorted(low)]);lo_=sorted(low);hi_=shapely.STRtree([LD[i][0].buffer(.6) for i in range(len(SP)) if i not in low]);ne=0
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        if E[i+2]&4096:
            e=LineString([AN[E[i]],AN[E[i+1]]])
            if len(LB.query(e,'within')) and not len(hi_.query(e,'within')): E[i+2]&=~(4096|1024);ne+=1
LW=[LD[i][2] for i in lo_];LWT=shapely.STRtree(LW);back=set();nb_=0
for T in [W]+list(O['tiles'].values()):
    for w in('roads','paths'):
        for r in T.get(w,[]):
            if 'hi' not in r: continue
            l=LineString(P2(r['p']));m=l.interpolate(.5,normalized=True)
            c=[j for j in LWT.query(m,'within') if (SP[lo_[j]]['k']==0)==(w=='paths')]
            if c and l.intersection(unary_union([LW[j] for j in LWT.query(l,'intersects')])).length>.8*l.length: r.pop('hi');back|=set(c);nb_+=1
print('links: street pieces put back on the ground',nb_)
for n_,i in enumerate(lo_):
    if n_ in back or SP[i]['k']==1: continue
    s=SP[i];x,z=LD[i][0].centroid.coords[0];T=O['tiles'].get(f'{math.floor(x/260)},{math.floor(z/260)}')
    if W['B']['x0']<x<W['B']['x1'] and W['B']['z0']<z<W['B']['z1']: T=W
    if T is None: continue
    pp=[v/10 for v in s['p']]
    if s['k']==3: T.setdefault('roads',[]).append(dict(p=pp,w=s['w'],k=0,n=-1,o=0,b=0))
    else: T.setdefault('paths',[]).append(dict(p=pp,w=3.0,b=0,s=0))
SP=[s for i,s in enumerate(SP) if i not in low]
print('links: low decks laid on the ground',len(low),'ways',ne)
# ---- no ground sticks out through a road bridge
def poke():
    PT_=[]
    for s in SP:
        if s['k'] not in(1,2): continue
        p=np.array(s['p'],float).reshape(-1,2)/10
        for i in range(len(p)-1):
            l=math.dist(p[i],p[i+1])
            if l<.05: continue
            u=(p[i+1]-p[i])/l;n=np.array([-u[1],u[0]])
            for t in(0,.5,1):
                for o in(-.5,-.25,0,.25,.5):
                    x,z=p[i]+u*l*t+n*s['w']*o
                    if X0+24<x<X1-24 and Z0+24<z<Z1-24: PT_.append((x,z,(s['h'][i]*(1-t)+s['h'][i+1]*t)/100))
    k=0
    for _ in range(12):
        bad=0
        for x,z,h_ in PT_:
            e=q(x,z)-h_
            if not .06<e<2: continue
            fx=(x-D['x0'])/8;fz=(z-D['z0'])/8;a,b=int(fx),int(fz);u,v=fx-a,fz-b;w=np.array([[(1-u)*(1-v),u*(1-v)],[(1-u)*v,u*v]])
            L[b:b+2,a:a+2]-=w*(e-.03)/(w*w).sum();bad+=1
        k=k or bad
        if not bad: break
    print('links: ground pressed below road bridges at',k,'points, left',bad)
poke()
# ---- a deck that stops just above the ground comes down to it over its last metres
CN_=collections.Counter(tuple(s['p'][2*i:2*i+2]) for s in SP for i in range(len(s['h'])));WH_=unary_union([Polygon(P2(w['p'])).buffer(1) for w in O.get('wharves',[])]);tap=0
for s in SP:
    if s['k'] not in(0,3): continue
    p=np.array(s['p'],float).reshape(-1,2)/10
    for way in(1,-1):
        I=list(range(len(p)))[::way];x,z=p[I[0]]
        if CN_[tuple(s['p'][2*I[0]:2*I[0]+2])]>1 or not(X0+24<x<X1-24 and Z0+24<z<Z1-24) or WH_.contains(Point(x,z)): continue
        g=s['h'][I[0]]/100-q(x,z)
        if not .2<g<1.25: continue
        d=[0.]
        for a_,b_ in zip(I,I[1:]): d.append(d[-1]+math.dist(p[a_],p[b_]))
        stop=next((d[j] for j in range(1,len(I)) if CN_[tuple(s['p'][2*I[j]:2*I[j]+2])]>1),d[-1]);R_=min(stop,max(6,g/.06))
        if R_<.1 or g/R_>.2: continue
        for j,i in enumerate(I): s['h'][i]-=int(round((g-.03)*100*max(0,1-d[j]/R_)))
        tap+=1
print('links: deck ends brought down to the ground',tap)
# ---- short ramps wherever a ride would still meet a ledge at the edge of a deck
def ledges(close=False):
    pcs=[];T2_=.17
    for s in SP:
        p=np.array(s['p'],float).reshape(-1,2)/10
        for i in range(len(p)-1):
            l=math.dist(p[i],p[i+1])
            if l>.01: pcs.append((p[i],(p[i+1]-p[i])/l,l,s['h'][i]/100,s['h'][i+1]/100,s['w']/2,s['l'][i]/10,s['r'][i]/10,s['k'],tuple(s['p'][2*i:2*i+2]),tuple(s['p'][2*i+2:2*i+4])))
    J_=collections.Counter(k for e in pcs for k in e[-2:])
    tr=shapely.STRtree([LineString([a,a+u*l]).buffer(c+max(L_,R_)+.3) for a,u,l,_,_,c,L_,R_,*_ in pcs])
    lanes=shapely.STRtree([LineString(P2(r['p'])).buffer(r['w']/2) for T in [W]+list(O['tiles'].values()) for r in T.get('roads',[]) if not r.get('hi')]+[LineString([a,a+u*l]).buffer(c,cap_style='flat') for a,u,l,_,_,c,_,_,k,*_ in pcs if k in(1,2,3)])
    street=shapely.STRtree([LineString(P2(r['p'])).buffer(r['w']/2) for T in [W]+list(O['tiles'].values()) for r in T.get('roads',[])])
    gq=lambda x,z:q(x,z)-(T2_ if len(street.query(Point(x,z),'intersects')) else 0) # the carriageway lies a kerb lower
    def deck(x,z,y,near):
        best=cap=-1e9;caps=[]
        for a,u,l,ha,hb,c,L_,R_,k,ka,kb in near: # the same rule as deck() in src/game.js
            dx,dz=x-a[0],z-a[1];al=dx*u[0]+dz*u[1];lat=-dx*u[1]+dz*u[0];t=min(1,max(0,al/l));ex=al-t*l
            if math.hypot(ex,lat)>c+(L_ if lat>0 else R_)+.12: continue
            v=ha+(hb-ha)*t
            if k in(1,2): v-=T2_ if k==2 else T2_*max(0,min(1,(c+.3-abs(lat))/.3))
            if v>y+.7: continue
            if abs(ex)>.03:
                e=ka if t<=0 else kb
                if J_[e]>1: caps.append((e,v))
            else: best=max(best,v)
        for i,(e,v) in enumerate(caps):
            if any(o==e and j!=i for j,(o,_) in enumerate(caps)): cap=max(cap,v)
        return cap if cap>best+1.2 else best
    add=[];seen=[];C_=np.array(list(W['nodes'])+list(O['nodes']),float).reshape(-1,2)
    for E in(W['edges'],O['edges']):
        for i in range(0,len(E),4):
            if not E[i+2]&12 or E[i+2]&1024: continue
            a,b=C_[E[i]],C_[E[i+1]];l=math.dist(a,b)
            if l<.3 or not(X0+24<a[0]<X1-24 and Z0+24<a[1]<Z1-24): continue
            g=LineString([a,b]);js=tr.query(g,'intersects')
            if not len(js): continue
            near=[pcs[j] for j in js];u=(b-a)/l;n=max(2,math.ceil(l/.25))
            for way in(1,-1): # both ways, so that a ledge is always met from below once
                A,V=(a,u) if way==1 else (b,-u);y=gq(*A);d0=deck(*A,y if not E[i+2]&4096 else 1e9,near);y=max(y,d0) if E[i+2]&4096 or d0<y+.7 else y
                Y=[y]
                for k in range(1,n+1):
                    x=A+V*l*k/n;v=max(gq(*x),deck(*x,y+.2,near))
                    if close and .34<v-y<.92 and E[i+2]&12: E[i+2]&=~12;closed.append(i)
                    if close and k==n and not E[i+2]&4096 and E[i+1 if way==1 else i] in upn and E[i+2]&12: # the deck it should join is out of reach
                        d=deck(*x,1e9,near)
                        if d-v>.5: E[i+2]&=~12;closed.append(i)
                    if not close and .28<v-y<.92 and not any(math.dist(x,e)<1.3 for e in seen):
                        rise=v-y;L_=max(1.6,rise/.11);back=min(L_,l*k/n);m=max(0,k-int(round(back/l*n)));x0=x-V*L_;y0=Y[m] if back>=L_-.3 else max(gq(*x0),deck(*x0,Y[m]+.1,near))
                        car=E[i+2]&3;w=min(12,E[i+3]/10) if car else 2.8
                        blk=lambda x0_,w_:len(BT.query(LineString([x0_,x]).buffer(w_/2-.3),'intersects'))
                        if not car and y0<v-.1 and v-y0<1.3 and not blk(x0,w) and not len(lanes.query(LineString([x0,x-V*.4]).buffer(w/2-.2),'intersects')): kd=0
                        else: # in the way of cars, or no room: a short wedge of asphalt
                            L_=max(1.2,rise/.28);x0=x-V*L_;w=3.4 if car else 2.8;kd=3;y0=max(gq(*x0),deck(*x0,y+.1,near))
                            if not y0<v-.1 or v-y0>1 or blk(x0,w): print('ledge left',[round(float(c),2) for c in(*x,y,v,y0)],E[i+2],'building' if blk(x0,w) else '');y=v;Y.append(y);continue
                        f=x+V*.35;seen.append(x);add.append(dict(p=[round(float(c)*10) for c in(*x0,*x,*f)],h=[round((y0+.02)*100),round((v+.01)*100),round((v+.01)*100)],w=round(float(w),1),k=kd,l=[0,0],r=[0,0],e=[0,0],n='',b=0,o=1))
                    y=v;Y.append(y)
    print('links: short ramps at deck edges',len(add));SP.extend(add)
closed=[];ledges();ledges(True) # what no ramp can mend (a path that clips the side of a rising ramp) is no way to go
print('links: ways over a ledge closed',len(closed))
print('decks laid flat',flat_,'ways without headroom closed',len(shut))
cm=np.round(L*100).astype(int).ravel();D['dd']=[int(v) for v in np.diff(np.r_[0,cm])];D['li']=[];D['lv']=[];O['spans']=SP
json.dump(W,open('data/world.json','w'),separators=(',',':'),ensure_ascii=False);json.dump(O,open('data/outer.json','w'),separators=(',',':'),ensure_ascii=False)
print('decks',len(SP),'pieces',len(pc),'street pieces lifted',n0,'edges',ne,'buildings deepened',nb,'json kB',len(json.dumps(SP,separators=(',',':')))//1000)
