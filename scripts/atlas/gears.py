"""Orthographic transparent sprites for the interactive gear train.
Run blender --background --factory-startup --python scripts/atlas/gears.py,
then node scripts/atlas/export-gears.mjs from the repository root.
"""
from math import acos, cos, sin, tan, radians, pi
from pathlib import Path
import bpy
from mathutils import Vector

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 24
scene.cycles.use_denoising = True
scene.render.resolution_x = scene.render.resolution_y = 768
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
# Alternating studio reflectors leave the polished chamfers legible from above.
world = scene.world.node_tree
reflection = world.nodes.new('ShaderNodeTexCoord')
split = world.nodes.new('ShaderNodeSeparateXYZ')
ramp = world.nodes.new('ShaderNodeValToRGB')
world.links.new(reflection.outputs['Normal'],split.inputs[0])
world.links.new(split.outputs['X'],ramp.inputs['Fac'])
world.links.new(ramp.outputs['Color'],world.nodes.get('Background').inputs['Color'])
stops = ramp.color_ramp.elements
stops[0].color=(.02,.025,.04,1)
stops[1].color=(.08,.12,.17,1)
for t, level in [(.15,.03),(.22,2),(.32,1.8),(.39,.025),(.7,.02),(.75,2.4),(.85,.09)]:
    stops.new(t).color=(level,level,level,1)
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete()
bpy.ops.object.camera_add(location=(0,0,35))
scene.camera = bpy.context.object
scene.camera.data.type = 'ORTHO'

def light(location, power, size, tint):
    bpy.ops.object.light_add(type="AREA", location=location)
    lamp = bpy.context.object
    lamp.rotation_euler = (-Vector(location)).to_track_quat('-Z','Y').to_euler()
    lamp.data.energy = power
    lamp.data.shape = 'RECTANGLE'
    lamp.data.size = size
    lamp.data.size_y = 3
    lamp.data.color = tint

light((-9,9,13),850,18,(1,.96,.89))
light((10,-4,9),520,12,(.78,.9,1))
light((0,4,20),150,8,(1,1,1))

def alloy(name, color, roughness):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    nodes = material.node_tree.nodes
    surface = nodes.get("Principled BSDF")
    surface.inputs["Base Color"].default_value = (*color,1)
    surface.inputs["Metallic"].default_value = .83
    surface.inputs["Roughness"].default_value = roughness
    noise = nodes.new("ShaderNodeTexNoise")
    noise.inputs['Scale'].default_value = 240
    noise.inputs['Detail'].default_value = 2
    bump = nodes.new("ShaderNodeBump")
    bump.inputs['Strength'].default_value = .18
    bump.inputs['Distance'].default_value = .012
    links = material.node_tree.links
    links.new(noise.outputs['Fac'],bump.inputs['Height'])
    links.new(bump.outputs['Normal'],surface.inputs['Normal'])
    return material

def profile(teeth):
    # Unit module, involute above the base circle and a short root transition.
    pitch = teeth / 2
    pressure = radians(25)
    base = pitch*cos(pressure)
    half = pi/(2*teeth) - .002
    def flank(r):
        a = acos(base/r)
        return half + tan(pressure)-pressure - (tan(a)-a)
    samples = [base+(pitch+1-base)*j/14 for j in range(15)]
    for i in range(teeth):
        centre = i*2*pi/teeth
        for sign in (-1,1):
            edge = [(pitch-1.18,flank(base)+.022)] + [(r,flank(r)) for r in samples]
            for radius, offset in edge if sign<0 else reversed(edge):
                a = centre + sign*offset
                yield (radius*cos(a),radius*sin(a))

def cylinder(radius,depth,z,x=0,y=0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=radius, depth=depth, location=(x,y,z))
    return bpy.context.object

def bore(part, radius, x=0, y=0):
    cutter = cylinder(radius,6,0,x,y)
    mod = part.modifiers.new('Bore','BOOLEAN')
    mod.operation = 'DIFFERENCE'
    mod.object = cutter
    bpy.context.view_layer.objects.active = part
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.data.objects.remove(cutter,do_unlink=True)

def finish(part,metal,width):
    part.data.materials.clear()
    part.data.materials.append(metal)
    for polygon in part.data.polygons:
        polygon.material_index=0
    mod = part.modifiers.new('Chamfer','BEVEL')
    mod.use_clamp_overlap = True
    mod.width = width
    mod.segments = 4
    mod.angle_limit = radians(28)
    mod.harden_normals = True
    part.modifiers.new('Face normals','WEIGHTED_NORMAL')

steel = alloy('Steel',(.39,.46,.54),.2)
brass = alloy('Brass',(.83,.46,.17),.2)
graphite = alloy('Graphite',(.026,.033,.044),.27)
nickel = alloy('Nickel',(.71,.74,.77),.19)

# Turned faces and a six-bolt mounting flange. Preserve the pitch and contact geometry.
def flange(teeth,metal):
    radius = 2.19 if teeth == 12 else 3.08
    disc = cylinder(radius,.32,.94)
    bore(disc,1.05)
    finish(disc,metal,.08)
    for i in range(6):
        a = i*pi/3
        x,y = (radius-.31)*cos(a),(radius-.31)*sin(a)
        washer = cylinder(.246,.07,1.12,x,y)
        finish(washer,graphite,.024)
        bpy.ops.mesh.primitive_cylinder_add(vertices=6,radius=.192,depth=.17,location=(x,y,1.22))
        finish(bpy.context.object,nickel,.034)
    for r in [1.12,1.23,radius-.6,radius-.55,radius-.05,teeth/2-1.42,teeth/2-1.61]:
        bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=.025,major_segments=160,minor_segments=12,location=(0,0,1.14 if r<radius else .8))
        bpy.context.object.data.materials.append(graphite if r<radius else nickel)

for teeth, metal in [(12,brass),(18,steel)]:
    existing = set(scene.objects)
    outline = list(profile(teeth))
    n = len(outline)
    mesh = bpy.data.meshes.new("Profile")
    faces = [list(reversed(range(n))),list(range(n,n*2))]
    for i in range(n):
        j = (i+1)%n
        faces.append((i,j,n+j,n+i))
    mesh.from_pydata([(x,y,z) for z in (-.8,.8) for x,y in outline],[],faces)
    wheel = bpy.data.objects.new('Wheel',mesh)
    scene.collection.objects.link(wheel)
    bore(wheel,1.05)
    for i in range(6):
        a = (i+.5)*pi/3
        r = 3.27 if teeth==12 else 5.2
        bore(wheel,.84 if teeth==12 else 1.64,r*cos(a),r*sin(a))
    finish(wheel,metal,.09)
    flange(teeth,metal)
    hub = cylinder(1.50 if teeth==12 else 2.08,.65,1.11)
    bore(hub,1.05)
    finish(hub,nickel,.12)
    # Counterbores on the lightening holes catch the light even at phone scale.
    for i in range(6):
        a = (i+.5)*pi/3
        r = 3.27 if teeth==12 else 5.2
        for offset,material in ((.04,graphite),(.125,nickel)):
            bpy.ops.mesh.primitive_torus_add(
                major_radius=(.84 if teeth==12 else 1.64)+offset,
                minor_radius=.048,major_segments=96,minor_segments=12,
                location=(r*cos(a),r*sin(a),.8))
            bpy.context.object.data.materials.append(material)
    rings=[]
    for radius in (1.29,teeth/2-1.55,teeth/2-1.68):
        bpy.ops.mesh.primitive_torus_add(major_radius=radius,minor_radius=.037,major_segments=160,minor_segments=12,location=(0,0,1.43 if radius<2 else .8))
        ring=bpy.context.object
        ring.data.materials.append(steel if teeth==12 else brass)
        rings.append(ring)
    scene.camera.data.ortho_scale = teeth+3
    scene.render.filepath = str(Path(__file__).parent / f'gear-{teeth}.png')
    bpy.ops.render.render(write_still=True)
    for part in set(scene.objects)-existing:
        bpy.data.objects.remove(part,do_unlink=True)
