"""Top view of the rotor, rendered once and projected in the animated lesson.
Run blender --background --factory-startup --python scripts/atlas/rotor.py
then node scripts/atlas/export-gears.mjs.
"""
from math import acos, cos, sin, tan, radians, pi
from pathlib import Path
import bpy
from mathutils import Vector

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 24
scene.cycles.use_denoising = True
scene.render.resolution_x = 1600
scene.render.resolution_y = 144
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


scene.camera.data.ortho_scale = 32
blue = alloy("Blue composite",(.034,.079,.17),.29)

def bar(x,y,z,length,width,height,metal):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z))
    part=bpy.context.object
    part.dimensions=(length,width,height)
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    finish(part,metal,.038)

for side in [-1,1]:
    bar(8.61*side,0,0,12.86,.69,.14,blue)
    bar(8.64*side,side*.312,.061,12.8,.084,.085,nickel)
    for position in [14.03,14.68]:
        bar(position*side,0,.079,.215,.69,.022,brass)
    bar(1.47*side,0,.01,2.4,.475,.25,steel)
    for y in [-.27,.27]:
        bar(1.34*side,y,.165,1.52,.118,.10,nickel)
    for position in [1.01,2.14]:
        finish(cylinder(.349,.29,.137,side*position),graphite,.055)
        finish(cylinder(.24,.18,.295,side*position),nickel,.044)
        finish(cylinder(.114,.1,.414,side*position),brass,.019)

for radius,z,material in [(.94,.1,graphite),(.79,.3,nickel),(.53,.5,steel),(.265,.72,brass)]:
    finish(cylinder(radius,.22,z),material,.055)
for i in range(8):
    angle=i*pi/4
    finish(cylinder(.082,.14,.417,.64*cos(angle),.64*sin(angle)),graphite,.024)

scene.render.filepath = str(Path(__file__).parent / 'rotor.png')
bpy.ops.render.render(write_still=True)
