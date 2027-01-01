"""Dialyser shell and erythrocyte, in the same studio as the fibre specimen."""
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

red=alloy('Haemoglobin',(.52,.018,.009),.39)
scene.camera.data.ortho_scale=2.3
verts=[]
faces=[]
for n in range(96):
    t=n*pi/48
    for i in range(48):
        a=i*pi/24
        r=0.5+.499*cos(a)
        verts.append((r*cos(t),r*sin(t)*.81+sin(a)*.1,sin(a)*(.13+.16*r)))
        faces.append((n*48+i,n*48+(i+1)%48,((n+1)%96)*48+(i+1)%48,((n+1)%96)*48+i))
mesh=bpy.data.meshes.new("Biconcave")
mesh.from_pydata(verts,[],faces)
mesh.materials.append(red)
scene.collection.objects.link(bpy.data.objects.new("Cell",mesh))
export("hematie")
scene.camera.data.ortho_scale=14
scene.render.resolution_x=1440
scene.render.resolution_y=650
for sign in [1,-1]:
    box(0,sign*1.1,0,13,.44,1.1,steel,0,.13)
    for i in range(-25,26):
        box(i*.246,sign*1.1,.57,.072,.16,.03,graphite,0,.01)
    for x in [-6.31,6.31]:
        box(x,sign*1.1,.63,.36,.83,.3,brass,0,.076)
export('paroi-filtre')
