"""Mechanical parts viewed along their axle for guided rotation in the Atlas player."""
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

# 300 by 100 channels, connecting rod and piston in separate views for planar kinematics.
scene.camera.data.ortho_scale=15
scene.render.resolution_x=1140
scene.render.resolution_y=480
for sign in [-1,1]:
    box(0,sign*1.52,0,10.5,.43,1,steel,0,.07)
    box(0,sign*1.3,.28,10.5,.1,.36,brass)
    box(sign*5.15,0,0,.51,3.98,1.48,graphite,0,.06)
    for n in [-1,1]:
        box(sign*5.15,n*1.13,.91,.26,.33,.2,brass)
        finish(cylinder(.073,.29,1.08,sign*5.15,n*1.13),nickel,.01)
    for pos in [-4.56,4.56]:
        box(pos,sign*1.66,.23,.47,1.19,.67,brass,0,.077)
        box(pos,sign*2.17,.23,.77,.13,.8,nickel)
box(0,0,-.8,10.4,2.77,.27,graphite)
export('a154-chemise')
box(0,0,0,1.05,2.48,1.12,steel,0,.057)
for v in [-.48,.48]:box(v,0,.13,.14,2.48,1.39,brass)
box(2.93,0,.56,5.98,.37,.45,nickel,0,.09)
finish(cylinder(.51,.4,.79,5.52,0),steel,.05)
export('a154-coulisse')
box(0,0,0,10.5,.47,.27,brass,0,.12)
box(0,0,.16,10.45,.17,.1,nickel)
for x in [-5.25,5.25]:
    for radius,z,m in [(.69,.17,graphite),(.59,.34,nickel),(.36,.43,brass),(.21,.57,steel)]:
        finish(cylinder(radius,.22,z,x),m,.05)
export('a154-bielle')
