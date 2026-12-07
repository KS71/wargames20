# Bygger soldatmodellen i Blender og eksporterer den som models/soldier.glb.
# Kør:  blender -b --factory-startup -P tools/make_soldier.py
#
# Modellen består af stive dele (hofte, lår, skinneben, overkrop, hoved, arme, riffel)
# i et hierarki med drejepunkter i leddene. Spillet animerer delene direkte.
# Koordinater herunder er (x = soldatens venstre, f = fremad, u = op) i meter.
import bpy, bmesh, os, random
from math import radians, pi
from mathutils import Matrix, Vector, Euler

random.seed(7)
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUT_DIR = os.path.join(ROOT, 'models')
os.makedirs(OUT_DIR, exist_ok=True)

for o in list(bpy.data.objects):
    bpy.data.objects.remove(o, do_unlink=True)
coll = bpy.context.scene.collection


def P(x, f, u):
    """Soldat-koordinater -> Blender (ser mod -Y, Z op)."""
    return Vector((x, -f, u))


# ---------- Materialer ----------
def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4) for v in c] + [1.0]


MATS = {}
for name, hexc, rough in [
    ('Uniform', '#5b6b44', 0.9), ('UniformB', '#47552f', 0.9), ('UniformC', '#76825a', 0.9),
    ('Vest', '#3f4a34', 0.85), ('Gear', '#343d2b', 0.85), ('Helmet', '#4a5639', 0.7), ('Pack', '#454f38', 0.9),
    ('Accent', '#3d8bff', 0.6), ('Skin', '#c79a7a', 0.7), ('Boot', '#2b2622', 0.75), ('Sole', '#151312', 0.9),
    ('Glove', '#2e2f2c', 0.8), ('Gun', '#1d1e20', 0.45), ('GunFurniture', '#4a4436', 0.6), ('Glass', '#1a2430', 0.2),
    ('Strap', '#2a2d25', 0.9),
]:
    m = bpy.data.materials.new(name)
    try:
        m.use_nodes = True
    except Exception:
        pass
    bsdf = next((n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if m.node_tree else None
    if bsdf:
        bsdf.inputs['Base Color'].default_value = srgb(hexc)
        bsdf.inputs['Roughness'].default_value = rough
    m.diffuse_color = srgb(hexc)
    MATS[name] = m


# ---------- Geometri-hjælpere ----------
class Part:
    """Én stiv del. Alt bygges i modelkoordinater og flyttes til drejepunktet til sidst."""

    def __init__(self, name, pivot, parent=None):
        self.name, self.pivot, self.parent = name, P(*pivot), parent
        self.bm = bmesh.new()
        self.mats = []

    def _mi(self, mat):
        if mat not in self.mats:
            self.mats.append(mat)
        return self.mats.index(mat)

    def _finish(self, before, mat, smooth, camo=False):
        for f in self.bm.faces:
            if f in before:
                continue
            m = mat
            if camo and mat == 'Uniform':
                r = random.random()
                m = 'Uniform' if r < 0.58 else ('UniformB' if r < 0.84 else 'UniformC')
            f.material_index = self._mi(m)
            f.smooth = smooth

    def box(self, size, at, mat, rot=(0, 0, 0), bevel=0.008, camo=False):
        before = set(self.bm.faces)
        M = Matrix.LocRotScale(P(*at), Euler(rot, 'XYZ'), Vector((size[0], size[1], size[2])))
        r = bmesh.ops.create_cube(self.bm, size=1.0, matrix=M)
        if bevel:
            edges = list({e for v in r['verts'] for e in v.link_edges})
            bmesh.ops.bevel(self.bm, geom=edges, offset=min(bevel, min(size) * 0.3), segments=1, affect='EDGES', profile=0.5)
        self._finish(before, mat, False, camo)

    def limb(self, a, b, r0, r1, mat, rings=4, segs=10, camo=True, caps=True, squash=1.0):
        """Tilspidset rør fra a til b, delt i ringe så camouflagen kan falde i pletter."""
        before = set(self.bm.faces)
        A, B = P(*a), P(*b)
        axis = B - A
        q = axis.to_track_quat('Z', 'Y')
        for i in range(rings):
            t0, t1 = i / rings, (i + 1) / rings
            mid = A + axis * ((t0 + t1) / 2)
            M = Matrix.LocRotScale(mid, q, Vector((1, squash, 1)))
            bmesh.ops.create_cone(self.bm, cap_ends=caps and (i == 0 or i == rings - 1), cap_tris=False, segments=segs,
                                  radius1=r0 + (r1 - r0) * t0, radius2=r0 + (r1 - r0) * t1, depth=axis.length / rings, matrix=M)
        self._finish(before, mat, True, camo)

    def cyl(self, a, b, r, mat, segs=10, r2=None):
        before = set(self.bm.faces)
        A, B = P(*a), P(*b)
        axis = B - A
        M = Matrix.LocRotScale((A + B) / 2, axis.to_track_quat('Z', 'Y'), Vector((1, 1, 1)))
        bmesh.ops.create_cone(self.bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r, radius2=r if r2 is None else r2, depth=axis.length, matrix=M)
        self._finish(before, mat, True)

    def ball(self, at, r, mat, scale=(1, 1, 1), segs=12, rings=8, cut_below=None, camo=False):
        before = set(self.bm.faces)
        M = Matrix.LocRotScale(P(*at), None, Vector((scale[0], scale[1], scale[2])))
        res = bmesh.ops.create_uvsphere(self.bm, u_segments=segs, v_segments=rings, radius=r, matrix=M)
        if cut_below is not None:
            doomed = [v for v in res['verts'] if v.co.z < cut_below - 1e-5]
            bmesh.ops.delete(self.bm, geom=doomed, context='VERTS')
        self._finish(before, mat, True, camo)

    def build(self, objects):
        for v in self.bm.verts:
            v.co -= self.pivot
        mesh = bpy.data.meshes.new(self.name)
        self.bm.to_mesh(mesh)
        self.bm.free()
        for m in self.mats:
            mesh.materials.append(MATS[m])
        obj = bpy.data.objects.new(self.name, mesh)
        coll.objects.link(obj)
        if self.parent:
            obj.parent = objects[self.parent.name]
            obj.location = self.pivot - self.parent.pivot
        else:
            obj.location = self.pivot
        objects[self.name] = obj
        return obj


parts = []


def part(name, pivot, parent=None):
    p = Part(name, pivot, parent)
    parts.append(p)
    return p


# ---------- Hofte ----------
hips = part('hips', (0, 0, 0.95))
hips.box((0.34, 0.21, 0.20), (0, 0, 0.93), 'Uniform', bevel=0.03, camo=True)
hips.box((0.37, 0.235, 0.05), (0, 0, 1.025), 'Strap', bevel=0.006)                    # bælte
hips.box((0.05, 0.02, 0.04), (0, 0.12, 1.025), 'Gun', bevel=0.004)                    # spænde
hips.box((0.07, 0.06, 0.11), (0.19, 0.02, 0.965), 'Gear')                             # taske venstre hofte
hips.box((0.07, 0.06, 0.09), (0.17, -0.09, 0.97), 'Gear')                             # taske bag venstre
hips.box((0.16, 0.07, 0.12), (-0.02, -0.14, 0.955), 'Gear', bevel=0.02)               # affaldstaske bag
hips.box((0.045, 0.10, 0.16), (-0.195, 0.01, 0.93), 'Gun', bevel=0.01)                # pistolhylster
hips.box((0.03, 0.035, 0.07), (-0.2, 0.03, 1.02), 'Gun', bevel=0.006)                 # pistolgreb
hips.box((0.06, 0.05, 0.07), (-0.16, -0.10, 0.975), 'Gear')                           # førstehjælpstaske

# ---------- Ben ----------
for side, s in (('L', 1), ('R', -1)):
    x = 0.095 * s
    thigh = part('thigh_' + side, (x, 0, 0.90), hips)
    thigh.limb((x, 0, 0.92), (x, 0, 0.50), 0.092, 0.07, 'Uniform', rings=4, segs=10)
    thigh.box((0.035, 0.11, 0.14), (x + 0.085 * s, 0.0, 0.70), 'Uniform', bevel=0.012, camo=True)   # lårlomme
    thigh.box((0.04, 0.115, 0.03), (x + 0.086 * s, 0.0, 0.765), 'UniformB', bevel=0.008)            # lommeklap
    if side == 'R':
        thigh.box((0.20, 0.19, 0.025), (x, 0, 0.84), 'Strap', bevel=0.005)                          # lårrem til hylster

    shin = part('shin_' + side, (x, 0, 0.50), thigh)
    shin.ball((x, 0, 0.50), 0.074, 'Uniform', camo=True)                                            # knæ
    shin.limb((x, 0, 0.50), (x, 0, 0.17), 0.07, 0.054, 'Uniform', rings=3, segs=10)
    shin.ball((x, 0.055, 0.495), 0.06, 'Vest', scale=(1.0, 0.55, 1.15))                             # knæbeskytter
    shin.box((0.16, 0.15, 0.02), (x, 0.0, 0.445), 'Strap', bevel=0.004)                             # rem
    shin.limb((x, 0, 0.24), (x, 0, 0.06), 0.064, 0.068, 'Boot', rings=1, camo=False)                # støvleskaft
    shin.box((0.105, 0.25, 0.085), (x, 0.055, 0.065), 'Boot', bevel=0.03)                           # fod
    shin.box((0.11, 0.26, 0.03), (x, 0.055, 0.015), 'Sole', bevel=0.008)                            # sål
    shin.box((0.07, 0.02, 0.07), (x, 0.085, 0.13), 'Strap', bevel=0.004)                            # snørebånd

# ---------- Overkrop ----------
torso = part('torso', (0, 0, 1.05), hips)
torso.box((0.33, 0.20, 0.20), (0, 0, 1.13), 'Uniform', bevel=0.04, camo=True)                       # mave
torso.box((0.39, 0.225, 0.28), (0, 0, 1.33), 'Uniform', bevel=0.05, camo=True)                      # bryst
torso.limb((0, 0, 1.44), (0, 0, 1.54), 0.058, 0.05, 'Skin', rings=1, camo=False)                    # hals
torso.limb((0, 0, 1.455), (0, 0, 1.50), 0.075, 0.066, 'UniformB', rings=1, camo=False)              # krave
# pladevest
torso.box((0.31, 0.06, 0.31), (0, 0.105, 1.30), 'Vest', bevel=0.025)
torso.box((0.31, 0.06, 0.33), (0, -0.105, 1.31), 'Vest', bevel=0.025)
torso.box((0.405, 0.21, 0.13), (0, 0, 1.19), 'Vest', bevel=0.02)                                    # sidebånd
for s in (1, -1):
    torso.box((0.07, 0.24, 0.035), (0.115 * s, 0, 1.475), 'Vest', bevel=0.012)                      # skulderremme
    torso.box((0.085, 0.06, 0.07), (0.115 * s, 0.10, 1.445), 'Vest', bevel=0.012)
# magasintasker foran
for i, x in enumerate((-0.095, 0.0, 0.095)):
    torso.box((0.078, 0.05, 0.135), (x, 0.155, 1.205), 'Gear', bevel=0.01)
    torso.box((0.05, 0.03, 0.045), (x, 0.155, 1.285), 'Gun', bevel=0.006)                           # magasinbunde
    torso.box((0.08, 0.052, 0.02), (x, 0.157, 1.245), 'Strap', bevel=0.004)
torso.box((0.10, 0.04, 0.075), (0.085, 0.145, 1.385), 'Gear', bevel=0.01)                           # admin-lomme
torso.box((0.055, 0.05, 0.10), (-0.105, 0.145, 1.375), 'Gun', bevel=0.01)                           # radio
torso.cyl((-0.105, 0.145, 1.42), (-0.105, 0.135, 1.62), 0.005, 'Gun', segs=5)                       # antenne
torso.box((0.07, 0.035, 0.035), (0.03, 0.14, 1.435), 'Accent', bevel=0.004)                         # mærke på brystet
torso.cyl((0.14, 0.13, 1.19), (0.14, 0.17, 1.19), 0.028, 'Gear', segs=8)                            # granat
torso.cyl((-0.15, 0.13, 1.19), (-0.15, 0.17, 1.19), 0.028, 'Gear', segs=8)
# rygsæk
torso.box((0.29, 0.15, 0.36), (0, -0.215, 1.30), 'Pack', bevel=0.04)
torso.box((0.30, 0.165, 0.07), (0, -0.215, 1.475), 'Accent', bevel=0.02)                            # topklap i holdfarve
torso.box((0.21, 0.05, 0.16), (0, -0.305, 1.24), 'Pack', bevel=0.02)                                # frontlomme
torso.box((0.06, 0.11, 0.18), (0.17, -0.21, 1.24), 'Pack', bevel=0.02)                              # sidelommer
torso.box((0.06, 0.11, 0.18), (-0.17, -0.21, 1.24), 'Pack', bevel=0.02)
torso.cyl((-0.16, -0.215, 1.545), (0.16, -0.215, 1.545), 0.05, 'UniformB', segs=10)                 # liggeunderlag
for x in (-0.09, 0.09):
    torso.box((0.025, 0.115, 0.115), (x, -0.215, 1.545), 'Strap', bevel=0.004)
torso.cyl((0.175, -0.22, 1.36), (0.175, -0.22, 1.50), 0.032, 'Gear', segs=8)                        # feltflaske

# ---------- Hoved ----------
head = part('head', (0, 0, 1.52), torso)
head.ball((0, 0.005, 1.635), 0.103, 'Skin', scale=(0.95, 1.05, 1.12))
head.box((0.028, 0.03, 0.04), (0, 0.108, 1.625), 'Skin', bevel=0.01)                                # næse
head.box((0.10, 0.02, 0.02), (0, 0.10, 1.585), 'Skin', bevel=0.006)                                 # hage/mund
head.limb((0, 0, 1.52), (0, 0, 1.585), 0.07, 0.085, 'UniformB', rings=1, camo=False, caps=False)    # halsedisse
# hjelm
head.ball((0, -0.005, 1.665), 0.128, 'Helmet', scale=(1.0, 1.1, 0.98), segs=14, rings=10, cut_below=1.652)
head.limb((0, -0.005, 1.648), (0, -0.005, 1.668), 0.131, 0.132, 'Helmet', rings=1, segs=14, camo=False, caps=False, squash=1.1)
head.limb((0, -0.005, 1.668), (0, -0.005, 1.69), 0.1325, 0.1305, 'Accent', rings=1, segs=14, camo=False, caps=False, squash=1.1)   # bånd i holdfarve
head.box((0.05, 0.035, 0.05), (0, 0.135, 1.715), 'Gun', bevel=0.008)                                # beslag til natbriller
head.box((0.17, 0.045, 0.055), (0, 0.118, 1.762), 'Strap', bevel=0.015, rot=(radians(-28), 0, 0))   # briller skubbet op
head.box((0.14, 0.02, 0.038), (0, 0.137, 1.772), 'Glass', bevel=0.008, rot=(radians(-28), 0, 0))
for s in (1, -1):
    head.cyl((0.105 * s, 0.0, 1.63), (0.135 * s, 0.0, 1.63), 0.042, 'Gun', segs=10)                 # høreværn
    head.box((0.02, 0.10, 0.02), (0.132 * s, -0.02, 1.70), 'Gun', bevel=0.004)                      # skinner
    head.box((0.012, 0.02, 0.09), (0.098 * s, 0.045, 1.60), 'Strap', bevel=0.003)                   # hagerem
head.cyl((-0.11, 0.02, 1.62), (-0.06, 0.105, 1.59), 0.006, 'Gun', segs=5)                           # mikrofon
head.box((0.06, 0.06, 0.012), (0, -0.02, 1.792), 'Accent', bevel=0.003)                             # mærke oven på hjelmen

# ---------- Arme ----------
for side, s in (('L', 1), ('R', -1)):
    x = 0.215 * s
    upper = part('upperarm_' + side, (x, 0, 1.43), torso)
    upper.ball((x, 0, 1.43), 0.078, 'Uniform', camo=True)                                           # skulder
    upper.limb((x, 0, 1.43), (x, 0, 1.14), 0.062, 0.052, 'Uniform', rings=3, segs=10)
    upper.box((0.02, 0.075, 0.075), (x + 0.058 * s, 0, 1.345), 'Accent', bevel=0.004)               # ærmemærke
    upper.box((0.025, 0.09, 0.10), (x + 0.052 * s, 0, 1.335), 'UniformB', bevel=0.008)              # ærmelomme

    fore = part('forearm_' + side, (x, 0, 1.14), upper)
    fore.ball((x, 0, 1.14), 0.055, 'Uniform', camo=True)                                            # albue
    fore.ball((x, -0.045, 1.14), 0.045, 'Vest', scale=(1.0, 0.55, 1.2))                             # albuebeskytter
    fore.limb((x, 0, 1.14), (x, 0, 0.90), 0.052, 0.042, 'Uniform', rings=3, segs=10)
    fore.limb((x, 0, 0.93), (x, 0, 0.895), 0.047, 0.046, 'Glove', rings=1, camo=False)              # manchet
    fore.box((0.075, 0.095, 0.10), (x, 0.005, 0.855), 'Glove', bevel=0.025)                         # hånd
    fore.box((0.03, 0.04, 0.05), (x - 0.045 * s, 0.03, 0.87), 'Glove', bevel=0.01)                  # tommel
    if side == 'L':
        fore.box((0.06, 0.012, 0.045), (x, 0.05, 0.99), 'Gun', bevel=0.004)                         # ur/GPS

# ---------- Riffel (peger fremad, origo ved pistolgrebet) ----------
G = (0.0, 0.0, 1.20)   # midlertidig placering; spillet flytter riflen hver frame
rifle = part('rifle', G, torso)


def R(x, f, u):
    return (G[0] + x, G[1] + f, G[2] + u)


rifle.box((0.046, 0.25, 0.075), R(0, 0.06, 0.035), 'Gun', bevel=0.008)                              # låsestol
rifle.box((0.036, 0.05, 0.10), R(0, -0.02, -0.055), 'GunFurniture', bevel=0.012, rot=(radians(-14), 0, 0))  # pistolgreb
rifle.box((0.03, 0.065, 0.17), R(0, 0.10, -0.085), 'Gun', bevel=0.008, rot=(radians(12), 0, 0))     # magasin
rifle.box((0.052, 0.24, 0.058), R(0, 0.305, 0.04), 'GunFurniture', bevel=0.012)                     # håndskærm
for f in (0.22, 0.27, 0.32, 0.37):
    rifle.box((0.056, 0.012, 0.03), R(0, f, 0.04), 'Gun', bevel=0.0)                                # køleriller
rifle.cyl(R(0, 0.42, 0.045), R(0, 0.56, 0.045), 0.011, 'Gun', segs=8)                               # løb
rifle.cyl(R(0, 0.56, 0.045), R(0, 0.62, 0.045), 0.017, 'Gun', segs=8)                               # mundingsbremse
rifle.box((0.014, 0.014, 0.05), R(0, 0.40, 0.085), 'Gun', bevel=0.0)                                # forreste sigte
rifle.box((0.03, 0.22, 0.045), R(0, -0.19, 0.04), 'Gun', bevel=0.008)                               # kolberør
rifle.box((0.042, 0.13, 0.085), R(0, -0.25, 0.025), 'GunFurniture', bevel=0.012)                    # kolbe
rifle.box((0.046, 0.025, 0.115), R(0, -0.325, 0.02), 'Sole', bevel=0.008)                           # kolbekappe
rifle.box((0.03, 0.26, 0.014), R(0, 0.08, 0.08), 'Gun', bevel=0.0)                                  # skinne
rifle.cyl(R(0, 0.02, 0.12), R(0, 0.13, 0.12), 0.024, 'Gun', segs=10)                                # kikkertsigte
rifle.cyl(R(0, 0.13, 0.12), R(0, 0.135, 0.12), 0.02, 'Glass', segs=10)
rifle.box((0.02, 0.03, 0.03), R(0, 0.045, 0.095), 'Gun', bevel=0.0)
rifle.box((0.02, 0.03, 0.03), R(0, 0.105, 0.095), 'Gun', bevel=0.0)
rifle.box((0.03, 0.035, 0.085), R(0, 0.27, -0.03), 'GunFurniture', bevel=0.01)                      # forgreb
rifle.box((0.03, 0.06, 0.03), R(0.04, 0.34, 0.045), 'Gun', bevel=0.006)                             # lygte

# ---------- Maskingevær (samme greb som riflen, så hænderne passer) ----------
mg = part('weapon_mg', G, torso)
mg.box((0.06, 0.36, 0.085), R(0, 0.10, 0.04), 'Gun', bevel=0.008)                                    # låsestol
mg.box((0.066, 0.17, 0.03), R(0, 0.11, 0.097), 'Gun', bevel=0.006)                                   # dæksel
mg.box((0.036, 0.05, 0.10), R(0, -0.02, -0.055), 'GunFurniture', bevel=0.012, rot=(radians(-14), 0, 0))  # pistolgreb
mg.box((0.075, 0.14, 0.12), R(0.068, 0.12, -0.03), 'Gear', bevel=0.012)                              # ammunitionskasse
mg.box((0.03, 0.05, 0.03), R(0.035, 0.12, 0.05), 'GunFurniture', bevel=0.004)                        # bælte op til våbnet
mg.cyl(R(0, 0.28, 0.05), R(0, 0.56, 0.05), 0.021, 'Gun', segs=10)                                    # løbskappe
for f in (0.32, 0.38, 0.44, 0.50):
    mg.box((0.05, 0.014, 0.05), R(0, f, 0.05), 'GunFurniture', bevel=0.0)                            # køleribber
mg.cyl(R(0, 0.56, 0.05), R(0, 0.78, 0.05), 0.013, 'Gun', segs=8)                                     # løb
mg.cyl(R(0, 0.78, 0.05), R(0, 0.84, 0.05), 0.02, 'Gun', segs=8)                                      # flammeskjuler
mg.cyl(R(0, 0.28, 0.012), R(0, 0.58, 0.012), 0.009, 'Gun', segs=6)                                   # gasrør
mg.box((0.014, 0.13, 0.014), R(0, 0.30, 0.125), 'Gun', bevel=0.0)                                    # bærehåndtag
mg.box((0.014, 0.014, 0.04), R(0, 0.245, 0.105), 'Gun', bevel=0.0)
mg.box((0.014, 0.014, 0.04), R(0, 0.355, 0.105), 'Gun', bevel=0.0)
mg.cyl(R(0, 0.58, 0.03), R(0.10, 0.63, -0.21), 0.008, 'GunFurniture', segs=5)                        # støtteben
mg.cyl(R(0, 0.58, 0.03), R(-0.10, 0.63, -0.21), 0.008, 'GunFurniture', segs=5)
mg.box((0.04, 0.23, 0.09), R(0, -0.21, 0.025), 'GunFurniture', bevel=0.014)                          # kolbe
mg.box((0.046, 0.025, 0.12), R(0, -0.335, 0.02), 'Sole', bevel=0.008)
mg.box((0.014, 0.014, 0.045), R(0, 0.24, 0.135), 'Gun', bevel=0.0)                                   # sigte

# ---------- Finskytteriffel ----------
sn = part('weapon_sniper', G, torso)
sn.box((0.046, 0.36, 0.062), R(0, 0.11, 0.025), 'GunFurniture', bevel=0.012)                          # skæfte
sn.box((0.036, 0.05, 0.10), R(0, -0.02, -0.055), 'GunFurniture', bevel=0.012, rot=(radians(-14), 0, 0))  # pistolgreb
sn.box((0.042, 0.27, 0.085), R(0, -0.20, 0.012), 'GunFurniture', bevel=0.014)                         # kolbe
sn.box((0.036, 0.13, 0.03), R(0, -0.17, 0.068), 'Gear', bevel=0.008)                                  # kindstøtte
sn.box((0.046, 0.025, 0.12), R(0, -0.345, 0.01), 'Sole', bevel=0.008)                                 # kolbekappe
sn.box((0.03, 0.06, 0.07), R(0, 0.09, -0.04), 'Gun', bevel=0.008)                                     # magasin
sn.cyl(R(0, 0.02, 0.06), R(0, 0.30, 0.06), 0.018, 'Gun', segs=8)                                      # låsestol
sn.cyl(R(-0.02, 0.05, 0.065), R(-0.065, 0.045, 0.045), 0.007, 'Gun', segs=5)                          # bundstykkehåndtag
sn.cyl(R(0, 0.30, 0.06), R(0, 0.82, 0.06), 0.012, 'Gun', segs=8)                                      # løb
sn.cyl(R(0, 0.82, 0.06), R(0, 1.00, 0.06), 0.023, 'Gun', segs=10)                                     # lyddæmper
sn.cyl(R(0, -0.01, 0.135), R(0, 0.22, 0.135), 0.02, 'Gun', segs=10)                                   # kikkert
sn.cyl(R(0, 0.20, 0.135), R(0, 0.275, 0.135), 0.031, 'Gun', segs=10, r2=0.033)                        # objektiv
sn.cyl(R(0, -0.055, 0.135), R(0, -0.01, 0.135), 0.026, 'Gun', segs=10)                                # okular
sn.cyl(R(0, 0.275, 0.135), R(0, 0.28, 0.135), 0.029, 'Glass', segs=10)
sn.cyl(R(0, 0.10, 0.155), R(0, 0.10, 0.185), 0.012, 'Gun', segs=6)                                    # justeringstårn
sn.box((0.022, 0.03, 0.05), R(0, 0.04, 0.10), 'Gun', bevel=0.0)                                       # montager
sn.box((0.022, 0.03, 0.05), R(0, 0.17, 0.10), 'Gun', bevel=0.0)
sn.cyl(R(0.02, 0.30, 0.02), R(0.03, 0.52, 0.005), 0.007, 'Gun', segs=5)                               # støtteben, slået op
sn.cyl(R(-0.02, 0.30, 0.02), R(-0.03, 0.52, 0.005), 0.007, 'Gun', segs=5)

# ---------- Byg objekter ----------
objects = {}
for p in parts:
    p.build(objects)

# Punkter hvor hænderne griber om riflen (læses af spillet)
for name, at in (('anchor_grip', (0, -0.02, -0.06)), ('anchor_guard', (0, 0.21, -0.04)), ('anchor_muzzle', (0, 0.62, 0.045))):
    e = bpy.data.objects.new(name, None)
    e.empty_display_size = 0.03
    coll.objects.link(e)
    e.parent = objects['rifle']
    e.location = P(*at)

tris = 0
for o in objects.values():
    o.data.calc_loop_triangles()
    tris += len(o.data.loop_triangles)
print('SOLDIER parts', len(objects), 'triangles', tris)

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT_DIR, 'soldier.blend'))

kw = dict(filepath=os.path.join(OUT_DIR, 'soldier.glb'), export_format='GLB', export_apply=True, export_yup=True,
          export_animations=False, export_normals=True, export_texcoords=False)
try:
    bpy.ops.export_scene.gltf(**kw)
except TypeError as e:
    print('SOLDIER export retry:', e)
    bpy.ops.export_scene.gltf(filepath=kw['filepath'], export_format='GLB')
print('SOLDIER exported', kw['filepath'])
