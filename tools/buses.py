"""Puts the MBTA's bus lines on the game's streets. Reads raw/gtfs/g.zip (https://cdn.mbta.com/MBTA_GTFS.zip), writes O.buses in data/outer.json.
Each line: r number, d destination, c colour, n node ids along the way, s [metres along, stop name] pairs. Runs after rails.py."""
import json,zipfile,csv,io,math,heapq,collections,numpy as np,shapely
from scipy.spatial import cKDTree
W=json.load(open('data/world.json'));O=json.load(open('data/outer.json'));N=np.reshape(W['nodes']+O['nodes'],(-1,2)).astype(float)
def xy(lat,lon):
    u,v=lon+71.07,lat-42.354;return 82267.2175*u-1.67203801*v+205.662368,-0.427766522*u-111131.453*v-111.134116
Z=zipfile.ZipFile('raw/gtfs/g.zip')
def rows(n):
    with Z.open(n) as f: yield from csv.DictReader(io.TextIOWrapper(f,'utf-8-sig'))
bus={r['route_id']:r for r in rows('routes.txt') if r['route_type']=='3' and 'Shuttle' not in r['route_desc'] and 'Rail Replacement' not in r['route_desc']}
rep={}
for p in rows('route_patterns.txt'):
    if p['route_id'] in bus and p['route_pattern_typicality']=='1': rep.setdefault((p['route_id'],p['direction_id']),p['representative_trip_id'])
trip={t['trip_id']:t for t in rows('trips.txt') if t['route_id'] in bus};count=collections.Counter(t['route_id'] for t in trip.values())
rep={k:trip[t] for k,t in rep.items() if t in trip};need={t['shape_id'] for t in rep.values()};shp=collections.defaultdict(list)
for s in rows('shapes.txt'):
    if s['shape_id'] in need: shp[s['shape_id']].append((int(s['shape_pt_sequence']),*xy(float(s['shape_pt_lat']),float(s['shape_pt_lon']))))
stops={s['stop_id']:(s['stop_name'],*xy(float(s['stop_lat']),float(s['stop_lon']))) for s in rows('stops.txt') if s['stop_lat']}
ids={t['trip_id'] for t in rep.values()};st=collections.defaultdict(list)
with Z.open('stop_times.txt') as f:
    f.readline()
    for l in f:
        a=l.split(b',',5);t=a[0].decode()
        if t in ids: st[t].append((int(a[4]),a[3].decode()))
# directed street pieces cars may use
A=[];
for D in(W,O):
    E=D['edges']
    for i in range(0,len(E),4):
        a,b,k=E[i:i+3]
        if k&1: A.append((a,b))
        if k&2: A.append((b,a))
A=np.array(A);out=collections.defaultdict(list)
for i,(a,b) in enumerate(A): out[a].append(i)
V=N[A[:,1]]-N[A[:,0]];L=np.hypot(*V.T);mid=[shapely.LineString([N[a],N[b]]) for a,b in A];T=shapely.STRtree(mid)
IN=lambda p:-2470<p[0]<2600 and -1820<p[1]<1560
B=[];bad=0;tot=0
for (r,d),t in rep.items():
    p=np.array([v[1:] for v in sorted(shp[t['shape_id']])]);line=shapely.LineString(p);n=int(line.length//9)+1
    P=[line.interpolate(i*9).coords[0] for i in range(n)];runs=[];cur=[]
    for q in P:
        if IN(q): cur.append(q)
        elif cur: runs.append(cur);cur=[]
    if cur: runs.append(cur)
    for R in runs:
        if len(R)<35: continue
        # Viterbi: every 9 m, which street piece is the bus on?
        R=np.array(R);H=np.gradient(R,axis=0);H/=np.hypot(*H.T)[:,None]+1e-9;layers=[];prev=None
        def cand(i):
            o={}
            for j in T.query(shapely.Point(R[i]).buffer(16),'intersects'):
                c=V[j]@H[i]/(L[j]+1e-9)
                if c>.2: o[j]=(shapely.distance(mid[j],shapely.Point(R[i]))/5)**2+(1-c)*3
            return o
        def reach(j,lim=34):
            D={j:(0,None)};h=[(0,j)]
            while h:
                w,x=heapq.heappop(h)
                if w>D[x][0]: continue
                for y in out[A[x][1]]:
                    if A[y][1]==A[x][0]: continue
                    v=w+(L[x] if x!=j else 0) # gap between the end of j and the start of y
                    if v<lim and v<D.get(y,(1e9,))[0]: D[y]=(v,x);heapq.heappush(h,(v,y))
            return D
        seq=[];memo={};best=None
        def flush():
            global best
            if best and len(best)>30:
                i=len(best)-1;j=min(best[i],key=lambda k:best[i][k][0]);path=[j]
                while i>0:
                    pj=best[i][j][1]
                    if pj!=j:
                        x=memo[pj][j][1] if j!=pj else None
                        while x is not None and x!=pj: path.append(x);x=memo[pj][x][1]
                        path.append(pj)
                    j=pj;i-=1
                seq.append(path[::-1])
            best=None
        for i in range(len(R)):
            c=cand(i)
            if best is None:
                if c: best=[{j:(w,None) for j,w in c.items()}]
                continue
            row={}
            for pj,(w,_) in best[-1].items():
                if pj not in memo: memo[pj]=reach(pj)
                for j,e in c.items():
                    m=memo[pj].get(j)
                    if m is None: continue
                    v=w+e+max(0,m[0]-24)*.15
                    if v<row.get(j,(1e9,))[0]: row[j]=(v,pj)
            if row: best.append(row)
            else: flush();best=[{j:(w,None) for j,w in c.items()}] if c else None
        flush();tot+=len(R)*9
        for path in seq:
            nd=[int(A[path[0]][0])]+[int(A[j][1]) for j in path];g=shapely.LineString(N[nd]);
            if g.length<260 or any(a==b for a,b in zip(nd,nd[1:])): bad+=1;continue
            ss=[]
            for _,sid in sorted(st[t['trip_id']]):
                nm,x,z=stops.get(sid,('',1e9,0));q=shapely.Point(x,z)
                if g.distance(q)<18:
                    s=round(g.project(q))
                    if 12<s<g.length-6 and (not ss or s>ss[-1][0]+25): ss.append([s,nm])
            B.append(dict(r=bus[r]['route_short_name'] or r,d=t['trip_headsign'],c='#'+(bus[r]['route_color'] or 'FFC72C'),f=count[r],n=nd,s=ss,l=round(g.length)))
# a sign post at every stop that has none yet, just behind the curb
Ts=[W]+list(O['tiles'].values());have=[v for t in Ts for v in np.reshape((t.get('fur') or {}).get('stop',[]),(-1,2)).tolist()]
road=shapely.STRtree([shapely.LineString(np.reshape(r['p'],(-1,2))).buffer(r['w']/2+.3) for t in Ts for r in t.get('roads',[])]);wall=shapely.STRtree([shapely.make_valid(shapely.Polygon(np.reshape(b['p'],(-1,2)))) for t in Ts for b in t.get('buildings',[]) if len(b['p'])>=6]);posts=0
for b in B:
    g=shapely.LineString(N[b['n']])
    for s_,_ in b['s']:
        p0,p1=np.array(g.interpolate(s_).coords[0]),np.array(g.interpolate(min(g.length,s_+1)).coords[0]);u=p1-p0;u/=math.hypot(*u) or 1
        if any(math.dist(p0,h)<24 for h in have): continue
        for o in np.arange(2,13,.4):
            q=shapely.Point(p0+u*2+np.array([-u[1],u[0]])*o)
            if len(road.query(q,'intersects')): continue
            if not len(wall.query(q.buffer(.4),'intersects')):
                have.append([q.x,q.y]);k=f'{math.floor(q.x/260)},{math.floor(q.y/260)}';core=-985<q.x<928 and -745<q.y<752;t=W if core else O['tiles'].get(k)
                if t: t.setdefault('fur',{}).setdefault('stop',[]).extend([round(float(q.x),1),round(float(q.y),1)]);posts+=1
            break
print('stop posts added',posts);json.dump(W,open('data/world.json','w'),separators=(',',':'),ensure_ascii=False)
O['buses']=B;json.dump(O,open('data/outer.json','w'),separators=(',',':'),ensure_ascii=False)
print('bus runs',len(B),'lines',len({b['r'] for b in B}),'km',round(sum(b['l'] for b in B)/1000),'of',round(tot/1000),'stops',sum(len(b['s']) for b in B),'dropped',bad,'kB',len(json.dumps(B))//1000)
print(sorted(((b['r'],b['d'],b['l'],len(b['s'])) for b in B),key=lambda e:-e[2])[:14])
