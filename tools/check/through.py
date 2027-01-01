"""Rideable ways that run through the inside of a building: python3 tools/check/through.py"""
import json,numpy as np,shapely
from shapely.geometry import Polygon,LineString
O=json.load(open('data/outer.json'));W=json.load(open('data/world.json'))
N=np.reshape(list(W['nodes'])+list(O['nodes']),(-1,2)).astype(float);E=np.reshape(list(W['edges'])+list(O['edges']),(-1,4)).astype(int)
B=[]
for k,t in [('W',W)]+list(O['tiles'].items()):
    for w in('buildings','parts','lparts'):
        for b in t.get(w,[]) or []:
            if b.get("u") or w!='buildings' and b.get('m',0)>=3: continue
            try: P=Polygon(np.reshape(b['p'],(-1,2)),[np.reshape(h,(-1,2)) for h in b.get('o',[]) or []]).buffer(0)
            except Exception: P=Polygon(np.reshape(b['p'],(-1,2))).buffer(0)
            B.append((P,k,w,b))
T=shapely.STRtree([b[0] for b in B]);out={}
for a,b,f,w in E:
    if not f&12: continue
    L=LineString([N[a],N[b]])
    for i in T.query(L):
        l=B[i][0].intersection(L).length
        if l>.6: out.setdefault(i,[]).append((l,int(f),int(a),int(b)))
for i,v in sorted(out.items(),key=lambda x:-sum(q[0] for q in x[1])):
    P,k,w,b=B[i];c=P.representative_point();m=N[v[0][2]]
    print(k,w,'h',b['h'],'y',b['y'],'area',round(P.area),'length',round(sum(q[0] for q in v),1),'ways',len(v),'flags',sorted({q[1] for q in v}),'at',m.round(0).tolist())
print(len(out),'buildings')
