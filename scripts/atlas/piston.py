"""Piston and connecting rod for the opposed-cylinder aircraft engine. Orthographic front views.
Run blender --background --factory-startup --python scripts/atlas/piston.py
then node scripts/atlas/export-piston.mjs.
"""
from math import acos, cos, sin, tan, radians, pi
from pathlib import Path
import bpy
from mathutils import Vector

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 10
scene.cycles.use_denoising = True
scene.render.resolution_x = 620
scene.render.resolution_y = 620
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



scene.camera.data.ortho_scale = 14
ivory = alloy('Printed ivory',(.93,.93,.87),.47)
ink = alloy('Anodised bezel',(.01,.014,.024),.6)
face = alloy('Dial',(.018,.021,.029),.71)
green = alloy('Operating range',(.055,.47,.23),.57)
ivory.node_tree.nodes.get("Principled BSDF").inputs['Metallic'].default_value=.06
face.node_tree.nodes.get("Principled BSDF").inputs['Metallic'].default_value=.08
red = alloy('Index',(.89,.15,.043),.43)

def box(x,y,z,w,h,depth,m,angle=0,bevel=.02):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
    obj=bpy.context.object
    obj.dimensions=(w,h,depth)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    obj.rotation_euler.z=angle
    finish(obj,m,bevel)


def ring(x,y,r,z,tone):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=.071,major_segments=128,minor_segments=16,location=(x,y,z))
    bpy.context.object.data.materials.append(tone)

# A 12-unit square makes the pin positions directly usable in SVG.
scene.camera.data.ortho_scale=12
def export(name):
    scene.render.filepath=str(Path(__file__).parent/(name+".png"))
    bpy.ops.render.render(write_still=True)
    for obj in list(scene.objects):
        if obj.type=='MESH':
            bpy.data.objects.remove(obj,do_unlink=True)

def lateral(radius,depth,y,metal):
    obj=cylinder(radius,depth,0,0,y)
    obj.rotation_euler.x=pi/2
    finish(obj,metal,.08)

lateral(3.12,4.0,1.15,steel)
lateral(3.09,1,-1.23,nickel)
for height in [1.50,2.1,2.7]:
    lateral(3.19,.25,height,graphite)
    lateral(3.22,.073,height+.05,nickel)
for x in [-2.64,2.64]:
    box(x,-2.14,0,.81,2.6,.87,steel,0,.14)
for radius,z,m in [(1.26,3.04,graphite),(1.06,3.23,nickel),(.76,3.39,steel),(.48,3.53,graphite)]:
    finish(cylinder(radius,.19,z),m,.055)
export('piston-alu')

box(0,0,0,1.63,9,.49,steel,0,.14)
box(0,0,.27,1.14,7,.16,graphite,0,.08)
box(0,0,.355,.78,6,.07,steel,0,.06)
for x in [-.73,.73]:
    box(x,0,.24,.21,7.77,.32,nickel,0,.06)
for y,r in [(4,1.22),(-4,1.75)]:
    finish(cylinder(r,.9,.09,0,y),steel,.13)
    for f,m in [(.94,graphite),(.73,brass),(.65,nickel)]:
        ring(0,y,r*f,.55,m)
    finish(cylinder(.58,.14,.56,0,y),graphite,.055)
    finish(cylinder(.415,.21,.6,0,y),nickel,.06)
export("bielle-usinee")
finish(cylinder(4.5,.9,0),steel,.16)
for r,m in [(4.31,nickel),(4.1,graphite),(3.75,brass),(2.3,graphite),(1.51,nickel)]:
    ring(0,0,r,.465,m)
for i in range(10):
    angle=i*pi/5
    x,y=3.12*cos(angle),3.12*sin(angle)
    finish(cylinder(.445,.21,.51,x,y),graphite,.06)
    bpy.ops.mesh.primitive_cylinder_add(vertices=6,radius=.333,depth=.2,location=(x,y,.61))
    finish(bpy.context.object,nickel,.04)
finish(cylinder(1.38,.35,.55),nickel,.15)
export("volant-inertie")
