"""Joins cut-off bits of the path network (courtyards, campus paths, wharves) to the rest with a short path of their own.
Run after buses.py and before sights.py. A link never crosses a building, water, a fast road, tracks or a fence."""
import json,math,sys,collections,numpy as np,shapely
from shapely.geometry import LineString,Polygon
from shapely.geometry.polygon import orient
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
W=json.load(open('data/world.json'));O=json.load(open('data/outer.json'));TT=[W]+list(O['tiles'].values());REACH=20
if O.get('linked'): sys.exit('links are already in; start again from data/flat')
N=np.reshape(W['nodes']+O['nodes'],(-1,2)).astype(float);P2=lambda p:np.reshape(p,(-1,2)).astype(float)
# ---- two streets that cross on the ground without a shared point are a junction all the same
def split():
    R=[(E,i) for E in(W['edges'],O['edges']) for i in range(0,len(E),4) if E[i+2]&3 and not E[i+2]&4096]
    L=[LineString([N[E[i]],N[E[i+1]]]) for E,i in R];T=shapely.STRtree(L)
    for a,(E,i) in enumerate(R):
        for b in T.query(L[a],'crosses'):
            F,j=R[b]
            if b<=a or {E[i],E[i+1]}&{F[j],F[j+1]}: continue
            c=L[a].intersection(L[b])
            if min(c.distance(shapely.Point(N[v])) for v in(E[i],E[i+1],F[j],F[j+1]))<6: continue
            return (E,i),(F,j),(round(c.x,1),round(c.y,1))
made=[]
while (hit:=split()):
    (E,i),(F,j),c=hit;n=len(N);N=np.vstack([N,c]);O['nodes']+=c;made.append(c)
    for G,k in((E,i),(F,j)):
        G+=[n,G[k+1],G[k+2],G[k+3]];G[k+1]=n
for T in TT:
    for r in T.get('roads') or []:
        for c in made:
            p=P2(r['p'])
            if r.get('hi') or LineString(p).distance(shapely.Point(c))>.3 or np.hypot(*(p-c).T).min()<.3: continue
            k=min(range(len(p)-1),key=lambda k:LineString(p[k:k+2]).distance(shapely.Point(c)));r['p'][2*k+2:2*k+2]=c
print('links: junctions added where streets cross',len(made),made)
D=O['dem'];H=np.cumsum(D['dd']).reshape(D['h'],D['w'])/100
def q(x,z):
    i=(x-D['x0'])/8;j=(z-D['z0'])/8;a,b=int(i),int(j);u,v=i-a,j-b
    return (H[b,a]*(1-u)+H[b,a+1]*u)*(1-v)+(H[b+1,a]*(1-u)+H[b+1,a+1]*u)*v
# ---- no route through a wall: ways the map runs through a house, or into the side of a rail ramp without headroom
SO=[];SY=[]
for T in TT:
    for key in('buildings','parts','lparts'):
        for b in T.get(key) or []:
            if len(b['p'])<6 or b.get('u') or key!='buildings' and (b.get('m') or 0)>1.8: continue
            g=Polygon(P2(b['p']),[P2(h) for h in b.get('o') or [] if len(h)>5]).buffer(-.3)
            if g.area>4: SO.append(g);SY.append(None)
for r in O['spans']:
    if r['k']!=5: continue
    c=P2(r['p'])/10
    for i in range(len(c)-1):
        l=LineString(c[i:i+2])
        if l.length>.1: SO.append(l.buffer(r['w']/2-.2,cap_style='flat'));SY.append((r['h'][i]+r['h'][i+1])/200)
SOT=shapely.STRtree(SO);walls=[0,0]
for D_ in(W['edges'],O['edges']):
    for i in range(0,len(D_),4):
        if not D_[i+2]&12 or D_[i+2]&5120: continue
        l=LineString([N[D_[i]],N[D_[i+1]]])
        for k in SOT.query(l,'intersects'):
            x=l.intersection(SO[k])
            if x.length<.5 or SY[k] is not None and not .45<SY[k]-q(*x.centroid.coords[0])<1.9: continue
            D_[i+2]&=~12;walls[SY[k] is not None]+=1;break
# nor through a slit between two houses: a bike needs a good meter of free ground beside or on the line
RAW=[]
for T in TT:
    for key in('buildings','parts','lparts'):
        for b in T.get(key) or []:
            if len(b['p'])<6 or b.get('u') or key!='buildings' and (b.get('m') or 0)>1.8: continue
            g=Polygon(P2(b['p']),[P2(h) for h in b.get('o') or [] if len(h)>5]).buffer(0)
            if g.area>4: RAW.append(g)
RWT=shapely.STRtree(RAW);slit=0
for D_ in(W['edges'],O['edges']):
    for i in range(0,len(D_),4):
        if not D_[i+2]&12 or D_[i+2]&5120: continue
        a,b=N[D_[i]],N[D_[i+1]];l=math.dist(a,b)
        if l<1.2: continue
        k=RWT.query(LineString([a,b]).buffer(1.2),'intersects')
        if not len(k): continue
        U=shapely.union_all([RAW[j] for j in k]);d=(b-a)/l;v=np.array([-d[1],d[0]])
        for s in np.arange(.5,l-.4,.8):
            m=a+d*s;free=LineString([m-v*3,m+v*3]).difference(U)
            if not any(g.length>=1.1 and g.distance(shapely.Point(m))<1 for g in getattr(free,'geoms',[free])): D_[i+2]&=~12;slit+=1;break
print('links: ways through slits closed',slit)
# nothing drives or rides down under a pier, or into the water
WAT=shapely.STRtree([Polygon(P2(w['p']),[P2(h) for h in w['h'] if len(h)>5]).buffer(0) for w in O['waters']])
WP=[(Polygon(P2(f['p']),[P2(h) for h in f['h'] if len(h)>5]).buffer(0),f['y']) for f in O['wharves'] if f['y']>1];WPT=shapely.STRtree([w[0] for w in WP]);nw_=0
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        if E[i+2]&15 and not E[i+2]&4096:
            for v in E[i:i+2]:
                y=q(*N[v])
                if y<-.3 and len(WAT.query(shapely.Point(N[v]),'within')) or any(y<WP[j][1]-.8 for j in WPT.query(shapely.Point(N[v]),'within')): E[i+2]&=~15;nw_+=1;break
print('links: ways under piers closed',nw_)
# nor along a station platform at street level: bikes stay off it
PF=shapely.STRtree([Polygon(np.reshape(f['p'],(-1,2))).buffer(.25) for f in O['platforms'] if f.get('y') is None and len(f['p'])>5]);np_=0
for E in(W['edges'],O['edges']):
    for i in range(0,len(E),4):
        if E[i+2]&12 and not E[i+2]&(3|4096):
            l=LineString([N[E[i]],N[E[i+1]]])
            if l.length>.3 and any(PF.geometries[j].intersection(l).length>.5*l.length for j in PF.query(l,'intersects')): E[i+2]&=~12;np_+=1
print('links: ways along platforms closed',np_)
print('links: ways into houses closed',walls[0],'into rail ramps',walls[1])
E=np.array(W['edges']+O['edges']).reshape(-1,4)
stop=[Polygon(P2(b['p'])).buffer(.7) for T in TT for b in T.get('buildings',[]) if len(b['p'])>5 and not b.get('u')]+[Polygon(P2(w['p'])).buffer(.5) for w in W['waters']+O['waters']]
stop+=[LineString(P2(r['p'])).buffer(r['w']/2) for T in TT for r in T.get('roads',[]) if r['k']==2 or r.get('hi')]
stop+=[LineString([f[k:k+2],f[k+2:k+4]]).buffer(.3) for T in TT for f in [T.get('fences') or []] for k in range(0,len(f)-5,6) if f[k:k+2]!=f[k+2:k+4]]
stop+=[LineString(P2(r['p'])/10).buffer(2) for T in TT+[O['core']] for r in T.get('rails') or [] if len(r['p'])>3]
BT=shapely.STRtree(stop);road=shapely.STRtree([LineString(P2(r['p'])).buffer(r['w']/2+.4) for T in TT for r in T.get('roads',[])])
hi=set(E[(E[:,2]&5120)>0][:,:2].ravel().tolist());n=0;m=0;new=[]
while True: # an island joined to the network may in turn reach the next one
    e=np.vstack([E[(E[:,2]&15)>0]]+([np.array(new)] if new else []));_,l=connected_components(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(len(N),)*2),False)
    size=collections.Counter(l[e[:,0]].tolist());main=size.most_common(1)[0][0];U=np.unique(e[:,:2]);M=np.array([i for i in U if l[i]==main and i not in hi]);tree=cKDTree(N[M]);best={}
    for i in U:
        c=l[i]
        if c==main or i in hi: continue
        for j in M[tree.query_ball_point(N[i],REACH)]:
            d=math.dist(N[i],N[j])
            if d<.3 or c in best and d>=best[c][0] or abs(q(*N[i])-q(*N[j]))>.12*d+.05 or len(BT.query(LineString([N[i],N[j]]),'intersects')): continue
            best[c]=(d,int(i),int(j))
    if not best: break
    for c,(d,i,j) in best.items():
        new.append([i,j,12,30]);n+=1;m+=size[c];g=LineString([N[i],N[j]]);g=g.difference(shapely.unary_union(road.geometries[road.query(g,'intersects')]))
        for s in getattr(g,'geoms',[g]):
            if s.length<1: continue
            k=s.centroid;T=W if -985<k.x<928 and -745<k.y<752 else O['tiles'].get(f'{math.floor(k.x/260)},{math.floor(k.y/260)}')
            if T is not None: T.setdefault('paths',[]).append(dict(p=[round(v,1) for a in s.coords for v in a],w=2.4,b=0,s=0))
for a in new: O['edges']+=a
O['linked']=n
print('islands',len(size)-1+n,'joined',n,'with',m,'pieces; left',len(size)-1)
# ---- a crosswalk goes through a low trolley platform, not over it; nothing rides up onto a high train platform
ways=[(D_,i,LineString([N[D_[i]],N[D_[i+1]]])) for D_ in(W['edges'],O['edges']) for i in range(0,len(D_),4) if D_[i+2]&12 and not D_[i+2]&5120]
WT=shapely.STRtree([w[2] for w in ways]);keep=[];cut=shutp=0
for f in O['platforms']:
    g=Polygon(P2(f['p'])).buffer(0);J=[ways[k] for k in WT.query(g.buffer(.4),'intersects')] if f['y'] is None else []
    if f['l']!='green':
        for D_,i,l in J: D_[i+2]&=~12;shutp+=1
    elif J:
        for c in getattr(shapely.unary_union([l.buffer(.05) for _,_,l in J]),'geoms',None) or [shapely.unary_union([l.buffer(.05) for _,_,l in J])]:
            if c.intersection(g).length/2>6: continue # it runs along the platform
            r=g.difference(c.buffer(1.7,cap_style='flat',join_style='mitre'));ps=[h for h in getattr(r,'geoms',[r]) if h.area>12]
            if ps: g=shapely.MultiPolygon(ps) if len(ps)>1 else ps[0];cut+=1
        for h in getattr(g,'geoms',[g]): keep.append(dict(f,p=[round(v,1) for a in orient(h.simplify(.1)).exterior.coords[:-1] for v in a]))
        continue
    keep.append(f)
O['platforms']=keep;print('links: crosswalks through platforms',cut,'paths into high platforms closed',shutp)
json.dump(W,open('data/world.json','w'),separators=(',',':'),ensure_ascii=False);json.dump(O,open('data/outer.json','w'),separators=(',',':'),ensure_ascii=False)
