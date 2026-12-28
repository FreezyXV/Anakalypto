"""Atlas 149 instrument pack. Three front-facing aviation dials, for comparing pressure instruments.
Run blender --background --factory-startup --python scripts/atlas/instruments.py
then node scripts/atlas/export-instruments.mjs.
"""
from math import acos, cos, sin, tan, radians, pi
from pathlib import Path
import bpy
from mathutils import Vector

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 10
scene.cycles.use_denoising = True
scene.render.resolution_x = 660
scene.render.resolution_y = 660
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

def text(value,x,y,size):
    bpy.ops.object.text_add(location=(x,y,.61))
    obj = bpy.context.object
    obj.data.body=value
    obj.data.align_x='CENTER'
    obj.data.align_y='CENTER'
    obj.data.size=size
    obj.data.extrude=.01
    obj.data.materials.append(ivory)

def hand(a,length,w):
    box(sin(a)*(length-1)/2,cos(a)*(length-1)/2,.91,length+1,w,.09,ivory,pi/2-a,.04)

for name,number,unit in [('anemo',12,'kt'),('alti',10,'ft'),('vario',8,'100 ft/min')]:
    existing=set(scene.objects)
    box(0,0,-.24,12.76,12.76,.86,ink,0,.54)
    for x in [-5.47,5.47]:
        for y in [-5.47,5.47]:
            finish(cylinder(.442,.15,.23,x,y),nickel,.06)
            box(x,y,.31,.68,.115,.025,ink,x+y,.018)
    for radius,z,material in [(6.16,.19,graphite),(5.97,.25,nickel),(5.76,.31,ink),(5.38,.36,steel),(5.31,.41,face)]:
        finish(cylinder(radius,.16,z),material,.055)
    for i in range(number*5):
        a=2*pi*i/(number*5)
        if name=='vario':a-=pi/2
        long=i%5==0
        box(4.79*sin(a),4.79*cos(a),.54,.085 if long else .045,.7 if long else .36,.045,ivory,-a)
        if long:
            value=i//5
            if name=='anemo':value*=20
            if name=='vario':value=min(value,8-value)*5
            text(str(value),3.93*sin(a),3.93*cos(a),.72)
        if name=='anemo' and 13<=i<=41:
            box(5.1*sin(a),5.1*cos(a),.583,.17,.22,.07,green,-a)
    text(unit,0,-1.7,.64)
    if name=='alti':
        hand(1.56,4.52,.14)
        hand(4.56,2.82,.34)
    else:
        hand(2.56 if name=='anemo' else -pi/2,4.67,.17)
    finish(cylinder(.44,.19,1.05),graphite,.057)
    finish(cylinder(.18,.13,1.18),nickel,.04)
    scene.render.filepath=str(Path(__file__).parent/(name+".png"))
    bpy.ops.render.render(write_still=True)
    for obj in set(scene.objects)-existing:
        bpy.data.objects.remove(obj,do_unlink=True)
