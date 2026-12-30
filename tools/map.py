"""Paints data/world.json + data/outer.json to a PNG for checking. usage: map.py out.png [x0 z0 x1 z1 scale]"""
import json,sys,numpy as np
from PIL import Image,ImageDraw
W=json.load(open('data/world.json'));O=json.load(open('data/outer.json'));a=sys.argv
def flat(D,big=('waters','signals')): # outer.json keeps most lists per 260 m tile
    o={k:list(D.get(k,[])) if isinstance(D.get(k,[]),list) else D[k] for k in D if k!='tiles'}
    for t in D.get('tiles',{}).values():
        for k,v in t.items():
            if isinstance(v,list): o.setdefault(k,[]).extend(v)
    for k in ('roads','paths','greens','buildings','parts','lparts','trees','decks','waters'): o.setdefault(k,[])
    return o
W,O=flat(W),flat(O)
x0,z0,x1,z1,s=map(float,a[2:7]) if len(a)>2 else (-2470,-1820,2600,1560,.36)
im=Image.new('RGB',(int((x1-x0)*s),int((z1-z0)*s)),'#e6dfd0');d=ImageDraw.Draw(im);T=lambda p:[((p[i]-x0)*s,(p[i+1]-z0)*s) for i in range(0,len(p),2)]
C={0:'#7a4b3a',1:'#b5573a',2:'#c9b48c',3:'#999',4:'#6fa3bd'}
for D in(W,O):
    for g in D['waters']: 
        d.polygon(T(g['p']),fill='#8fbcd4'); [d.polygon(T(h),fill='#e6dfd0') for h in g['h']]
    for g in D['greens']: d.polygon(T(g['p']),fill={0:'#b9cf98',1:'#c99',2:'#dcb',3:'#9b8'}[g['k']]); [d.polygon(T(h),fill='#e6dfd0') for h in g['h']]
for D in(W,O):
    for r in D['paths']: d.line(T(r['p']),fill='#f7f0dd',width=max(1,round(r['w']*s)))
    for r in D['roads']: d.line(T(r['p']),fill='#555' if r['k']==1 else '#a55' if r['k']==2 else '#aaa',width=max(1,round(r['w']*s)))
    for r in D['roads']:
        if r.get('cr') or r.get('cl'): d.line(T(r['p']),fill='#2a8')
    for b in D['buildings']: d.polygon(T(b['p']),fill=C[b['s']])
for b in O['parts']: d.polygon(T(b['p']),fill='#a6f')
for b in W['lparts']: d.polygon(T(b['p']),fill='#f6a')
for b in O['decks']: d.line(T(b['p']),fill='#fa0',width=2)
t=O['trees'];[im.putpixel((int((t[i]-x0)*s),int((t[i+1]-z0)*s)),(0,110,0)) for i in range(0,len(t),2) if x0<t[i]<x1-6 and z0<t[i+1]<z1-6]
im.save(a[1])
