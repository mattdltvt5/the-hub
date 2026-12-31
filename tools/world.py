"""Builds data/outer.json: the districts around the hand-tuned core (Fenway, South End, Downtown,
North End, Seaport, Charles bridges), from Overture Maps extracts in raw/ and the USGS elevation in raw/dem_ll.npz.
Same units and record shapes as data/world.json."""
import json, math, re, random, sys, collections as C
import numpy as np, pyarrow.parquet as pq, shapely
from shapely.geometry import Polygon, MultiPolygon, LineString, Point, box
from shapely.ops import unary_union
from scipy.spatial import cKDTree
from scipy.ndimage import median_filter

W = json.load(open('data/flat/world.json'))
rnd = random.Random(4)
X0, X1, Z0, Z1 = -2470, 2600, -1820, 1560          # playable world
B = W['B']; CORE = box(B['x0'], B['z0'], B['x1'], B['z1']); WORLD = box(X0, Z0, X1, Z1)
rows = lambda t: pq.read_table(f'raw/{t}.parquet').to_pylist()

def xy(a):
    a = np.asarray(a, float); u, v = a[..., 0] + 71.07, a[..., 1] - 42.354
    return np.stack([82267.2175 * u - 1.67203801 * v + 205.662368, -0.427766522 * u - 111131.453 * v - 111.134116], -1)
def geom(r): return shapely.transform(shapely.from_wkb(r['geometry']), xy)
def name(r): return ((r.get('names') or {}).get('primary') or '')
R1 = lambda v: round(float(v), 1)
flat = lambda c: [R1(x) for p in c for x in p[:2]]
core = lambda x, z: B['x0'] <= x <= B['x1'] and B['z0'] <= z <= B['z1']
inw = lambda x, z: X0 <= x <= X1 and Z0 <= z <= Z1
names = list(W['names']); nix = {n: i for i, n in enumerate(names)}
def nm(s):
    if s not in nix: nix[s] = len(names); names.append(s)
    return nix[s]
def polys(g):
    if g.is_empty: return []
    if g.geom_type == 'Polygon': return [g]
    return [p for q in getattr(g, 'geoms', []) for p in polys(q)]
def prec(p, s=.05):
    q = p.simplify(s)
    return shapely.geometry.polygon.orient(q if q.is_valid and q.geom_type == 'Polygon' else p, 1)
out = {}

# ---------------------------------------------------------------- water
core_water = unary_union([Polygon(np.reshape(w['p'], (-1, 2)), [np.reshape(h, (-1, 2)) for h in w['h']]).buffer(0) for w in W['waters']])
WIDE = box(X0 - 2600, Z0 - 2600, X1 + 2600, Z1 + 2600)
big, small = [], []
for r in rows('water'):
    g = geom(r)
    if g.geom_type not in ('Polygon', 'MultiPolygon') or r['class'] in ('swimming_pool', 'fish_pass', 'reflecting_pool'): continue
    g = g.buffer(0).intersection(WIDE)
    (big if r['subtype'] in ('ocean', 'river', 'canal', 'physical') or g.area > 2e4 else small).append((g, name(r)))
sea = unary_union([g for g, _ in big]).difference(core_water.buffer(.2))
waters = []
for p in polys(sea.simplify(.3)):
    if p.area > 60: p = shapely.geometry.polygon.orient(p, 1); waters.append(dict(p=flat(p.exterior.coords[:-1]), h=[flat(h.coords[:-1]) for h in p.interiors if Polygon(h).area > 20], a=round(p.area), y=0, n=nm('Boston Harbor')))
SEA = unary_union([sea, unary_union([Polygon(np.reshape(w['p'], (-1, 2)), [np.reshape(h, (-1, 2)) for h in w['h']]).buffer(0) for w in W['waters'] if w['a'] > 1e6])])
shapely.prepare(SEA)

# ---------------------------------------------------------------- elevation (8 m grid; dq is what you ride on, low = bridges removed)
S = 8; gx0, gz0 = -1240 - 8 * 178, -1000 - 8 * 127; gw = math.ceil((X1 + 200 - gx0) / S); gh = math.ceil((Z1 + 200 - gz0) / S)
Z = np.load('raw/dem_ll.npz'); a = Z['d'].astype(float); a[a < -3] = np.nan
a = np.where(np.isnan(a), 0, a); a = np.clip(median_filter(a, 3), 0, 60)
gx, gz = np.meshgrid(gx0 + np.arange(gw) * S, gz0 + np.arange(gh) * S)
v = -(gz + 111.134) / 111131.453; u = (gx - 205.66 + 1.672 * v) / 82267.2175; n = 2 ** 15 * 256
px = np.clip((u - 71.07 + 180) / 360 * n - Z['x0'] * 256, 1, a.shape[1] - 2)
py = np.clip((1 - np.arcsinh(np.tan(np.radians(v + 42.354))) / np.pi) / 2 * n - Z['y0'] * 256, 1, a.shape[0] - 2)
from scipy.ndimage import map_coordinates, gaussian_filter
dem = gaussian_filter(map_coordinates(a, [py, px], order=1), .7)
cd = W['dem']; cda = np.reshape(cd['d'], (cd['h'], cd['w'])) / 100
cq = map_coordinates(cda, [(gz - cd['z0']) / S, (gx - cd['x0']) / S], order=1, mode='nearest')
dist = np.hypot(np.maximum(0, np.maximum(B['x0'] - gx, gx - B['x1'])), np.maximum(0, np.maximum(B['z0'] - gz, gz - B['z1'])))
t = np.clip((dist - 24) / 130, 0, 1); t = t * t * (3 - 2 * t)
insea = shapely.contains_xy(SEA, gx, gz); dshore = shapely.distance(shapely.points(gx, gz), shapely.boundary(SEA))
dem = np.where(insea, dem, np.maximum(dem, 1.6))
dem = cq * (1 - t) + dem * t
dem = np.where(insea & (dist > 0), np.where(dshore > 6, -2.0, np.minimum(dem, 1.6)), dem)
low = dem.copy()
def qd(D, x, z):
    fx, fz = (x - gx0) / S, (z - gz0) / S; i, j = int(fx), int(fz); i = min(max(i, 0), gw - 2); j = min(max(j, 0), gh - 2); s, r = fx - i, fz - j
    return (D[j, i] * (1 - s) + D[j, i + 1] * s) * (1 - r) + (D[j + 1, i] * (1 - s) + D[j + 1, i + 1] * s) * r

# ---------------------------------------------------------------- buildings (geometry first: roads need the clearance)
core_b = shapely.STRtree([Polygon(np.reshape(b['p'], (-1, 2))).buffer(0) for b in W['buildings']] + [Polygon(np.reshape(b['p'], (-1, 2))).buffer(0) for b in W['lparts']])
raw_b, seen = [], []
for r in rows('building'):
    if r['is_underground'] or str(r['level'] or 0).startswith('-'): continue
    g = geom(r).buffer(0)
    for p in polys(g):
        if p.area < 14: continue
        c = p.representative_point()
        if not inw(c.x, c.y): continue
        hit = core_b.query(p, 'intersects')
        if len(hit) and sum(core_b.geometries[i].intersection(p).area for i in hit) > .15 * p.area: continue
        if core(p.centroid.x, p.centroid.y): continue
        raw_b.append((p, r))
BT = shapely.STRtree([p for p, _ in raw_b])
print('buildings', len(raw_b))

# ---------------------------------------------------------------- streets, paths and the routing graph
BIKE = r'Massachusetts Avenue|Beacon Street|Commonwealth Avenue|Boylston Street|Columbus Avenue|Tremont Street|Summer Street|Congress Street|Seaport Boulevard|Causeway Street|Commercial Street|Atlantic Avenue|Cambridge Street|Staniford Street|Brookline Avenue|Washington Street|Longfellow Bridge|Main Street|Vassar Street|Northern Avenue|A Street|Western Avenue|Harrison Avenue|State Street|Franklin Street|Arch Street|Hampshire Street|Broadway'
KEY = lambda x, z: (round(x * 4), round(z * 4))
nodes, nid = [], {}
CN = np.reshape(W['nodes'], (-1, 2)); ctree = cKDTree(CN); ncore = len(CN)
def node(x, z):
    k = (round(x, 2), round(z, 2))
    if k in nid: return nid[k]
    if core(x - 1, z) or core(x + 1, z) or core(x, z - 1) or core(x, z + 1):
        d, i = ctree.query((x, z))
        if d < .3: nid[k] = int(i); return nid[k]
    nid[k] = ncore + len(nodes); nodes.append((x, z)); return nid[k]
drawn = {}
for grp in ('roads', 'paths'):
    for r in W[grp]:
        p = np.reshape(r['p'], (-1, 2))
        for m in (p[1:] + p[:-1]) / 2: drawn.setdefault(KEY(*m), 1)
already = lambda m: any((round(m[0] * 4) + i, round(m[1] * 4) + j) in drawn for i in (-1, 0, 1) for j in (-1, 0, 1))
def ranges(rules, key='values'):
    return [((r.get('between') or [0, 1]), r[key]) for r in (rules or [])]
segs = []
for r in rows('segment'):
    if r['subtype'] != 'road': continue
    g = geom(r)
    if g.geom_type != 'LineString': continue
    c = np.array(g.coords)
    L = np.r_[0, np.cumsum(np.hypot(*np.diff(c, axis=0).T))]
    if L[-1] < .2: continue
    fl = ranges(r['road_flags']); mids = (L[1:] + L[:-1]) / 2 / L[-1]
    lev = ranges(r['level_rules'], 'value')
    f = [{x for (s, e), vs in fl if s <= m <= e for x in vs} for m in mids]
    lv = [sum(v for (s, e), v in lev if s <= m <= e) for m in mids]
    acc = [x for x in r['access_restrictions'] or [] if x['access_type'] == 'denied']
    one = 0; nobike = nocar = False
    for x in acc:
        w = x['when'] or {}
        if w.get('heading') == 'backward' and not w.get('mode'): one = 1
        elif w.get('heading') == 'forward' and not w.get('mode'): one = -1
        elif not w.get('heading') and 'bicycle' in (w.get('mode') or []): nobike = True
        elif not w.get('heading') and not w.get('mode') and not w.get('during') and not w.get('using') and not w.get('recognized'): nobike = nocar = True
    cls = r['class']
    if cls == 'trunk' and re.match(r'Longfellow|Boylston|Fenway|Park Drive|Charles|Brookline|First|Riverway|Agassiz|Memorial|Mons', name(r)): cls = 'primary'
    segs.append(dict(c=c, f=f, lv=lv, cls=cls, sub=r['subclass'], n=name(r), one=one, nobike=nobike, nocar=nocar, w=((r['width_rules'] or [{}])[0] or {}).get('value')))
CAR = {'primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street'}
FAST = {'motorway', 'trunk'}
# decks: road or path bridges that are ridden
decks = []
for s in segs:
    if s['cls'] in FAST or s['cls'] in ('steps',): continue
    i = 0
    while i < len(s['f']):
        if 'is_bridge' in s['f'][i] and s['lv'][i] < 2 and 'is_covered' not in s['f'][i]:
            j = i
            while j < len(s['f']) and 'is_bridge' in s['f'][j]: j += 1
            decks.append((s, s['c'][i:j + 1])); i = j
        else: i += 1
def runs(ok, c):
    i = 0
    while i < len(ok):
        if ok[i]:
            j = i
            while j < len(ok) and ok[j]: j += 1
            yield c[i:j + 1], i; i = j
        else: i += 1
def width(s):
    v = s['w'] or 0; c = s['cls']; one = s['one']
    if c in FAST: return 9.9 if s['sub'] != 'link' else 6.8
    if s['sub'] == 'link': return 6.8
    if c == 'primary': return (7.4 if 0 < v < 12 else 8.8 if v < 18 else 11.9) if one else (8.8 if 0 < v < 14 else 11.9)
    if c in ('secondary', 'tertiary'): return (6.7 if 0 < v < 12 else 8.8) if one else (8.8 if v < 20 else 11.9)
    if c in CAR: return (5.7 if 0 < v < 9 else 7.4) if one else 8.8
    return 3.7 if s['sub'] == 'alley' or (0 < v < 4.5) else 4.8
def clear(line, w):
    """narrow a street so it never touches a building"""
    pts = [line.interpolate(d) for d in np.arange(0, line.length + .1, 6)]; i = BT.query_nearest(pts, max_distance=9, return_distance=True, all_matches=False)
    if len(i[1]) == 0: return w
    d = i[1][i[1] > .8]
    return w if not len(d) else max(3.2, min(w, 2 * (np.percentile(d, 4) - 1.5)))
deck_lines = shapely.STRtree([LineString(c) for _, c in decks if len(c) > 1]) if decks else None
roads, paths, crossings, edges, wedge = [], [], [], [], []
seen_e = set()
greens_all = [(r, geom(r)) for r in rows('land_use')]
GREEN = unary_union([g.buffer(0) for r, g in greens_all if r['subtype'] in ('park', 'horticulture', 'cemetery') or r['class'] == 'grass' if g.geom_type in ('Polygon', 'MultiPolygon')]); shapely.prepare(GREEN)
stat = C.Counter()
for s in segs:
    c, cls, sub = s['c'], s['cls'], s['sub']
    mid = (c[1:] + c[:-1]) / 2
    tun = ['is_tunnel' in f or l < 0 for f, l in zip(s['f'], s['lv'])]
    inside = np.array([inw(*m) for m in mid])
    outc = np.array([not (core(*p) and core(*q)) for p, q in zip(c[:-1], c[1:])])
    ok = inside & ~np.array(tun) & outc
    if not ok.any(): continue
    fast = cls in FAST
    if fast:
        br = np.array(['is_bridge' in f or l > 0 for f, l in zip(s['f'], s['lv'])])
        near = np.zeros(len(mid), bool)
        for k, m in enumerate(mid):
            if ok[k]:
                h = deck_lines.query(LineString([c[k], c[k + 1]]).buffer(8), 'intersects'); near[k] = len(h) > 0
        ok &= ~br & ~near
    if cls in ('footway', 'pedestrian', 'steps', 'path', 'track', 'cycleway', 'bridleway'):
        w = {'cycleway': 3.0, 'pedestrian': 5.0, 'track': 3.5}.get(cls, 3.2 if sub != 'sidewalk' else 2.4)
        if sub == 'crosswalk' or sub == 'cycle_crossing':
            for p, _ in runs(ok, c): crossings.append(flat(p))
        elif sub != 'sidewalk':
            for p, i in runs(ok & ~np.array([already(m) for m in mid]), c):
                if len(p) > 1: paths.append(dict(p=flat(p), w=w, b=int('is_bridge' in s['f'][i]), s=int(cls == 'steps')))
        if cls == 'steps': k = 1028
        elif sub in ('crosswalk',): k = 28 + (512 if s['nobike'] else 0)
        elif cls == 'cycleway': k = 40
        elif cls == 'pedestrian': k = 12
        elif sub == 'sidewalk': k = 516
        else: k = 12 if not s['nobike'] else 516
        if cls == 'cycleway' and s['one']: k = 296
    else:
        w = width(s); line = LineString(c)
        if not fast and not (s['w'] is None and cls == 'service' and False): w = clear(line, w)
        w = R1(w); k = 2 if fast else 1 if cls in CAR else 0 if cls in ('service', 'unknown', 'living_street') else 0
        lane = bool(re.fullmatch(BIKE, s['n'])) and k == 1 and w >= 6.6
        for p, i in runs(ok & ~np.array([already(m) for m in mid]), c):
            q = p if s['one'] >= 0 else p[::-1]
            d = dict(p=flat(q), w=w, k=k, n=nm(s['n']), o=int(s['one'] != 0), b=int('is_bridge' in s['f'][i]))
            if lane: d['cr'] = 1; d.update({} if s['one'] else {'cl': 1})
            roads.append(d)
        if fast: k = 257
        elif k == 1:
            busy = cls in ('primary', 'secondary')
            k = (9 | 256 if s['one'] else 11) | (128 if busy else 64) | (32 if lane else 0)
        else: k = (8 | 256 | 64) if s['one'] else 72
        if s['nobike']: k &= ~8
    for i in range(len(mid)):
        if not ok[i]: continue
        p, q = c[i], c[i + 1]
        if np.hypot(*(p - q)) < .03: continue
        x, y = node(*p), node(*q)
        if x == y or (min(x, y), max(x, y)) in seen_e: continue
        seen_e.add((min(x, y), max(x, y)))
        if s['one'] < 0: x, y = y, x
        edges.append([x, y, k, round(w * 10)])
    stat[cls] += 1
print(stat, 'roads', len(roads), 'paths', len(paths), 'nodes', len(nodes), 'edges', len(edges))

# raise the ground under bridge decks, ramping to the banks
P2 = np.stack([gx, gz], -1).reshape(-1, 2); gtree = cKDTree(P2); hi = dem.copy().reshape(-1); best = np.full(len(hi), 1e9)
deck_out = []
for s, c in decks:
    if len(c) < 2: continue
    ln = LineString(c)
    if ln.length < 4 or not inw(*c[0]) or core(*np.array(ln.interpolate(.5, normalized=True).coords[0])): continue
    foot = s['cls'] in ('footway', 'path', 'cycleway', 'pedestrian', 'track')
    ha, hb_ = qd(low, *c[0]), qd(low, *c[-1])
    over = SEA.intersects(ln)
    ha, hb_ = (max(h, 2.2) if over else h for h in (ha, hb_))
    rise = min(4.2, ln.length * .022) if over else 0
    w = (3.6 if foot else width(s) + 6); m = w / 2 + 9
    ids = gtree.query_ball_point([ln.interpolate(d).coords[0] for d in np.arange(0, ln.length + 4, 6)], m)
    for i in {j for q in ids for j in q}:
        p = Point(P2[i]); t = ln.project(p, normalized=True); d = ln.distance(p)
        if t in (0., 1.) and d > w / 2 + 2: continue
        h = ha + (hb_ - ha) * t + math.sin(t * math.pi) * rise
        if h > hi[i] or best[i] < 1e9: 
            if d < best[i]: hi[i] = max(h, hi[i] if best[i] == 1e9 else h); best[i] = d
    deck_out.append(dict(p=flat(c), w=R1(w), f=int(foot), o=int(over)))
dem = hi.reshape(gh, gw)
dem = np.where(dist <= 0, cq, dem); low = np.where(dist <= 0, cq, low)
dc = np.round(dem * 100).astype(int); lc = np.round(low * 100).astype(int)
diff = np.argwhere(dc.ravel() != lc.ravel()).ravel()
delta = lambda A: [int(v) for v in np.diff(A.ravel(), prepend=0)]
out['dem'] = dict(x0=gx0, z0=gz0, s=S, w=gw, h=gh, dd=delta(dc), li=[int(v) for v in np.diff(diff, prepend=0)], lv=[int(v) for v in lc.ravel()[diff]])

print('decks', len(deck_out), 'raised', len(diff))
q = lambda x, z: qd(dem, x, z)

# ---------------------------------------------------------------- open space
greens = []
ker = {'pitch': 1, 'track': 1, 'playground': 2, 'grave_yard': 3, 'cemetery': 3}
def add_green(g, k, n):
    g = g.buffer(0).intersection(WORLD).difference(CORE)
    for p in polys(g.difference(SEA) if g.intersects(SEA) else g):
        if p.area < 25: continue
        p = prec(p, .15)
        if len(p.exterior.coords) > 3: greens.append(dict(p=flat(p.exterior.coords[:-1]), h=[flat(h.coords[:-1]) for h in p.interiors if Polygon(h).area > 4], a=round(p.area), n=n, k=k))
for r, g in greens_all:
    if g.geom_type not in ('Polygon', 'MultiPolygon'): continue
    if r['subtype'] in ('park', 'horticulture', 'cemetery') or r['class'] in ('grass', 'recreation_ground', 'pitch', 'playground', 'track', 'dog_park', 'natural_monument'): add_green(g, ker.get(r['class'], 0), name(r))
for r in rows('land'):
    g = geom(r)
    if g.geom_type in ('Polygon', 'MultiPolygon') and r['subtype'] in ('shrub', 'grass', 'forest', 'wetland'): add_green(g, 0, '')
for g, n in small:
    for p in polys(g.intersection(WORLD).difference(CORE)):
        if p.area > 60: p = prec(p, .2); c = p.representative_point(); waters.append(dict(p=flat(p.exterior.coords[:-1]), h=[flat(h.coords[:-1]) for h in p.interiors], a=round(p.area), y=round(min(q(*v) for v in p.exterior.coords) - .15, 2), n=nm(n or 'Pond')))
greens.sort(key=lambda g: -g['a'])

# ---------------------------------------------------------------- buildings
rd = []; rdk = []
for r in roads + W['roads']:
    if r['k'] in (0, 1): rd.append(LineString(np.reshape(r['p'], (-1, 2)))); rdk.append(r['k'])
main = shapely.STRtree([l for l, k in zip(rd, rdk) if k == 1])
hs = np.array([(r['height'] or (r['num_floors'] or 0) * 3.5 or 0) for _, r in raw_b]); ctrs = np.array([p.centroid.coords[0] for p, _ in raw_b]); have = hs > 0
kt = cKDTree(ctrs[have]); med = np.median(hs[have][kt.query(ctrs, 9)[1]], axis=1); hs = np.where(have, hs, med)
SHOPC = {0: r'store|shopping|retail|salon|jewel|barber|florist|gift', 1: r'restaurant|eatery|coffee|cafe|bar$|^bar|pub|bakery|dessert|pizza|deli', 2: r'bank_or', 3: r'^hotel|^inn', 4: r'museum|theat|worship|music_venue|stadium|cinema|aquarium', 5: r'college|library|hospital$|government|market'}
places = []
for r in rows('place'):
    if (r['confidence'] or 0) < .86 or r['operating_status'] not in (None, 'open') or not name(r): continue
    x, z = geom(r).coords[0]
    if not inw(x, z) or core(x, z): continue
    cat = r['basic_category'] or ''
    k = next((k for k, e in SHOPC.items() if re.search(e, cat)), None)
    n = name(r).strip()
    if k is None or len(n) > 34 or not re.search('[A-Za-z]', n): continue
    places.append((r['confidence'], k, x, z, n))
places.sort(key=lambda t: -t[0])
parts_by = C.defaultdict(list)
for r in rows('building_part'):
    if r['height'] and not r['is_underground']: parts_by[r['building_id']].append(r)
buildings, parts, faces = [], [], []
UN = [p for p, _ in raw_b]
def sty(p, r, h, x, z, shared):
    m = r['facade_material']; c = r['class'] or ''; dt = x > 780 and z < 420 and z > -1000; ne = x > 850 and z < -860; sea_ = x > 1500 and z > 150; se = z > 700 and -900 < x < 1000; mit = z < -500 and x < -1100
    row = int(p.area < 260 and 7 < h < 21 and shared and not c in ('garage', 'church'))
    if m in ('glass', 'metal'): s = 4
    elif m == 'stone': s = 2
    elif m == 'concrete' and h > 18: s = 3
    elif m == 'brick': s = 1
    elif row: s = 1 if se or ne or rnd.random() < .82 else 2
    elif h > 60: s = rnd.choices([2, 3, 4], [1, 3, 4])[0]
    elif sea_: s = 1 if (x < 1720 and z > 300) or h < 16 else rnd.choices([3, 4, 1], [3, 5, 2])[0]
    elif dt: s = rnd.choices([1, 2, 3, 4], [3, 5, 3, 1])[0]
    elif ne: s = 1
    elif mit: s = rnd.choices([1, 2, 3, 4], [3, 4, 3, 1])[0]
    elif h > 28: s = rnd.choices([1, 2, 3, 4], [3, 2, 4, 2])[0]
    else: s = rnd.choices([1, 2, 3], [7, 2, 1])[0]
    return s, row, int(row and h > 10 and (se or (x < -950 and z > 0)) and rnd.random() < .6)
for bi, (p0, r) in enumerate(raw_b):
    p = prec(p0, .12)
    h = float(hs[bi]); cx, cz = ctrs[bi]
    if r['class'] == 'roof' or h < 2: continue
    pc = parts_by.get(r['id']) if r['has_parts'] else None
    y = float(np.mean([q(*v) for v in p.exterior.coords[:-1]]))
    if (r['min_height'] or 0) > 2: continue
    if pc:
        tot = 0; tmp = []
        for x in pc:
            for g in polys(geom(x).buffer(0)):
                if g.area < 2: continue
                g = prec(g, .1); tot += g.area if (x['min_height'] or 0) < 1 else 0
                ph, pm = x['height'], x['min_height'] or 0
                if ph - pm < .3: continue
                tmp.append(dict(p=flat(g.exterior.coords[:-1]), h=R1(ph), m=R1(pm), y=R1(y), id=len(parts) + len(tmp) + 1, lm='', mat=x['facade_material'] or r['facade_material'] or ('glass' if h > 90 and bi % 3 else 'concrete' if h > 45 else 'brick' if bi % 2 else ''),
                                rs=x['roof_shape'] or 'flat', rh=x['roof_height'] or 0, rm=x['roof_material'] or '', rd=x['roof_direction'] or 0, ro=int(x['roof_orientation'] == 'across')))
        if tot > .55 * p.area: parts += tmp; continue
    c = np.array(p.exterior.coords[:-1]); n = len(c); e = []
    nb = [j for j in BT.query(p.buffer(1), 'intersects') if j != bi]
    nbg = [(UN[j].buffer(.35), hs[j]) for j in nb]
    shared = False
    for i in range(n):
        a_, b_ = c[i], c[(i + 1) % n]; L = np.hypot(*(b_ - a_)); 
        if L < .05: e.append(0); continue
        no = np.array([b_[1] - a_[1], a_[0] - b_[0]]) / L
        hh = []
        for t_ in (.2, .5, .8):
            pt = Point(a_ + (b_ - a_) * t_ + no * .3); hh.append(max([hg for g, hg in nbg if g.contains(pt)], default=0))
        m = min(hh)
        if m > 0: shared = True; e.append(-1 if m >= h - .4 else -R1(max(1.1, m)))
        else:
            mid = (a_ + b_) / 2; f = 0
            if L > 1.6:
                ray = LineString([mid + no * .4, mid + no * 26]); hit = main.query(ray, 'intersects')
                if len(hit):
                    d = min(ray.intersection(main.geometries[k]).distance(Point(mid)) for k in hit); short = LineString([mid + no * .5, mid + no * d])
                    f = int(not any(j != bi and UN[j].intersects(short) for j in BT.query(short, 'intersects')))
            e.append(f)
    s, row, man = sty(p, r, h, cx, cz, shared)
    if r['roof_shape'] == 'mansard' and h > 8: man = 1
    b = dict(p=flat(c), h=R1(h), y=R1(y), s=s, e=e, k=rnd.randrange(256), r=row, m=man, g=0)
    if p.interiors and p.area > 500:
        ho = [flat(prec(Polygon(i), .2).exterior.coords[:-1]) for i in p.interiors if Polygon(i).area > 25]
        if ho: b['o'] = ho
    buildings.append(b)
    for i in range(n):
        if e[i] == 1: faces.append((LineString([c[i], c[(i + 1) % n]]), len(buildings) - 1))
FT = shapely.STRtree([f for f, _ in faces]); signs = []; used = C.defaultdict(list)
for conf, k, x, z, n_ in places:
    i, d = FT.query_nearest(Point(x, z), max_distance=22, return_distance=True, all_matches=False)
    if not len(i): continue
    ln, b = faces[i[0]]; b = buildings[b]
    if b['h'] < 4.4: continue
    t = ln.project(Point(x, z)); L = ln.length; w = min(3.6 if k < 3 else 5, L * .9)
    if w < 1.8: continue
    t = min(max(t, w / 2 + .1), L - w / 2 - .1)
    if any(abs(t - u_) < (w + v_) / 2 + .4 for u_, v_ in used[i[0]]): continue
    used[i[0]].append((t, w)); pt = ln.interpolate(t); a_, b_ = ln.coords
    if k < 3: b['g'] = 1 if not b['r'] or L > 5 else b['g']
    signs.append(dict(n=n_, k=k, x=R1(pt.x), z=R1(pt.y), a=round(math.atan2(b_[1] - a_[1], b_[0] - a_[0]), 3), w=R1(w), y=R1(q(pt.x, pt.y))))
print('buildings', len(buildings), 'parts', len(parts), 'signs', len(signs), C.Counter(b['s'] for b in buildings), 'row', sum(b['r'] for b in buildings))

# ---------------------------------------------------------------- trees, signals, furniture
rl = [LineString(np.reshape(r['p'], (-1, 2))) for r in roads + W['roads']]; rw = np.array([r['w'] for r in roads + W['roads']]); RT = shapely.STRtree(rl)
def road_gap(x, z):
    p = Point(x, z); h = RT.query(p.buffer(12), 'intersects')
    return min((rl[i].distance(p) - rw[i] / 2 for i in h), default=12)
plines = shapely.STRtree([LineString(np.reshape(p['p'], (-1, 2))) for p in paths] or [Point(0, 0)])
def free(x, z, b=1.2, rgap=.5, pg=0):
    p = Point(x, z)
    if len(BT.query(p, 'dwithin', distance=b)) or road_gap(x, z) < rgap or SEA.contains(p): return False
    return not pg or not len(plines.query(p, 'dwithin', distance=pg))
trees = []; cell = {}
def tree(x, z, gap):
    k = (int(x // gap), int(z // gap))
    for i in (-1, 0, 1):
        for j in (-1, 0, 1):
            for t in cell.get((k[0] + i, k[1] + j), []):
                if math.hypot(t[0] - x, t[1] - z) < gap: return
    cell.setdefault(k, []).append((x, z)); trees.extend((R1(x), R1(z)))
pts = [geom(r) for r in rows('land') if r['class'] == 'tree']; 
for g in pts:
    x, z = g.coords[0]
    if inw(x, z) and not core(x, z) and free(x, z, .5, .3): tree(x, z, 4)
no = len(trees) // 2
for g in greens:
    if g['k'] == 0 and g['a'] > 250:
        p = Polygon(np.reshape(g['p'], (-1, 2)), [np.reshape(h, (-1, 2)) for h in g['h']]).buffer(0); x0, z0, x1, z1 = p.bounds
        for _ in range(int(min(500, (x1 - x0) * (z1 - z0) / 190))):
            x, z = rnd.uniform(x0, x1), rnd.uniform(z0, z1)
            if p.contains(Point(x, z)) and free(x, z, 3, 2, 2.4): tree(x, z, 7.5)
for r in roads:
    if r['k'] != 1 or r['b']: continue
    l = LineString(np.reshape(r['p'], (-1, 2)))
    for side in (-1, 1):
        d = rnd.uniform(3, 11)
        while d < l.length - 3:
            a_, b_ = l.interpolate(d), l.interpolate(d + .5); dx, dz = (b_.x - a_.x) * 2, (b_.y - a_.y) * 2; o = side * (r['w'] / 2 + 1.1)
            x, z = a_.x - dz * o, a_.y + dx * o
            if rnd.random() < .5 and inw(x, z) and not core(x, z) and free(x, z, 2.2, .7): tree(x, z, 6.5)
            d += rnd.uniform(9, 14)
print('trees', no, len(trees) // 2)
inf = rows('infrastructure'); fur = {k: [] for k in W['fur']}; M = {'bench': 'bench', 'waste_basket': 'bin', 'fire_hydrant': 'hydrant', 'post_box': 'post', 'bicycle_parking': 'rack', 'bus_stop': 'stop', 'bollard': 'bollard', 'drinking_water': 'fountain'}
carn = sorted({n for e in edges if e[2] & 3 for n in e[:2] if n >= ncore}); ct = cKDTree(np.array([nodes[i - ncore] for i in carn])); signals = set(); docks = []; fences = []
for r in inf:
    g = geom(r)
    if g.geom_type == 'Point':
        x, z = g.coords[0]
        if not inw(x, z) or core(x, z): continue
        if r['class'] == 'traffic_signals':
            d, i = ct.query((x, z)); 
            if d < 3: signals.add(carn[i])
        elif r['class'] == 'bicycle_rental': docks.append(dict(x=R1(x), z=R1(z), n=name(r) or 'Bike dock', c=15))
        elif r['class'] in M: fur[M[r['class']]] += [R1(x), R1(z)]
    elif r['class'] in ('fence', 'wall', 'retaining_wall', 'guard_rail', 'chain', 'jersey_barrier', 'hedge'):
        t, h = {'fence': (3, 15), 'wall': (2, 9), 'retaining_wall': (2, 9), 'guard_rail': (4, 8), 'chain': (1, 7), 'jersey_barrier': (2, 9), 'hedge': (2, 10)}[r['class']]
        g = g if g.geom_type == 'LineString' else g.exterior if g.geom_type == 'Polygon' else None
        if g is None: continue
        c = np.array(g.simplify(.3).coords)
        gr = r['class'] == 'fence' and GREEN.intersects(g)
        for a_, b_ in zip(c[:-1], c[1:]):
            L = np.hypot(*(b_ - a_)); k = max(1, math.ceil(L / 2.6)) if t != 2 else max(1, math.ceil(L / 5))
            for i in range(k):
                p, s_ = a_ + (b_ - a_) * i / k, a_ + (b_ - a_) * (i + 1) / k; m = (p + s_) / 2
                if inw(*m) and not core(*m): fences += [R1(p[0]), R1(p[1]), R1(s_[0]), R1(s_[1]), 0 if gr else t, 12 if gr else h]
# walkers must not use pieces that lie on the carriageway; riders must not be routed through walls
allp = np.r_[CN, np.array(nodes)]; bad = wall = 0
for e in edges:
    a_, b_ = allp[e[0]], allp[e[1]]
    if e[2] & 4 and not e[2] & 1040:
        g = [road_gap(*(a_ + (b_ - a_) * t)) for t in (.1, .5, .9)]
        if sum(x < 0 for x in g) > 1: e[2] |= 2048; bad += 1
    if e[2] & 12 and not e[2] & 3:
        l = LineString([a_, b_])
        if any(UN[j].intersection(l).length > .6 for j in BT.query(l, 'intersects')): e[2] |= 4096; wall += 1
print('on-road walkways', bad, 'through buildings', wall, 'signals', len(signals), 'docks', len(docks), 'fences', len(fences) // 6)
edges = [e for e in edges if not e[2] & 4096]
TS = 260; tiles = {}
KINDS = 'roads paths crossings greens buildings parts trees docks signs fences decks'.split()
def tile(x, z):
    k = f'{math.floor(x / TS)},{math.floor(z / TS)}'
    if k not in tiles: tiles[k] = {**{q_: [] for q_ in KINDS}, 'fur': {}}
    return tiles[k]
def split(p):
    """cut a polyline at tile changes (by edge midpoint)"""
    c = np.reshape(p, (-1, 2)); i = 0; key = [tuple(np.floor((c[j] + c[j + 1]) / 2 / TS)) for j in range(len(c) - 1)]
    while i < len(key):
        j = i
        while j < len(key) and key[j] == key[i]: j += 1
        m = (c[i] + c[i + 1]) / 2; yield tile(*m), flat(c[i:j + 1]); i = j
for r in roads:
    for t, p in split(r['p']): t['roads'].append(dict(r, p=p))
for r in paths:
    for t, p in split(r['p']): t['paths'].append(dict(r, p=p))
for r in deck_out:
    c = np.reshape(r['p'], (-1, 2)); L = np.r_[0, np.cumsum(np.hypot(*np.diff(c, axis=0).T))]; ln = LineString(c)
    d = sorted({*L, *np.arange(0, L[-1], 8)}); v = [ln.interpolate(x).coords[0] for x in d]; v = [v[0]] + [b_ for a_, b_ in zip(v, v[1:]) if math.dist(a_, b_) > .1]
    for t, p in split(v): t['decks'].append(dict(r, p=p))
for r in crossings:
    for t, p in split(r): t['crossings'].append(p)
for g in greens:
    P = Polygon(np.reshape(g['p'], (-1, 2)), [np.reshape(h, (-1, 2)) for h in g['h'] if len(h) > 5]).buffer(0); x0, z0, x1, z1 = P.bounds
    for i in range(math.floor(x0 / TS), math.floor(x1 / TS) + 1):
        for j in range(math.floor(z0 / TS), math.floor(z1 / TS) + 1):
            for p in polys(P.intersection(box(i * TS, j * TS, i * TS + TS, j * TS + TS))):
                if p.area > 12: p = prec(p, .05); tile(i * TS + 1, j * TS + 1)['greens'].append(dict(p=flat(p.exterior.coords[:-1]), h=[flat(h.coords[:-1]) for h in p.interiors if len(h.coords) > 3], a=round(p.area), k=g['k']))
mean = lambda p: (sum(p[::2]) / (len(p) // 2), sum(p[1::2]) / (len(p) // 2))
for b in buildings: tile(*mean(b['p']))['buildings'].append(b)
for b in parts: tile(*mean(b['p']))['parts'].append(b)
for i in range(0, len(trees), 2): tile(*trees[i:i + 2])['trees'].extend(trees[i:i + 2])
for i in range(0, len(fences), 6): tile(*fences[i:i + 2])['fences'].extend(fences[i:i + 6])
for d in docks: tile(d['x'], d['z'])['docks'].append(d)
for d in signs: tile(d['x'], d['z'])['signs'].append(d)
for k, v in fur.items():
    for i in range(0, len(v), 2): tile(*v[i:i + 2])['fur'].setdefault(k, []).extend(v[i:i + 2])
for t in tiles.values():
    for k in list(t):
        if not t[k]: del t[k]
out.pop('decks', None)
out.update(B=dict(x0=X0, x1=X1, z0=Z0, z1=Z1), names=names[len(W['names']):], waters=waters, signals=sorted(signals), nodes=[R1(v) for p in nodes for v in p], edges=[v for e in edges for v in e], tiles=tiles)
json.dump(out, open('data/flat/outer.json', 'w'), separators=(',', ':'), ensure_ascii=False)
for k, v in out.items(): print(k, len(json.dumps(v, separators=(',', ':'))) // 1024, 'KB', len(v))
