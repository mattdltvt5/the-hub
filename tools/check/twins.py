"""Walls of two buildings drawn in the same place, which shimmer: python3 tools/check/twins.py"""
import json,math,collections,numpy as np
O=json.load(open('data/outer.json'));W=json.load(open('data/world.json'))
S=[]
for k,t in [('W',W)]+list(O['tiles'].items()):
    for w in('buildings','parts','lparts'):
        for i,b in enumerate(t.get(w) or []):
            p=np.reshape(b['p'],(-1,2)).astype(float);q=np.roll(p,-1,0)
            A=(p[:,0]*q[:,1]-q[:,0]*p[:,1]).sum()
            for j,(a,c) in enumerate(zip(p,q)):
                l=math.dist(a,c)
                if l<1: continue
                e=b['e'][j] if 'e' in b else 0
                if e==-1: continue
                lo=b['y']+(b.get('m',0) if w!='buildings' else max(0,-e-1.6) if e<-1 else 0);hi=b['y']+b['h']
                u=(c-a)/l*(1 if A>0 else -1);S.append((a,c,u,l,lo,hi,(k,w,i,j)))
G=collections.defaultdict(list)
for n,s in enumerate(S):
    a,c=s[0],s[1]
    for t in np.arange(0,s[3]+6,6): x=a+(c-a)*min(1,t/s[3]);G[tuple((x//8).astype(int))].append(n)
seen=set();out=[]
for cell,L in G.items():
    for dx in(0,1):
        for dz in(0,1):
            M=G.get((cell[0]+dx,cell[1]+dz),[])
            for x in L:
                for y in M:
                    if x>=y and not(dx or dz) or S[x][6][:3]==S[y][6][:3]: continue
                    k=(min(x,y),max(x,y))
                    if k in seen: continue
                    seen.add(k);a,b=S[x],S[y]
                    if a[2]@b[2]<.9995: continue
                    n=np.array((-a[2][1],a[2][0]));d=(b[0]-a[0])@n,(b[1]-a[0])@n
                    if max(map(abs,d))>.07: continue
                    f=lambda s:sorted(((s[0]-a[0])@a[2],(s[1]-a[0])@a[2]))
                    (p0,p1),(q0,q1)=f(a),f(b);o=min(p1,q1)-max(p0,q0);h=min(a[5],b[5])-max(a[4],b[4])
                    if o>1 and h>1: out.append((o*h,a[6],b[6],a[0].round(1).tolist(),round(o,1),round(h,1)))
if __name__=='__main__':
    out.sort(reverse=True);print(len(out),'pairs, area',round(sum(x[0] for x in out)))
    print(collections.Counter((x[1][0]=='W',x[1][1],x[2][1]) for x in out))
    for x in out[:14]: print(x)
