"""Blender headless: four-stroke chamber cutaway, matched rotor and brake disc.
Place beside piston.py so that the lighting and alloys match the existing crank.
Run in Blender's background mode. The neutral assembly faces the orthographic camera.
"""
from pathlib import Path
from math import sin,cos,pi,radians
import bpy
from mathutils import Vector

rig=Path(__file__).with_name("piston.py").read_text()
rig=rig.replace('nodes.get("Principled BSDF")', 'next(n for n in nodes if n.type=="BSDF_PRINCIPLED")').replace('inputs["Base Color"]','inputs[0]')
prelude=rig[rig.index("scene = bpy.context.scene"):rig.index("def lateral")]
prelude=prelude.replace('material.node_tree.next(n for n in nodes','next(n for n in material.node_tree.nodes').replace('mat.node_tree.next(n for n in nodes','next(n for n in mat.node_tree.nodes')
exec(prelude[:prelude.index('ivory =')]+prelude[prelude.index('def box('):])
scene.cycles.samples=8
scene.render.image_settings.file_format="PNG"
scene.render.resolution_x=scene.render.resolution_y=740
for sign in (-1,1):
    x=4.4*sign
    box(x,0,0,1.35,11,.75,steel,0,.15)
    box(3.83*sign,0,.38,.16,10.8,.18,nickel)
    box(5.2*sign,0,.1,.31,11,.18,graphite)
    for i in range(-4,6):
        box(4.86*sign,i-.2,.4,1.69,.2,.29,steel,0,.055)
    for y in [-4,3.8]:
        finish(cylinder(.35,.25,.5,x,y),graphite,.055)
        bpy.ops.mesh.primitive_cylinder_add(vertices=6,radius=.239,depth=.34,location=(x,y,.54))
        finish(bpy.context.object,nickel,.038)
box(0,5.1,0,9.3,.8,.88,steel,0,.07)
for x in [-2,2]:
    box(x,5.28,.6,1.57,.96,.52,graphite)
export("chemise-atlas")
for m,name in [(steel,'rouet-froid'),(brass,'rouet-chaud')]:
    finish(cylinder(4.87,.4,0),graphite,.08)
    for r in [4.67,4.86,1.24]:ring(0,0,r,.24,nickel)
    for i in range(12):
        verts=[];faces=[]
        for j in range(24):
            t=j/23
            a=i*pi/6+t*t*.53
            r=1+3.62*t
            for z in [.21,1.6-1.11*t]:
                verts.append((r*cos(a),r*sin(a),z))
            if j:faces.append((j*2-2,j*2-1,j*2+1,j*2))
        mesh=bpy.data.meshes.new("Blade")
        mesh.from_pydata(verts,[],faces)
        ob=bpy.data.objects.new('Blade',mesh)
        scene.collection.objects.link(ob)
        ob.modifiers.new("Section","SOLIDIFY").thickness=.16
        finish(ob,m,.045)
    finish(cylinder(1.11,1.62,.8),m,.2)
    bpy.ops.mesh.primitive_cylinder_add(vertices=6,radius=.68,depth=.35,location=(0,0,1.72))
    finish(bpy.context.object,nickel,.07)
    finish(cylinder(.37,.45,1.73),graphite,.08)
    export(name)
finish(cylinder(5.4,.72,0),steel,.1)
for r in [3.2,3.24,3.38,4,4.1,4.8,5,5.25]:
    ring(0,0,r,.296,nickel)
finish(cylinder(3,.65,.56),graphite,.1)
finish(cylinder(2.4,.75,.6),steel,.14)
finish(cylinder(1.08,.1,1),graphite,.1)
for i in range(5):
    a=2*pi*i/5
    x,y=1.69*cos(a),1.69*sin(a)
    finish(cylinder(.325,.15,1,x,y),graphite,.05)
    ring(x,y,.33,1.01,nickel)
for i in range(48):
    a=pi*i/24
    for j in range(3):
        r=3.63+j*.66
        finish(cylinder(.094,.06,.36,r*cos(a+j*.046),r*sin(a+j*.046)),graphite,.025)
export('rotor-ventile')
