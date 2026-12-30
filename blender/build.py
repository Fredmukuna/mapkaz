# Rebuilds Mapalo's robotic arm work cell (same scripts as the Blender session) and animates a looping pick-and-place.
import bpy, bmesh, math
from mathutils import Matrix, Vector

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0,2,4)]
    return tuple(((x/12.92) if x <= 0.04045 else ((x+0.055)/1.055)**2.4) for x in c) + (1,)
def mat(name, hexc, metal=0.0, rough=0.45, emit=0.0, coat=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes.get("Principled BSDF")
    b.inputs["Base Color"].default_value = lin(hexc); b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    if coat: b.inputs["Coat Weight"].default_value = coat
    if emit:
        b.inputs["Emission Color"].default_value = lin(hexc); b.inputs["Emission Strength"].default_value = emit
    return m
CREAM = mat("Cream shell", "#FFFBFA", 0.0, 0.32, coat=0.4)
BRASS = mat("Brass", "#C9A46B", 1.0, 0.28)
DARK  = mat("Dark rubber", "#2A221E", 0.0, 0.65)
STEEL = mat("Dark steel", "#3B302A", 0.9, 0.35)
GLOW  = mat("Status light", "#FFC870", 0.0, 0.3, emit=6.0)

def newcol(n):
    c = bpy.data.collections.new(n); scene.collection.children.link(c); return c
ARM, CELL, ENV = newcol("Robot Arm"), newcol("Work cell"), newcol("Studio")
def finish(o, m, bevel, col, seg=3):
    o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    if bevel:
        bv = o.modifiers.new("Bevel", 'BEVEL'); bv.width = bevel; bv.segments = seg
        bv.limit_method = 'ANGLE'; bv.harden_normals = True
    col.objects.link(o); return o
def cyl(name, r, depth, loc=(0,0,0), axis='Z', m=CREAM, seg=64, bevel=0.01, parent=None, r2=None, col=ARM):
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=(r if r2 is None else r2), depth=depth)
    if axis == 'Y': bmesh.ops.rotate(bm, verts=bm.verts, matrix=Matrix.Rotation(math.pi/2, 3, 'X'))
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); o.parent = parent; o.location = loc
    return finish(o, m, bevel, col)
def box(name, size, loc=(0,0,0), m=BRASS, bevel=0.03, parent=None, col=ARM):
    me = bpy.data.meshes.new(name); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=Vector(size), verts=bm.verts); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); o.parent = parent; o.location = loc
    return finish(o, m, bevel, col, seg=4)
def torus(name, R, r, loc, m, parent=None, axis='Z'):
    me = bpy.data.meshes.new(name); bm = bmesh.new(); seg = 64; verts = []
    for i in range(seg):
        a = 2*math.pi*i/seg; ring = []
        for j in range(12):
            b = 2*math.pi*j/12
            ring.append(bm.verts.new(((R+r*math.cos(b))*math.cos(a), (R+r*math.cos(b))*math.sin(a), r*math.sin(b))))
        verts.append(ring)
    for i in range(seg):
        for j in range(12):
            bm.faces.new((verts[i][j], verts[(i+1)%seg][j], verts[(i+1)%seg][(j+1)%12], verts[i][(j+1)%12]))
    if axis == 'Y': bmesh.ops.rotate(bm, verts=bm.verts, matrix=Matrix.Rotation(math.pi/2, 3, 'X'))
    bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); o.parent = parent; o.location = loc
    return finish(o, m, 0, ARM)
def pivot(name, loc, parent=None, size=0.25, col=ARM):
    e = bpy.data.objects.new(name, None); e.empty_display_type = 'ARROWS'; e.empty_display_size = size
    e.parent = parent; e.location = loc; col.objects.link(e); return e

# ---------- arm ----------
root = pivot("Arm root", (0,0,0), size=0.5)
cyl("Base plate", 0.62, 0.06, (0,0,0.03), m=STEEL, bevel=0.012, parent=root)
cyl("Base housing", 0.46, 0.16, (0,0,0.14), m=CREAM, bevel=0.03, parent=root, r2=0.42)
for i in range(12):
    a = 2*math.pi*i/12
    cyl(f"Base bolt {i+1:02d}", 0.022, 0.03, (0.55*math.cos(a), 0.55*math.sin(a), 0.07), m=BRASS, seg=16, bevel=0.004, parent=root)
torus("Base light ring", 0.43, 0.012, (0,0,0.215), GLOW, parent=root)
j1 = pivot("J1 waist", (0,0,0.22), root)
cyl("Turntable", 0.36, 0.14, (0,0,0.07), m=STEEL, bevel=0.015, parent=j1)
cyl("Waist housing", 0.33, 0.26, (0,0,0.27), m=CREAM, bevel=0.04, parent=j1, r2=0.27)
box("Shoulder yoke L", (0.36, 0.08, 0.5), (0, 0.23, 0.62), CREAM, 0.035, j1)
box("Shoulder yoke R", (0.36, 0.08, 0.5), (0,-0.23, 0.62), CREAM, 0.035, j1)
cyl("Shoulder motor", 0.15, 0.16, (0,-0.35,0.72), axis='Y', m=STEEL, bevel=0.02, parent=j1)
cyl("Shoulder motor cap", 0.12, 0.03, (0,-0.44,0.72), axis='Y', m=BRASS, bevel=0.008, parent=j1)
j2 = pivot("J2 shoulder", (0,0,0.72), j1)
cyl("Shoulder joint", 0.17, 0.38, (0,0,0), axis='Y', m=CREAM, bevel=0.025, parent=j2)
torus("Shoulder brass ring L", 0.17, 0.012, (0, 0.19, 0), BRASS, j2, axis='Y')
torus("Shoulder brass ring R", 0.17, 0.012, (0,-0.19, 0), BRASS, j2, axis='Y')
box("Upper arm", (0.24, 0.28, 1.05), (0,0,0.56), BRASS, 0.05, j2)
box("Upper arm cover", (0.26, 0.2, 0.62), (0,0,0.56), CREAM, 0.04, j2)
cyl("Counterweight", 0.13, 0.3, (0,0,-0.18), axis='Y', m=STEEL, bevel=0.02, parent=j2)
j3 = pivot("J3 elbow", (0,0,1.1), j2)
cyl("Elbow joint", 0.145, 0.36, (0,0,0), axis='Y', m=CREAM, bevel=0.022, parent=j3)
torus("Elbow brass ring L", 0.145, 0.01, (0, 0.18, 0), BRASS, j3, axis='Y')
torus("Elbow brass ring R", 0.145, 0.01, (0,-0.18, 0), BRASS, j3, axis='Y')
cyl("Elbow motor", 0.11, 0.24, (0,0,-0.2), m=CREAM, bevel=0.02, parent=j3)
box("Forearm", (0.18, 0.21, 0.82), (0,0,0.46), BRASS, 0.045, j3)
box("Forearm cover", (0.2, 0.15, 0.45), (0,0,0.46), CREAM, 0.035, j3)
j4 = pivot("J4 wrist roll", (0,0,0.9), j3, 0.18)
cyl("Wrist roll", 0.1, 0.16, (0,0,0.0), m=CREAM, bevel=0.015, parent=j4)
torus("Wrist light ring", 0.101, 0.008, (0,0,0.03), GLOW, j4)
j5 = pivot("J5 wrist pitch", (0,0,0.15), j4, 0.16)
cyl("Wrist pitch", 0.085, 0.22, (0,0,0), axis='Y', m=STEEL, bevel=0.015, parent=j5)
box("Wrist fork L", (0.12, 0.03, 0.18), (0, 0.12, -0.04), CREAM, 0.012, j5)
box("Wrist fork R", (0.12, 0.03, 0.18), (0,-0.12, -0.04), CREAM, 0.012, j5)
j6 = pivot("J6 tool flange", (0,0,0.12), j5, 0.14)
cyl("Tool neck", 0.055, 0.09, (0,0,-0.035), m=STEEL, seg=48, bevel=0.008, parent=j6)
cyl("Tool flange", 0.075, 0.04, (0,0,0.02), m=BRASS, bevel=0.008, parent=j6)
box("Gripper body", (0.24, 0.12, 0.1), (0,0,0.09), CREAM, 0.025, j6)
fl = pivot("Finger L", ( 0.07,0,0.14), j6, 0.08); fr = pivot("Finger R", (-0.07,0,0.14), j6, 0.08)
for f, s in ((fl, 1), (fr, -1)):
    box(f"{f.name} body", (0.035, 0.08, 0.2), (0,0,0.1), CREAM, 0.012, f)
    box(f"{f.name} pad", (0.012, 0.07, 0.12), (-0.022*s,0,0.13), DARK, 0.004, f)

# ---------- work cell ----------
TOP = 0.55; A = (1.30, -0.85); B = (0.95, 1.15)
box("Pick stand", (0.42, 0.42, TOP), (A[0], A[1], TOP/2), STEEL, 0.02, col=CELL)
box("Pick stand top", (0.44, 0.44, 0.03), (A[0], A[1], TOP-0.012), CREAM, 0.008, col=CELL)
box("Mount stand", (0.42, 0.42, TOP), (B[0], B[1], TOP/2), STEEL, 0.02, col=CELL)
box("Mount plate", (0.44, 0.44, 0.03), (B[0], B[1], TOP-0.012), CREAM, 0.008, col=CELL)
for i,(sx,sy) in enumerate([(1,1),(1,-1),(-1,1),(-1,-1)]):
    box(f"Guide post {i+1}", (0.03,0.03,0.08), (B[0]+0.068*sx, B[1]+0.068*sy, TOP+0.04), BRASS, 0.006, col=CELL)
cyl("Mount light", 0.02, 0.012, (B[0]+0.15, B[1]-0.15, TOP+0.006), GLOW, bevel=0.002, col=CELL)
part = pivot("Part", (A[0], A[1], TOP+0.06), size=0.08, col=CELL)
box("Part body", (0.1, 0.1, 0.12), (0,0,0), BRASS, 0.012, part, col=CELL)
box("Part cap", (0.104, 0.104, 0.03), (0,0,0.045), CREAM, 0.008, part, col=CELL)
box("Part band", (0.102, 0.102, 0.018), (0,0,-0.02), DARK, 0.003, part, col=CELL)
cyl("Part connector", 0.022, 0.02, (0,0,0.07), STEEL, seg=24, bevel=0.004, parent=part, col=CELL)

# ---------- studio ----------
me = bpy.data.meshes.new("Floor"); bm = bmesh.new()
bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=20); bm.to_mesh(me); bm.free()
floor = bpy.data.objects.new("Floor", me); ENV.objects.link(floor)
m = bpy.data.materials.new("Espresso floor"); m.use_nodes = True
nt = m.node_tree; N = nt.nodes; L = nt.links; bsdf = N["Principled BSDF"]; bsdf.inputs["Roughness"].default_value = 0.55
tc = N.new("ShaderNodeTexCoord"); mp = N.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (5,5,5)
sep = N.new("ShaderNodeSeparateXYZ")
L.new(tc.outputs["Object"], mp.inputs["Vector"]); L.new(mp.outputs["Vector"], sep.inputs["Vector"])
def line(axis):
    fr_ = N.new("ShaderNodeMath"); fr_.operation = 'PINGPONG'; fr_.inputs[1].default_value = 0.5
    L.new(sep.outputs[axis], fr_.inputs[0])
    st = N.new("ShaderNodeMath"); st.operation = 'LESS_THAN'; st.inputs[1].default_value = 0.012
    L.new(fr_.outputs[0], st.inputs[0]); return st
mx = N.new("ShaderNodeMath"); mx.operation = 'MAXIMUM'
L.new(line("X").outputs[0], mx.inputs[0]); L.new(line("Y").outputs[0], mx.inputs[1])
mix = N.new("ShaderNodeMix"); mix.data_type = 'RGBA'
mix.inputs["A"].default_value = lin("#1A1411"); mix.inputs["B"].default_value = lin("#271E17")
L.new(mx.outputs[0], mix.inputs["Factor"]); L.new(mix.outputs["Result"], bsdf.inputs["Base Color"])
floor.data.materials.append(m)
w = bpy.data.worlds.new("World"); scene.world = w; w.use_nodes = True
bg = w.node_tree.nodes.get("Background"); bg.inputs["Color"].default_value = lin("#1A1411"); bg.inputs["Strength"].default_value = 0.6
def area(name, loc, power, size, color="#FFF4E8"):
    ld = bpy.data.lights.new(name, 'AREA'); ld.energy = power; ld.size = size; ld.color = lin(color)[:3]
    o = bpy.data.objects.new(name, ld); o.location = loc; ENV.objects.link(o)
    d = Vector((0.6,0,1.1)) - Vector(loc); o.rotation_euler = d.to_track_quat('-Z','Y').to_euler(); return o
area("Key light", (3.2,-3.4,4.2), 900, 3.0); area("Rim light", (-2.8, 2.6, 3.6), 700, 2.0, "#FFE2B8"); area("Fill light", (-3.5,-3.0,1.5), 180, 4.0, "#F4ECFF")
target = bpy.data.objects.new("Camera target", None); target.location = (0.75, 0.15, 0.85); ENV.objects.link(target)
cd = bpy.data.cameras.new("Camera"); cd.lens = 50
cam = bpy.data.objects.new("Camera", cd); cam.location = (4.9, -5.3, 2.4); ENV.objects.link(cam)
tr = cam.constraints.new('TRACK_TO'); tr.target = target; tr.track_axis = 'TRACK_NEGATIVE_Z'; tr.up_axis = 'UP_Y'
cd.dof.use_dof = True; cd.dof.focus_object = target; cd.dof.aperture_fstop = 5.6
scene.camera = cam
scene.view_settings.view_transform = 'AgX'; scene.view_settings.look = 'AgX - Medium High Contrast'

# ---------- motion: A -> B, then B -> A (loops) ----------
L1, L2, SH_Z, TOOL = 1.10, 1.05, 0.94, 0.39
PZ = TOP + 0.06; OPEN0, OPEN, CLOSED = 0.07, 0.11, 0.077
HOME = [math.radians(28), math.radians(28), math.radians(78), math.radians(42), 0.0]
def ik(g):
    x, y, z = g; yaw = math.atan2(y, x); r = math.hypot(x, y)
    dr, dz = r, z + TOOL - SH_Z; d = math.hypot(dr, dz)
    t3 = math.acos(max(-1, min(1, (d*d - L1*L1 - L2*L2)/(2*L1*L2))))
    t2 = math.atan2(dr, dz) - math.atan2(L2*math.sin(t3), L1 + L2*math.cos(t3))
    return [yaw, t2, t3, math.pi - t2 - t3, yaw]
def apply(q, w_):
    j1.rotation_euler = (0,0,q[0]); j2.rotation_euler = (0,q[1],0); j3.rotation_euler = (0,q[2],0)
    j4.rotation_euler = (0,0,0); j5.rotation_euler = (0,q[3],0); j6.rotation_euler = (0,0,q[4])
    fl.location.x = w_; fr.location.x = -w_
def fang(q):
    apply(q, OPEN); bpy.context.view_layer.update()
    v = j6.matrix_world.to_3x3() @ Vector((1,0,0)); return math.atan2(v.y, v.x)
qa = ik((A[0],A[1],PZ)); a0 = fang(qa); qa[4] += 0.1; k = 1 if fang(qa) > a0 else -1
ROLL_OFF = -k*a0
def solve(g): q = ik(g); q[4] += ROLL_OFF; return q
ease = lambda t: t*t*(3-2*t); lerp = lambda a,b,t: a+(b-a)*t
def arc(p, q, t):
    ya, yb = math.atan2(p[1],p[0]), math.atan2(q[1],q[0]); ra, rb = math.hypot(p[0],p[1]), math.hypot(q[0],q[1])
    y, r = lerp(ya,yb,t), lerp(ra,rb,t); z = lerp(p[2],q[2],t) + 0.12*math.sin(math.pi*t)
    return (r*math.cos(y), r*math.sin(y), z)
UP = 0.38
def cycle(S, E, off):
    Su, Sd = (S[0],S[1],PZ+UP), (S[0],S[1],PZ+0.002); Eu, Ed = (E[0],E[1],PZ+UP), (E[0],E[1],PZ+0.002)
    return [
      (off+1,  off+12,  'jhold', HOME, HOME, OPEN0, OPEN0), (off+12, off+42, 'joint', HOME, solve(Su), OPEN0, OPEN),
      (off+42, off+62,  'line', Su, Sd, OPEN, OPEN),        (off+62, off+74, 'line', Sd, Sd, OPEN, CLOSED),
      (off+74, off+96,  'line', Sd, Su, CLOSED, CLOSED),    (off+96, off+146,'arc',  Su, Eu, CLOSED, CLOSED),
      (off+146,off+168, 'line', Eu, Ed, CLOSED, CLOSED),    (off+168,off+180,'line', Ed, Ed, CLOSED, OPEN),
      (off+180,off+200, 'line', Ed, Eu, OPEN, OPEN),        (off+200,off+232,'joint', solve(Eu), HOME, OPEN, OPEN0),
      (off+232,off+250, 'jhold', HOME, HOME, OPEN0, OPEN0),
    ], (off+74, off+168)
segA, carryA = cycle(A, B, 0); segB, carryB = cycle(B, A, 250); segs = segA + segB
def pose_at(f):
    for (s,e,kind,a,b,fa,fb) in segs:
        if s <= f <= e:
            t = ease((f-s)/max(1,e-s))
            w_ = fa if fa == fb else lerp(fa, fb, ease(min(1,(f-s)/max(1,(e-s)*0.7))))
            if kind in ('joint','jhold'): q = [lerp(a[i], b[i], t) for i in range(5)]
            elif kind == 'arc': q = solve(arc(a, b, t))
            else: q = solve(tuple(lerp(a[i], b[i], t) for i in range(3)))
            return q, w_
    return HOME, OPEN0
scene.frame_start, scene.frame_end = 1, 500; scene.render.fps = 24
part.location = (A[0], A[1], PZ); bpy.context.view_layer.update()
rest = part.matrix_world.copy(); offset = None
for f in range(1, 501):
    q, w_ = pose_at(f); apply(q, w_); bpy.context.view_layer.update()
    for o in (j1,j2,j3,j5,j6): o.keyframe_insert("rotation_euler", frame=f)
    for o in (fl, fr): o.keyframe_insert("location", index=0, frame=f)
    carrying = None
    for (g, r_) in (carryA, carryB):
        if g <= f <= r_: carrying = (g, r_)
    if carrying:
        if f == carrying[0]: offset = j6.matrix_world.inverted() @ part.matrix_world
        part.matrix_world = j6.matrix_world @ offset
        if f == carrying[1]:
            mm = part.matrix_world.copy(); loc = mm.translation.copy(); loc.z = PZ
            rest = Matrix.Translation(loc) @ mm.to_quaternion().to_matrix().to_4x4(); part.matrix_world = rest
    else:
        part.matrix_world = rest
    part.keyframe_insert("location", frame=f); part.keyframe_insert("rotation_euler", frame=f)
scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath="/home/claude/arm3d/robotic_arm.blend")
print("built", len(bpy.data.objects))
