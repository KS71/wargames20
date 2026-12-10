# Bygger træer, buske og byinventar i Blender og eksporterer det hele som models/props.glb.
# Kør:  blender -b --factory-startup -P tools/make_props.py            (npm run props)
#       blender -b --factory-startup -P tools/make_props.py -- preview  (gemmer også et billede af modellerne)
#
# Hver model er ét net med farver pr. hjørne (ingen teksturer). Spillet læser nettene ud af filen
# efter navn og tegner dem som instanser. Træerne findes i to udgaver: en detaljeret til nærbilleder
# og en enkel (navn + "_lo") til når kameraet er langt væk.
# Koordinater er Blenders: z op, modellens forside mod -y (bliver +z i spillet).
import bpy, bmesh, os, sys, random
from math import sin, cos, pi, hypot, radians
from mathutils import Matrix, Vector, Euler, noise

random.seed(11)
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUT_DIR = os.path.join(ROOT, 'models')
os.makedirs(OUT_DIR, exist_ok=True)
PREVIEW = 'preview' in sys.argv

for o in list(bpy.data.objects):
    bpy.data.objects.remove(o, do_unlink=True)
coll = bpy.context.scene.collection


def C(h):
    """Hex (sRGB) -> lineær farve, som er det spillet regner i."""
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return Vector([(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4) for v in c])


def clamp(v, a=0.0, b=1.0):
    return a if v < a else b if v > b else v


def mix3(a, b, c, t):
    return a.lerp(b, t * 2) if t < 0.5 else b.lerp(c, t * 2 - 1)


# Ét materiale, der viser hjørnefarverne (så modellerne også ser rigtige ud, når filen åbnes i Blender)
MAT = bpy.data.materials.new('VertexColor')
MAT.use_nodes = True
_nt = MAT.node_tree
_bsdf = next(n for n in _nt.nodes if n.type == 'BSDF_PRINCIPLED')
_bsdf.inputs['Roughness'].default_value = 0.85
_attr = _nt.nodes.new('ShaderNodeVertexColor')
_attr.layer_name = 'Col'
_nt.links.new(_attr.outputs['Color'], _bsdf.inputs['Base Color'])

objects = []


class Model:
    def __init__(self, name):
        self.name = name
        self.bm = bmesh.new()
        self.col = self.bm.loops.layers.float_color.new('Col')

    # ----- farvelægning -----
    def paint(self, faces, fn):
        """fn(fladens midte, fladens normal, hjørnets position) -> farve"""
        for f in faces:
            f.normal_update()
            c, n = f.calc_center_median(), f.normal.copy()
            for l in f.loops:
                v = fn(c, n, l.vert.co)
                l[self.col] = (v[0], v[1], v[2], 1.0)

    def flat(self, hexc, jitter=0.05, top=0.1):
        base = C(hexc)

        def fn(c, n, co):
            return base * ((1 + top * n.z) * (1 + jitter * (noise.noise(c * 7.3) + 0.0)))
        return fn

    def since(self, before):
        return [f for f in self.bm.faces if f not in before]

    # ----- former -----
    def box(self, size, at, color, rot=(0, 0, 0), bottom=True, jitter=0.05, top=0.1):
        before = set(self.bm.faces)
        M = Matrix.LocRotScale(Vector(at), Euler(rot, 'XYZ'), Vector(size))
        r = bmesh.ops.create_cube(self.bm, size=1.0, matrix=M)
        faces = self.since(before)
        if not bottom:
            low = min(faces, key=lambda f: f.calc_center_median().z)
            bmesh.ops.delete(self.bm, geom=[low], context='FACES')
            faces = self.since(before)
        self.paint(faces, color if callable(color) else self.flat(color, jitter, top))
        return faces

    def tube(self, pts, radii, segs, color, cap=False, jitter=0.05, top=0.1):
        """Rør gennem punkterne med hver sin radius."""
        before = set(self.bm.faces)
        pts = [Vector(p) for p in pts]
        rings = []
        for i, p in enumerate(pts):
            t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
            q = t.to_track_quat('Z', 'Y')
            rings.append([self.bm.verts.new(p + q @ Vector((cos(a) * radii[i], sin(a) * radii[i], 0)))
                          for a in [k * 2 * pi / segs for k in range(segs)]])
        for a, b in zip(rings, rings[1:]):
            for k in range(segs):
                self.bm.faces.new((a[k], a[(k + 1) % segs], b[(k + 1) % segs], b[k]))
        if cap:
            self.bm.faces.new(rings[-1])
        faces = self.since(before)
        self.paint(faces, color if callable(color) else self.flat(color, jitter, top))
        return faces

    def poly(self, verts, color, jitter=0.0, top=0.0):
        before = set(self.bm.faces)
        self.bm.faces.new([self.bm.verts.new(Vector(v)) for v in verts])
        faces = self.since(before)
        self.paint(faces, color if callable(color) else self.flat(color, jitter, top))
        return faces

    def build(self):
        mesh = bpy.data.meshes.new(self.name)
        bmesh.ops.triangulate(self.bm, faces=self.bm.faces[:])
        self.bm.to_mesh(mesh)
        self.bm.free()
        mesh.materials.append(MAT)
        try:
            mesh.color_attributes.active_color = mesh.color_attributes['Col']
            mesh.color_attributes.render_color_index = 0
        except Exception as e:
            print('PROPS color attr:', e)
        obj = bpy.data.objects.new(self.name, mesh)
        coll.objects.link(obj)
        objects.append(obj)
        return obj


# =====================================================================================
# Træer
# =====================================================================================
def trunk(m, h, r, segs, bark, flare=1.7, bend=0.2, top_r=0.5, seed=0.0):
    """Stamme med rodudløb og en let krumning. Giver toppens midte tilbage."""
    a = seed * 2.4
    bx, by = cos(a) * bend, sin(a) * bend
    lv = [(0.0, flare), (0.1, 1.15), (0.4, 0.92), (0.75, 0.72), (1.0, top_r)]
    pts = [(bx * t * t, by * t * t, h * t) for t, _ in lv]
    base = C(bark)

    def fn(c, n, co):
        k = 1 - 0.3 * clamp(co.z / h)             # mørkere op mod kronens skygge
        return base * (k * (1 + 0.16 * noise.noise(c * 5.1 + Vector((seed, 0, 0)))))
    m.tube(pts, [r * k for _, k in lv], segs, fn)
    return Vector(pts[-1])


def crown(m, lobes, pal, seed=0.0, wob=0.26, flat_under=0.5):
    """Trækrone af bulede kugler. lobes = [(x, y, z, radius, underinddelinger, (sx, sy, sz))]."""
    dark, mid, light = [C(h) for h in pal]
    before = set(m.bm.faces)
    made = []
    for i, (x, y, z, r, sub, sq) in enumerate(lobes):
        c = Vector((x, y, z))
        res = bmesh.ops.create_icosphere(m.bm, subdivisions=sub, radius=1.0)
        for v in res['verts']:
            d = v.co.normalized()
            k = 1 + wob * noise.noise(d * 1.9 + Vector((seed * 3.1 + i * 5.7, i * 1.3, seed)))
            p = Vector((d.x * sq[0], d.y * sq[1], d.z * sq[2])) * (r * k)
            if p.z < -r * flat_under:                    # flad underside
                p.z = -r * flat_under + (p.z + r * flat_under) * 0.25
            v.co = c + p
        made.append((c, r, sq))
    # flader der ligger skjult inde i en anden kugle fjernes
    doomed = []
    faces = m.since(before)
    for f in faces:
        fc = f.calc_center_median()
        for c, r, sq in made:
            d = fc - c
            if (d.x / (r * sq[0])) ** 2 + (d.y / (r * sq[1])) ** 2 + (d.z / (r * sq[2])) ** 2 < 0.6 ** 2:
                # ...men kun hvis fladen ikke hører til netop den kugle
                if min((v.co - c).length for v in f.verts) < r * 0.62 * max(sq):
                    doomed.append(f)
                    break
    if doomed:
        bmesh.ops.delete(m.bm, geom=list(set(doomed)), context='FACES')
    faces = m.since(before)
    lo = min(v.co.z for f in faces for v in f.verts)
    hi = max(v.co.z for f in faces for v in f.verts)
    R = max(hypot(v.co.x, v.co.y) for f in faces for v in f.verts)

    def fn(c, n, co):
        h = clamp((co.z - lo) / (hi - lo))
        rad = clamp(hypot(co.x, co.y) / R)
        ao = 0.58 + 0.42 * clamp(0.2 + 0.8 * max(h, rad * 0.85))      # mørkt inde under kronen
        t = clamp(0.08 + 0.5 * h + 0.34 * (0.5 + 0.5 * n.z) + 0.12 * noise.noise(c * 1.3 + Vector((seed, seed, 0))))
        return mix3(dark, mid, light, t) * (ao * (1 + 0.1 * noise.noise(c * 9.0)))
    m.paint(faces, fn)


def branches(m, top, targets, r, bark, segs=4):
    base = C(bark) * 0.8
    for t in targets:
        t = Vector(t)
        midp = top.lerp(t, 0.5) + Vector((0, 0, -0.15))
        m.tube([top + Vector((0, 0, -0.3)), midp, t], [r, r * 0.7, r * 0.35], segs, lambda c, n, co: base)


def tufts(center, radii, n, r, seed, sub=1, low=-0.25, sq=(1, 1, 0.85)):
    """Små totter af løv spredt jævnt over en ellipsoide, så kronen får en ujævn, levende kant."""
    out = []
    rnd = random.Random(seed)
    for i in range(n):
        t = (i + 0.5) / n
        zz = 1 - t * (1 - low)                         # fra toppen og ned til lidt under midten
        a = i * 2.399963 + rnd.random() * 0.5
        rr = (1 - zz * zz) ** 0.5
        k = 0.86 + rnd.random() * 0.2
        out.append((center[0] + cos(a) * rr * radii[0] * k, center[1] + sin(a) * rr * radii[1] * k, center[2] + zz * radii[2] * k,
                    r * (0.8 + rnd.random() * 0.45), sub, sq))
    return out


OAK = ('#33522a', '#4d7733', '#7f9f47')
BIRCH = ('#48703a', '#6c9642', '#a9c463')
FOREST = ('#2c4a26', '#43702f', '#6d9040')
GARDEN = ('#3b6030', '#52833b', '#8dab50')
BUSH = ('#34562a', '#4c7435', '#7c9c47')
SPRUCE = ('#1d3622', '#33572f', '#5b7d47')
U = (1, 1, 1)


def tree_oak(name, hi):
    m = Model(name)
    top = trunk(m, 2.7, 0.24, 7 if hi else 5, '#5b4635', seed=1.0)
    if hi:
        ring = [(1.55, 0.35, 3.75, 1.5), (0.5, 1.6, 4.0, 1.45), (-1.45, 0.9, 3.7, 1.55), (-1.2, -1.2, 3.95, 1.4), (0.6, -1.6, 3.7, 1.5)]
        lobes = [(0.1, 0.0, 4.6, 2.0, 2, (1, 1, 0.82))] + [(x, y, z, r, 1, (1, 1, 0.8)) for x, y, z, r in ring]
        lobes += tufts((0.1, 0, 4.3), (2.45, 2.45, 1.75), 16, 0.82, 1)
        branches(m, top, [(x * 0.8, y * 0.8, z - 0.3) for x, y, z, r in ring], 0.11, '#5b4635')
    else:
        lobes = [(0, 0, 4.4, 2.3, 2, (1, 1, 0.84)), (1.3, 0.5, 3.6, 1.5, 1, U), (-1.1, -0.8, 3.7, 1.55, 1, U), (-0.3, 1.35, 3.55, 1.4, 1, U)]
    crown(m, lobes, OAK, seed=1.0)
    return m.build()


def tree_birch(name, hi):
    m = Model(name)
    h = 4.6
    segs = 6 if hi else 4
    white, mark = C('#e4e2d8'), C('#2d2b28')
    pts = [(0.05 * t * t * 4, 0.03 * t * 4, h * t) for t in (0, 0.25, 0.5, 0.75, 1)]

    def bark(c, n, co):
        k = noise.noise(Vector((c.x * 3, c.y * 3, c.z * 2.6)))
        return (mark if k > 0.28 else white) * (1 - 0.25 * clamp(co.z / h))
    m.tube(pts, [0.17, 0.13, 0.11, 0.09, 0.05], segs, bark)
    if hi:
        lobes = [(0.1, 0, 4.7, 1.2, 2, (1, 1, 1.55))]
        lobes += tufts((0.1, 0, 4.5), (1.3, 1.3, 2.3), 13, 0.6, 2, low=-0.75, sq=(1, 1, 1.25))
    else:
        lobes = [(0.1, 0, 5.0, 1.3, 1, (1, 1, 1.5)), (0.5, 0.3, 3.7, 1.05, 1, (1, 1, 1.2)), (-0.5, -0.3, 3.9, 1.0, 1, (1, 1, 1.2))]
    crown(m, lobes, BIRCH, seed=2.0, wob=0.3, flat_under=0.75)
    return m.build()


def tree_small(name, hi):
    m = Model(name)
    top = trunk(m, 1.9, 0.17, 6 if hi else 4, '#5c4534', flare=1.5, bend=0.3, seed=3.0)
    if hi:
        ring = [(1.05, 0.3, 3.1, 1.15), (-0.5, 1.0, 3.25, 1.1), (-0.75, -0.9, 3.05, 1.2)]
        lobes = [(0, 0, 3.7, 1.6, 2, (1, 1, 0.86))] + [(x, y, z, r, 1, (1, 1, 0.85)) for x, y, z, r in ring]
        lobes += tufts((0, 0, 3.55), (1.95, 1.95, 1.4), 10, 0.66, 3)
        branches(m, top, [(x * 0.75, y * 0.75, z - 0.2) for x, y, z, r in ring], 0.08, '#5c4534')
    else:
        lobes = [(0, 0, 3.7, 1.95, 1, (1, 1, 0.9)), (0.9, 0.3, 3.0, 1.1, 1, U)]
    crown(m, lobes, GARDEN, seed=3.0, wob=0.3)
    return m.build()


def tree_forest(name, hi):
    """Højstammet skovtræ: lang stamme og kronen højt oppe."""
    m = Model(name)
    top = trunk(m, 3.6, 0.2, 5 if hi else 4, '#4f3d2e', flare=1.5, bend=0.25, seed=4.0)
    if hi:
        lobes = [(0, 0, 5.0, 2.0, 2, (1, 1, 0.95)), (1.2, 0.7, 4.0, 1.5, 1, U), (-1.0, 0.6, 4.1, 1.4, 1, U), (-0.2, -1.25, 3.9, 1.45, 1, U)]
        lobes += tufts((0, 0, 4.8), (2.2, 2.2, 1.9), 7, 0.85, 4)
        branches(m, top, [(0.9, 0.5, 3.7), (-0.8, 0.5, 3.8), (-0.1, -0.9, 3.6)], 0.09, '#4f3d2e')
    else:
        lobes = [(0, 0, 4.8, 2.3, 1, (1, 1, 1.0)), (1.1, 0.7, 3.7, 1.6, 1, U)]
    crown(m, lobes, FOREST, seed=4.0, wob=0.3)
    return m.build()


def tree_conifer(name, hi):
    m = Model(name)
    m.tube([(0, 0, 0), (0, 0, 1.6), (0, 0, 5.6)], [0.22, 0.15, 0.04], 5 if hi else 4, m.flat('#4a3829', 0.15))
    dark, mid, light = [C(h) for h in SPRUCE]
    tiers = [(1.0, 3.0, 1.75), (2.0, 3.9, 1.5), (3.0, 4.8, 1.2), (3.9, 5.6, 0.92), (4.8, 6.35, 0.62)] if hi else [(1.1, 3.6, 1.7), (2.6, 5.0, 1.3), (4.1, 6.3, 0.85)]
    pts = 7 if hi else 4
    for ti, (z0, z1, r) in enumerate(tiers):
        before = set(m.bm.faces)
        n = pts * 2
        apex = m.bm.verts.new((0, 0, z1))
        ring = []
        for i in range(n):
            a = i * 2 * pi / n + ti * 0.7
            outer = i % 2 == 0
            rr = r * (1.0 if outer else 0.6) * (1 + 0.12 * noise.noise(Vector((i * 1.7, ti * 3.1, 0.5))))
            ring.append(m.bm.verts.new((cos(a) * rr, sin(a) * rr, z0 - (0.28 * r if outer else -0.1 * r))))
        for i in range(n):
            m.bm.faces.new((ring[i], ring[(i + 1) % n], apex))
        last = ti == len(tiers) - 1

        def fn(c, n_, co, z0=z0, z1=z1, r=r, last=last):
            rad = clamp(hypot(co.x, co.y) / r)                 # grenspidserne er lysest
            t = clamp(0.1 + 0.6 * rad + (0.3 if last else 0.0) + 0.15 * noise.noise(c * 4.0))
            return mix3(dark, mid, light, t) * (1 + 0.1 * noise.noise(c * 11.0))
        m.paint(m.since(before), fn)
    return m.build()


def bush(name, hi):
    m = Model(name)
    if hi:
        lobes = [(0, 0, 0.6, 0.95, 1, (1, 1, 0.8)), (0.75, 0.3, 0.45, 0.68, 1, (1, 1, 0.8)), (-0.6, 0.45, 0.42, 0.62, 1, (1, 1, 0.8)), (-0.2, -0.65, 0.4, 0.6, 1, (1, 1, 0.8)),
                 (0.3, 0.5, 0.85, 0.42, 0, (1, 1, 0.9)), (-0.35, -0.2, 0.95, 0.4, 0, (1, 1, 0.9)), (0.45, -0.45, 0.7, 0.4, 0, (1, 1, 0.9))]
    else:
        lobes = [(0, 0, 0.58, 1.0, 1, (1, 1, 0.78)), (0.72, 0.3, 0.42, 0.68, 0, (1, 1, 0.8))]
    crown(m, lobes, BUSH, seed=6.0, wob=0.32, flat_under=0.6)
    return m.build()


def hedge():
    """Klippet hæk som en bulet kasse på 1 x 1 x 1 m; spillet strækker den til rette længde."""
    m = Model('hedge')
    nx, ny, nz = 5, 2, 2
    dark, mid, light = [C(h) for h in ('#2b4a24', '#3f6630', '#5f8540')]

    def P(i, j, k):
        x, y, z = i / nx - 0.5, j / ny - 0.5, k / nz - 0.5
        b = 0.05 * noise.noise(Vector((i * 1.3, j * 2.1, k * 1.7)))
        if k == nz:
            z += 0.06 * noise.noise(Vector((i * 0.9, j * 1.4, 3.0)))
        if j in (0, ny) and k > 0:
            y *= 1 + b - 0.06 * (k / nz)             # let afrundet top
        return (x, y, z)
    V = {}

    def vert(i, j, k):
        if (i, j, k) not in V:
            V[(i, j, k)] = m.bm.verts.new(P(i, j, k))
        return V[(i, j, k)]
    before = set(m.bm.faces)
    for i in range(nx):
        for j in range(ny):
            m.bm.faces.new((vert(i, j, nz), vert(i + 1, j, nz), vert(i + 1, j + 1, nz), vert(i, j + 1, nz)))
        for k in range(nz):
            m.bm.faces.new((vert(i, 0, k), vert(i + 1, 0, k), vert(i + 1, 0, k + 1), vert(i, 0, k + 1)))
            m.bm.faces.new((vert(i + 1, ny, k), vert(i, ny, k), vert(i, ny, k + 1), vert(i + 1, ny, k + 1)))
    for j in range(ny):
        for k in range(nz):
            m.bm.faces.new((vert(0, j + 1, k), vert(0, j, k), vert(0, j, k + 1), vert(0, j + 1, k + 1)))
            m.bm.faces.new((vert(nx, j, k), vert(nx, j + 1, k), vert(nx, j + 1, k + 1), vert(nx, j, k + 1)))

    def fn(c, n, co):
        t = clamp(0.15 + 0.6 * (co.z + 0.5) + 0.25 * noise.noise(c * 6.0))
        return mix3(dark, mid, light, t) * (1 + 0.08 * noise.noise(c * 14.0))
    m.paint(m.since(before), fn)
    return m.build()


def tree_bare():
    """Afsvedet træ: en sort stamme med nøgne grene. Sættes i stedet for træer tæt på et nedslag."""
    m = Model('tree_bare')
    top = trunk(m, 3.0, 0.22, 5, '#1f1b18', flare=1.6, bend=0.35, top_r=0.55, seed=7.0)
    char = C('#191614')
    for i, (x, y, z, r) in enumerate([(1.3, 0.4, 4.6, 0.09), (-1.0, 0.9, 4.9, 0.08), (-0.7, -1.2, 4.3, 0.08), (0.5, -0.6, 5.6, 0.07), (0.2, 1.0, 3.9, 0.06)]):
        t = Vector((x, y, z))
        k = top.lerp(t, 0.55) + Vector((0, 0, 0.25))
        m.tube([top + Vector((0, 0, -0.4)), k, t], [r * 1.4, r, r * 0.3], 4, lambda c, n, co: char * (1 + 0.3 * noise.noise(c * 4)))
        m.tube([k, k + Vector((y * 0.3, -x * 0.3, 0.7))], [r * 0.6, r * 0.2], 3, lambda c, n, co: char)
    return m.build()


# =====================================================================================
# Byinventar
# =====================================================================================
STEEL, DARK, ZINC = '#8d949a', '#33373b', '#a4aaae'


def lamp():
    m = Model('lamp')
    m.tube([(0, 0, 0), (0, 0, 0.55)], [0.13, 0.12], 6, DARK)
    m.tube([(0, 0, 0.5), (0, 0, 3.2), (0, 0, 6.1), (0, -0.25, 6.6), (0, -0.9, 6.85), (0, -1.5, 6.85)], [0.09, 0.08, 0.065, 0.06, 0.055, 0.05], 6, STEEL, jitter=0.03)
    m.box((0.3, 0.75, 0.1), (0, -1.75, 6.84), DARK, jitter=0.02)
    m.box((0.22, 0.6, 0.04), (0, -1.75, 6.775), lambda c, n, co: C('#fff2c2') * 1.5)      # lysende underside
    return m.build()


def shelter():
    m = Model('shelter')
    for x in (-1.95, 1.95):
        for y in (-0.6, 0.72):
            m.box((0.08, 0.08, 2.35), (x, y, 1.175), DARK, bottom=False)
    m.box((4.3, 1.75, 0.09), (0, 0.0, 2.42), '#2d3135', rot=(radians(-4), 0, 0), top=0.2)       # tag
    m.box((4.3, 0.06, 0.16), (0, -0.86, 2.43), '#c33a2e')                                       # rød kant foran
    m.box((3.9, 0.05, 0.08), (0, 0.72, 0.28), DARK)
    m.box((3.9, 0.05, 0.08), (0, 0.72, 2.2), DARK)
    m.box((2.6, 0.42, 0.06), (-0.4, 0.42, 0.52), '#8a6a45', jitter=0.1)                         # bænk
    for x in (-1.5, 0.7):
        m.box((0.06, 0.36, 0.5), (x, 0.42, 0.25), DARK, bottom=False)
    # reklamestander i den ene ende
    m.box((0.1, 1.25, 1.85), (-1.98, 0.05, 1.2), '#e9e4d6', jitter=0.0)
    m.box((0.12, 1.0, 0.8), (-1.98, 0.05, 1.55), '#2f6fa8', jitter=0.0)
    m.box((0.12, 1.0, 0.35), (-1.98, 0.05, 0.85), '#e0a52b', jitter=0.0)
    # stoppestedsstander
    m.tube([(2.75, -0.75, 0), (2.75, -0.75, 2.9)], [0.04, 0.04], 5, STEEL)
    m.box((0.55, 0.05, 0.55), (2.75, -0.75, 2.75), '#f1c232', jitter=0.0)
    m.box((0.4, 0.06, 0.16), (2.75, -0.75, 2.75), '#1d1f22', jitter=0.0)
    return m.build()


def shelter_glass():
    m = Model('shelter_glass')
    g = lambda c, n, co: C('#9fc0cf')
    m.poly([(-1.9, 0.72, 0.32), (1.9, 0.72, 0.32), (1.9, 0.72, 2.16), (-1.9, 0.72, 2.16)], g)
    m.poly([(1.95, -0.55, 0.32), (1.95, 0.68, 0.32), (1.95, 0.68, 2.16), (1.95, -0.55, 2.16)], g)
    return m.build()


def fence_wood():
    """Plankeværk, 2 m bredt. Næsten hvidt, så spillet kan farve det (sort, hvidt, trykimprægneret ...)."""
    m = Model('fence_wood')
    wood = lambda k: (lambda c, n, co: C('#e2ddd3') * (k * (1 + 0.1 * noise.noise(c * 3.0)) * (0.82 + 0.18 * clamp(co.z / 1.7))))
    for x in (-1.0, 1.0):
        m.box((0.1, 0.1, 1.8), (x, 0, 0.9), wood(0.8), bottom=False)
    for z in (0.45, 1.35):
        m.box((2.0, 0.05, 0.1), (0, 0.05, z), wood(0.72))
    n = 7
    for i in range(n):
        x = -0.86 + i * (1.72 / (n - 1))
        hgt = 1.66 + 0.05 * noise.noise(Vector((i * 2.3, 1.0, 0)))
        m.box((0.24, 0.025, hgt), (x, -0.01, hgt / 2 + 0.04), wood(0.9 + 0.1 * (i % 2)), bottom=False)
    return m.build()


def fence_steel():
    """Trådhegn/byggepladshegn, 2,5 m bredt: ramme af rør med tremmer."""
    m = Model('fence_steel')
    for x in (-1.25, 1.25):
        m.tube([(x, 0, 0), (x, 0, 2.05)], [0.035, 0.035], 4, ZINC)
        m.box((0.2, 0.5, 0.1), (x, 0, 0.05), '#9c9a94', bottom=False)                # betonfod
    for z in (0.18, 1.95):
        m.box((2.5, 0.04, 0.04), (0, 0, z), ZINC)
    for i in range(9):
        x = -1.1 + i * 0.275
        m.box((0.022, 0.022, 1.77), (x, 0, 1.065), ZINC, bottom=False, jitter=0.12)
    m.box((2.5, 0.02, 0.02), (0, 0, 1.06), ZINC)
    return m.build()


def container():
    """6 m skibscontainer med bølgede sider. Næsten hvid, så spillet kan give den farve."""
    m = Model('container')
    L, W, H = 6.06, 2.44, 2.59
    body = lambda k=1.0: (lambda c, n, co: C('#e6e3dc') * (k * (1 + 0.05 * noise.noise(c * 2.0)) * (0.86 + 0.14 * clamp(co.z / H))))
    n = 16
    before = set(m.bm.faces)
    for side in (-1, 1):
        row0, row1 = [], []
        for i in range(n + 1):
            x = -L / 2 + 0.12 + (L - 0.24) * i / n
            y = side * (W / 2 - 0.02 - (0.045 if i % 2 else 0.0))
            row0.append(m.bm.verts.new((x, y, 0.16)))
            row1.append(m.bm.verts.new((x, y, H - 0.1)))
        for i in range(n):
            q = (row0[i], row0[i + 1], row1[i + 1], row1[i])
            m.bm.faces.new(q if side < 0 else q[::-1])
    m.paint(m.since(before), body())
    m.box((L, W, 0.1), (0, 0, H - 0.05), body(0.92))                                 # tag
    m.box((L, W, 0.16), (0, 0, 0.08), body(0.55))                                    # bundramme
    for x in (-L / 2 + 0.06, L / 2 - 0.06):
        for y in (-W / 2 + 0.06, W / 2 - 0.06):
            m.box((0.12, 0.12, H), (x, y, H / 2), body(0.7), bottom=False)           # hjørnestolper
    m.box((0.05, W - 0.24, H - 0.3), (-L / 2 + 0.05, 0, H / 2 + 0.03), body(0.95))   # lukket ende
    for y in (-0.59, 0.59):                                                          # døre
        m.box((0.05, 1.13, H - 0.34), (L / 2 - 0.04, y, H / 2 + 0.03), body(0.98))
    for y in (-0.85, -0.3, 0.3, 0.85):                                               # låsestænger
        m.tube([(L / 2 + 0.01, y, 0.2), (L / 2 + 0.01, y, H - 0.15)], [0.022, 0.022], 4, body(0.45))
    return m.build()


def skip():
    """Åben affaldscontainer med murbrokker."""
    m = Model('skip')
    yellow = lambda k=1.0: (lambda c, n, co: C('#d6a11e') * (k * (1 + 0.1 * noise.noise(c * 2.5))))
    b0 = [(-1.1, -0.75), (1.1, -0.75), (1.1, 0.75), (-1.1, 0.75)]
    b1 = [(-1.75, -0.92), (1.75, -0.92), (1.75, 0.92), (-1.75, 0.92)]
    H = 1.25
    for i in range(4):
        j = (i + 1) % 4
        m.poly([(*b0[i], 0.1), (*b0[j], 0.1), (*b1[j], H), (*b1[i], H)], yellow(0.85 + 0.15 * (i % 2)))
    m.box((3.6, 0.1, 0.1), (0, -0.94, H), yellow(0.7))
    m.box((3.6, 0.1, 0.1), (0, 0.94, H), yellow(0.7))
    m.box((0.1, 1.9, 0.1), (-1.77, 0, H), yellow(0.7))
    m.box((0.1, 1.9, 0.1), (1.77, 0, H), yellow(0.7))
    # brokker
    before = set(m.bm.faces)
    nx, ny = 5, 3
    grid = [[m.bm.verts.new((-1.65 + 3.3 * i / nx, -0.85 + 1.7 * j / ny, 1.02 + (0.3 * abs(noise.noise(Vector((i * 1.9, j * 2.3, 1)))) if 0 < i < nx and 0 < j < ny else 0)))
             for j in range(ny + 1)] for i in range(nx + 1)]
    for i in range(nx):
        for j in range(ny):
            m.bm.faces.new((grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]))
    m.paint(m.since(before), lambda c, n, co: C('#8b857b') * (0.75 + 0.5 * abs(noise.noise(c * 3.0))))
    return m.build()


def sign(name, kind):
    m = Model(name)
    m.tube([(0, 0, 0), (0, 0, 2.75 if kind != 'rect' else 2.55)], [0.035, 0.035], 5, ZINC)
    y, z = -0.05, 2.3
    red, white, blue, back = C('#c5281e'), C('#f2f1ec'), C('#1f5fae'), C('#8a9096')

    def fan(pts, col, yy):
        for i in range(len(pts)):
            a, b = pts[i], pts[(i + 1) % len(pts)]
            m.poly([(0, yy, z), (a[0], yy, z + a[1]), (b[0], yy, z + b[1])], lambda c, n, co: col)

    if kind == 'round':            # forbudstavle: hvid skive med rød kant
        outer = [(cos(i * pi / 6) * 0.36, sin(i * pi / 6) * 0.36) for i in range(12)]
        inner = [(x * 0.68, zz * 0.68) for x, zz in outer]
        fan(outer, red, y)
        fan(inner, white, y - 0.012)
        fan(outer[::-1], back, y + 0.015)
    elif kind == 'tri':            # ubetinget vigepligt: trekant med spidsen nedad
        outer = [(-0.45, 0.3), (0, -0.48), (0.45, 0.3)]
        inner = [(x * 0.6, zz * 0.6 + 0.03) for x, zz in outer]
        fan(outer, red, y)
        fan(inner, white, y - 0.012)
        fan(outer[::-1], back, y + 0.015)
    else:                          # oplysningstavle: blå firkant
        outer = [(-0.3, -0.3), (0.3, -0.3), (0.3, 0.3), (-0.3, 0.3)]
        fan(outer, blue, y)
        fan([(-0.06, -0.2), (0.06, -0.2), (0.06, 0.08), (-0.06, 0.08)], white, y - 0.012)
        fan([(-0.2, 0.08), (0.2, 0.08), (0.2, 0.2), (-0.2, 0.2)], white, y - 0.012)
        fan(outer[::-1], back, y + 0.015)
    return m.build()


def bench():
    m = Model('bench')
    wood = lambda c, n, co: C('#8a6642') * (1 + 0.14 * noise.noise(c * 4.0))
    for x in (-0.75, 0.75):
        m.box((0.07, 0.5, 0.45), (x, 0.02, 0.225), DARK, bottom=False)
        m.box((0.07, 0.07, 0.5), (x, 0.27, 0.68), DARK, rot=(radians(-12), 0, 0))
    for y in (-0.17, -0.03, 0.11):
        m.box((1.8, 0.115, 0.04), (0, y, 0.47), wood)
    for z, y in ((0.66, 0.25), (0.83, 0.285)):
        m.box((1.8, 0.035, 0.12), (0, y, z), wood, rot=(radians(-12), 0, 0))
    return m.build()


def bin_():
    m = Model('bin')
    m.tube([(0, 0, 0.08), (0, 0, 0.85)], [0.21, 0.25], 8, '#2f4a39', jitter=0.08)
    m.tube([(0, 0, 0.85), (0, 0, 0.93)], [0.27, 0.2], 8, DARK, cap=True)
    m.tube([(0, 0, 0), (0, 0, 0.1)], [0.05, 0.05], 4, DARK)
    return m.build()


def wheelie():
    """Skraldespand på hjul, som står ved indkørslerne."""
    m = Model('wheelie')
    body = lambda k: (lambda c, n, co: C('#2c3a31') * (k * (1 + 0.08 * noise.noise(c * 5.0))))
    b0 = [(-0.24, -0.26), (0.24, -0.26), (0.24, 0.28), (-0.24, 0.28)]
    b1 = [(-0.29, -0.36), (0.29, -0.36), (0.29, 0.36), (-0.29, 0.36)]
    for i in range(4):
        j = (i + 1) % 4
        m.poly([(*b0[i], 0.06), (*b0[j], 0.06), (*b1[j], 0.98), (*b1[i], 0.98)], body(0.9 + 0.1 * (i % 2)))
    m.box((0.62, 0.76, 0.07), (0, -0.01, 1.01), body(0.7), rot=(radians(3), 0, 0))
    m.box((0.5, 0.04, 0.04), (0, 0.4, 1.0), body(0.6))
    for x in (-0.27, 0.27):
        m.tube([(x - 0.03, 0.3, 0.1), (x + 0.03, 0.3, 0.1)], [0.1, 0.1], 6, '#141516', cap=True)
    return m.build()


def grenade():
    m = Model('grenade')
    olive = C('#3f4a2c')
    before = set(m.bm.faces)
    res = bmesh.ops.create_icosphere(m.bm, subdivisions=1, radius=0.05)
    for v in res['verts']:
        v.co.z *= 1.25
    m.paint(m.since(before), lambda c, n, co: olive * (1 + 0.25 * n.z))
    m.tube([(0, 0, 0.05), (0, 0, 0.09)], [0.022, 0.02], 5, '#6a6d68', cap=True)
    m.box((0.014, 0.03, 0.09), (0.03, 0, 0.05), '#7a7d78', rot=(0, radians(14), 0))
    return m.build()


def smoke_can():
    m = Model('smoke_can')
    m.tube([(0, 0, -0.07), (0, 0, 0.0), (0, 0, 0.07)], [0.036, 0.036, 0.036], 7, lambda c, n, co: C('#aab0a6') if abs(co.z) < 0.02 and abs(c.z) < 0.05 else C('#5d6b52'), cap=True)
    m.tube([(0, 0, 0.07), (0, 0, 0.1)], [0.02, 0.018], 5, '#6a6d68', cap=True)
    return m.build()


# =====================================================================================
# Pansret mandskabsvogn (8 hjul), panserværnsvåben og raket
# =====================================================================================
# Vognen er malet i lyse gråtoner med mørkere sløringspletter; spillet lægger holdets farve ovenpå.
# Skrog, hjul og våbenstation er hver sit net, så hjulene kan rulle og våbnet dreje.
APC_WHEELS_Y = (-2.55, -1.05, 0.75, 2.25)      # akslernes plads langs vognen (forenden er -y)
APC_WHEEL_X, APC_WHEEL_R = 1.2, 0.62


def _paint(k=1.0, spots=True):
    base = C('#d4d3c8')

    def fn(c, n, co):
        v = noise.noise(co * 0.62 + Vector((3.1, 1.7, 7.3))) + 0.3 * noise.noise(co * 1.9)
        camo = 1.0 - 0.45 * clamp((v + 0.05) / 0.08) if spots else 1.0
        light = 0.78 + 0.22 * clamp(n.z * 0.5 + 0.5) + 0.06 * clamp((co.z - 0.6) / 1.7)
        return base * (k * camo * light)
    return fn


def apc_hull():
    """Skroget: bådformet bund, skrå sider og en lang skrå forplade. Bagest en rampe til mandskabet."""
    m = Model('apc_hull')
    dark, glass, lamp_c, red = C('#1b1d1c'), C('#1a2632'), C('#f3ecc8'), C('#8f1d16')
    full = [(0.78, 0.5), (1.38, 1.02), (1.4, 1.5), (1.14, 2.22)]
    stations = [(3.62, full), (-1.45, full),
                (-3.05, [(0.74, 0.62), (1.32, 1.06), (1.32, 1.42), (1.1, 1.66)]),
                (-3.72, [(0.62, 0.98), (1.12, 1.14), (1.12, 1.3), (0.96, 1.4)])]
    before = set(m.bm.faces)
    rings = []
    for y, sec in stations:
        pts = [(x, z) for x, z in sec] + [(-x, z) for x, z in reversed(sec)]
        rings.append([m.bm.verts.new((x, y, z)) for x, z in pts])
    n = len(rings[0])
    for a, b in zip(rings, rings[1:]):
        for k in range(n):
            m.bm.faces.new((a[k], b[k], b[(k + 1) % n], a[(k + 1) % n]))
    m.bm.faces.new(rings[0][::-1])
    m.bm.faces.new(rings[-1])
    hull = m.since(before)
    edges = list({e for f in hull for e in f.edges})
    bmesh.ops.subdivide_edges(m.bm, edges=edges, cuts=3, use_grid_fill=True)
    bmesh.ops.recalc_face_normals(m.bm, faces=m.since(before))
    m.paint(m.since(before), _paint())

    # bagrampe med en lille dør, og baglygter
    m.box((1.75, 0.07, 1.45), (0, 3.65, 1.42), _paint(0.86, False))
    m.box((0.62, 0.05, 1.0), (0.25, 3.7, 1.3), _paint(0.74, False))
    m.box((0.06, 0.06, 0.2), (0.0, 3.74, 1.35), lambda c, n, co: dark)
    for sx in (-1, 1):
        m.box((0.16, 0.05, 0.1), (sx * 1.12, 3.65, 1.3), lambda c, n, co: red)
        m.box((0.3, 0.3, 0.55), (sx * 1.05, 3.5, 2.05), _paint(0.7, False))            # kasser på bagenden
    # forlygter, førerens ruder og bølgebryder på forpladen
    for sx in (-1, 1):
        m.box((0.2, 0.08, 0.13), (sx * 0.8, -3.74, 1.2), lambda c, n, co: lamp_c)
        m.box((0.26, 0.1, 0.17), (sx * 0.8, -3.7, 1.2), _paint(0.6, False))
    for x in (-0.72, -0.36, 0.0):
        m.box((0.3, 0.06, 0.14), (x + 0.36, -1.72, 2.12), lambda c, n, co: glass, rot=(radians(-62), 0, 0))
    m.box((2.0, 0.05, 0.5), (0, -2.85, 1.86), _paint(0.82, False), rot=(radians(-62), 0, 0))
    # tag: luger, ventilation og stuvekasser langs siderne
    for x, y, r in ((0.5, -1.0, 0.33), (-0.5, 0.2, 0.3), (0.42, 2.1, 0.36), (-0.42, 2.1, 0.36)):
        m.tube([(x, y, 2.2), (x, y, 2.29)], [r, r * 0.92], 10, _paint(0.8, False), cap=True)
    m.box((0.7, 1.0, 0.1), (-0.55, -1.1, 2.25), _paint(0.62, False))                    # motorrist
    for i in range(5):
        m.box((0.62, 0.05, 0.03), (-0.55, -1.5 + i * 0.2, 2.31), lambda c, n, co: dark)
    for sx in (-1, 1):
        m.box((0.18, 3.6, 0.42), (sx * 1.34, 1.2, 1.78), _paint(0.9), rot=(0, radians(sx * 18), 0))     # stuvekasser
        for y in (-0.2, 1.0, 2.2):
            m.box((0.2, 0.05, 0.44), (sx * 1.35, y, 1.78), _paint(0.6, False), rot=(0, radians(sx * 18), 0))
        m.box((0.42, 6.3, 0.05), (sx * 1.32, 0.05, 1.3), _paint(0.7, False))            # skærme over hjulene
        m.box((0.05, 0.4, 0.3), (sx * 1.2, -3.3, 1.52), lambda c, n, co: dark)          # spejle
        m.tube([(sx * 1.05, 3.3, 2.2), (sx * 1.05, 3.3, 3.6)], [0.018, 0.008], 4, lambda c, n, co: dark)   # antenner
    m.tube([(1.44, -1.4, 1.75), (1.44, 0.1, 1.75)], [0.09, 0.09], 6, '#3a3a36', cap=True)                    # udstødning
    m.box((0.12, 0.5, 0.06), (0, -3.5, 0.9), lambda c, n, co: dark)                       # trækøje
    # aksler og undervogn (mørk)
    m.box((1.3, 6.2, 0.3), (0, -0.1, 0.52), lambda c, n, co: dark * 1.3)
    for y in APC_WHEELS_Y:
        m.tube([(-APC_WHEEL_X + 0.2, y, APC_WHEEL_R), (APC_WHEEL_X - 0.2, y, APC_WHEEL_R)], [0.09, 0.09], 5, lambda c, n, co: dark * 1.4)
    return m.build()


def apc_wheel():
    """Ét hjul; akslen går langs x gennem (0,0,0), ydersiden vender mod +x."""
    m = Model('apc_wheel')
    R, W = APC_WHEEL_R, 0.42
    tyre = lambda c, n, co: C('#161717') * (0.85 + 0.5 * abs(noise.noise(co * 9.0)))
    prof = [(-W / 2, R * 0.62), (-W / 2, R * 0.93), (-W * 0.3, R), (W * 0.3, R), (W / 2, R * 0.93), (W / 2, R * 0.6)]
    m.tube([(x, 0, 0) for x, r in prof], [r for x, r in prof], 12, tyre)
    m.tube([(W / 2 - 0.05, 0, 0), (W / 2 - 0.01, 0, 0)], [R * 0.6, R * 0.56], 12, _paint(0.72, False), cap=True)       # fælg
    m.tube([(W / 2 - 0.02, 0, 0), (W / 2 + 0.05, 0, 0)], [0.16, 0.12], 8, _paint(0.5, False), cap=True)                 # nav
    for i in range(6):
        a = i * pi / 3
        m.box((0.03, 0.05, 0.05), (W / 2, cos(a) * R * 0.38, sin(a) * R * 0.38), lambda c, n, co: C('#22231f'))        # bolte
    return m.build()


def apc_turret():
    """Fjernbetjent våbenstation med tungt maskingevær. Drejer om (0,0,0); piben peger mod -y."""
    m = Model('apc_turret')
    dark = lambda c, n, co: C('#1c1d1f') * (1 + 0.2 * n.z)
    m.tube([(0, 0, 0), (0, 0, 0.14)], [0.36, 0.3], 10, _paint(0.7, False), cap=True)       # drejekrans
    m.box((0.26, 0.4, 0.42), (0, 0.02, 0.35), _paint(0.82, False))                         # sokkel
    m.box((0.16, 0.95, 0.17), (0.02, -0.25, 0.58), dark)                                   # våbenhus
    m.tube([(0.02, -0.7, 0.58), (0.02, -1.55, 0.58)], [0.04, 0.034], 6, dark)              # pibe
    m.tube([(0.02, -1.55, 0.58), (0.02, -1.72, 0.58)], [0.052, 0.052], 6, dark, cap=True)  # mundingsbremse
    m.box((0.3, 0.36, 0.3), (-0.26, -0.02, 0.5), _paint(0.6, False))                       # ammunitionskasse
    m.box((0.22, 0.22, 0.24), (0.27, -0.12, 0.6), _paint(0.74, False))                     # sigte
    m.box((0.16, 0.03, 0.14), (0.27, -0.24, 0.61), lambda c, n, co: C('#1a2632'))
    for x in (-0.3, 0.3):                                                                  # røgkastere
        for i in range(3):
            m.tube([(x, 0.26, 0.26 + i * 0.09), (x * 1.5, 0.12, 0.33 + i * 0.09)], [0.035, 0.035], 5, dark, cap=True)
    return m.build()


def at_launcher():
    """Skulderbåret panserværnsvåben; midten i (0,0,0), mundingen mod -y."""
    m = Model('at_launcher')
    green = lambda k=1.0: (lambda c, n, co: C('#4b5536') * (k * (1 + 0.2 * n.z)))
    m.tube([(0, 0.52, 0), (0, 0.44, 0), (0, -0.44, 0), (0, -0.52, 0)], [0.062, 0.046, 0.046, 0.06], 8, green())
    m.tube([(0, 0.44, 0), (0, 0.3, 0)], [0.052, 0.052], 8, lambda c, n, co: C('#1d1e1c'))
    m.tube([(0, -0.3, 0), (0, -0.44, 0)], [0.052, 0.052], 8, lambda c, n, co: C('#1d1e1c'))
    m.box((0.03, 0.09, 0.09), (0, -0.12, -0.085), lambda c, n, co: C('#1d1e1c'))            # greb
    m.box((0.03, 0.07, 0.08), (0, 0.1, -0.08), lambda c, n, co: C('#1d1e1c'))
    m.box((0.035, 0.1, 0.06), (-0.05, -0.05, 0.065), green(0.7))                           # sigte
    return m.build()


def rocket():
    """Raketten i flugt; spidsen mod -y."""
    m = Model('rocket')
    m.tube([(0, 0.3, 0), (0, -0.2, 0), (0, -0.36, 0)], [0.035, 0.04, 0.004], 6, '#5a5f4c', cap=False)
    for a in range(4):
        m.box((0.004, 0.14, 0.12), (cos(a * pi / 2) * 0.06, 0.26, sin(a * pi / 2) * 0.06), '#33362e', rot=(0, -a * pi / 2, 0))
    return m.build()


# =====================================================================================
for fn, name in ((tree_oak, 'tree_oak'), (tree_birch, 'tree_birch'), (tree_small, 'tree_small'), (tree_forest, 'tree_forest'), (tree_conifer, 'tree_conifer'), (bush, 'bush')):
    fn(name, True)
    fn(name + '_lo', False)
hedge()
tree_bare()
lamp(); shelter(); shelter_glass(); fence_wood(); fence_steel(); container(); skip()
sign('sign_round', 'round'); sign('sign_tri', 'tri'); sign('sign_rect', 'rect')
bench(); bin_(); wheelie(); grenade(); smoke_can()
apc_hull(); apc_wheel(); apc_turret(); at_launcher(); rocket()

# stil modellerne op på række, så filen er til at se på i Blender (spillet ser bort fra placeringen)
x = 0.0
total = 0
for o in objects:
    o.data.calc_loop_triangles()
    n = len(o.data.loop_triangles)
    total += n
    w = max(1.5, o.dimensions.x + 1.0)
    o.location = (x + w / 2, 0, 0)
    if o.name.endswith('_lo'):
        o.location = (objects[objects.index(o) - 1].location.x, 7, 0)
    elif o.name == 'shelter_glass':
        o.location = objects[objects.index(o) - 1].location
    else:
        x += w
    print('PROPS %-16s %5d trekanter' % (o.name, n))
print('PROPS i alt', len(objects), 'modeller,', total, 'trekanter')

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT_DIR, 'props.blend'))

if PREVIEW:
    sc = bpy.context.scene
    sc.render.engine = 'BLENDER_WORKBENCH'
    sh = sc.display.shading
    sh.light = 'STUDIO'
    sh.color_type = 'VERTEX'
    sh.show_shadows = True
    sc.render.resolution_x, sc.render.resolution_y = 2400, 800
    try:
        sc.view_settings.view_transform = 'Standard'
    except Exception:
        pass
    for o in objects:                    # runde former vises bløde, som i spillet
        if o.name.startswith(('tree_oak', 'tree_birch', 'tree_small', 'tree_forest', 'bush', 'hedge')):
            for p in o.data.polygons:
                p.use_smooth = True
    cam = bpy.data.cameras.new('cam')
    co = bpy.data.objects.new('cam', cam)
    coll.objects.link(co)
    sc.camera = co
    cam.lens = 85
    cam.clip_end = 2000
    rows = (('trees', [o for o in objects if o.location.y < 1 and o.name.startswith(('tree', 'bush', 'hedge'))], 0),
            ('trees_lo', [o for o in objects if o.location.y > 1], 7),
            ('city', [o for o in objects if o.location.y < 1 and not o.name.startswith(('tree', 'bush', 'hedge', 'grenade', 'smoke', 'apc', 'at_', 'rocket'))], 0),
            ('apc', [o for o in objects if o.name.startswith(('apc', 'at_', 'rocket'))], 0))
    for name, objs, yc in rows:
        for o in objects:
            o.hide_render = o not in objs and not (o.name == 'shelter_glass' and name == 'city')
        x0 = min(o.location.x - o.dimensions.x / 2 for o in objs) - 1
        x1 = max(o.location.x + o.dimensions.x / 2 for o in objs) + 1
        cx, dist = (x0 + x1) / 2, (x1 - x0) * 2.45
        co.location = (cx, yc - dist * 0.64, dist * 0.77)
        co.rotation_euler = (Vector((cx, yc, 2.6)) - co.location).to_track_quat('-Z', 'Y').to_euler()
        if name == 'apc':                 # køretøjet ses skråt forfra
            hx = objs[0].location.x
            co.location = (hx + 30, -40, 19)
            co.rotation_euler = (Vector((hx + 3.2, 0, 1.2)) - co.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(ROOT, 'tools', 'preview_props_%s.png' % name)
        bpy.ops.render.render(write_still=True)
    for o in objects:
        o.hide_render = False
        for p in o.data.polygons:
            p.use_smooth = False
    bpy.data.objects.remove(co, do_unlink=True)

kw = dict(filepath=os.path.join(OUT_DIR, 'props.glb'), export_format='GLB', export_apply=True, export_yup=True,
          export_animations=False, export_normals=False, export_texcoords=False, export_materials='NONE')
for extra in (dict(export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True),
              dict(export_vertex_color='ACTIVE'), dict(export_colors=True), dict()):
    try:
        bpy.ops.export_scene.gltf(**kw, **extra)
        print('PROPS eksporteret med', extra)
        break
    except TypeError as e:
        print('PROPS eksport, prøver igen:', e)
print('PROPS exported', kw['filepath'])
