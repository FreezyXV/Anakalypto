"""Coaxial specimens and contact switch, orthographic Cycles render on alpha."""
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

scene.camera.data.ortho_scale=13
for name,core in [('fibre-verre',nickel),('cuivre-fil',brass)]:
    group=[]
    for r,start,end,m in [(1.74,-5.7,-1,graphite),(1.54,-1.2,.65,brass),(1.25,.4,2.1,steel),(.95,1.9,3.8,nickel),(.49,3.6,5.75,core)]:
        obj=cylinder(r,end-start,(end+start)/2)
        finish(obj,m,.045)
        group.append(obj)
        if r==1.54:
            for n in range(20):
                finish(cylinder(.073,1.76,-.22,1.53*cos(n*pi/10),1.53*sin(n*pi/10)),brass,.012)
    bpy.ops.object.empty_add(location=(0,0,0))
    parent=bpy.context.object
    for part in scene.objects:
        if part.type=='MESH':part.parent=parent
    parent.rotation_euler=(0,radians(66),radians(-14))
    export(name)
for state in ['rupture','contact']:
    box(0,-1.7,-.5,10,1.1,2.5,graphite,0,.2)
    for x in (-3.7,3.7):
        box(x,-.45,0,1.04,1.8,1.2,brass)
        finish(cylinder(.57,.4,1,x,0),nickel,.05)
        box(x,0,1.25,.7,.09,.04,graphite)
    angle=.41 if state=='rupture' else 0
    box(-3.7+3.7*cos(angle),3.7*sin(angle),.74,7.65,.39,.29,brass,angle)
    box(-3.7+6*cos(angle),6*sin(angle)+.68,.74,.5,1.48,.67,nickel)
    box(-3.7+6*cos(angle),6*sin(angle)+1.4,.74,2.07,.54,.88,graphite,0,.22)
    export('cle-'+state)
