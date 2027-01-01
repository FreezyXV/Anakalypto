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
for name,count,width,tone in [('aurore',3,.63,ivory if 'ivory' in globals() else nickel),('maree',3,1.24,brass),('francis',12,.89,steel),('moulin',4,1.28,brass),('roue-aubes',18,.58,brass),('induit',8,.55,nickel),('volant',6,.35,steel)]:
    if name in ['roue-aubes','volant','induit','francis']:
        ring(0,0,5.43,.04,tone)
        ring(0,0,5.24,.04,steel)
    if name=='induit':
        finish(cylinder(5.36,.3,-.24),graphite,.09)
    for n in range(count):
        a=n*2*pi/count
        if name in ['aurore','maree','francis']:
            verts=[];faces=[]
            for j in range(35):
                t=j/34
                y=.55+5.25*t
                x=-width*(.79*t*t)
                w=width*(.29+(.96 if name=='francis' else 1.7)*sin(pi*t)**.65)
                for k in range(16):
                    b=k*pi/8
                    v=x+cos(b)*w*.52
                    verts.append((v*cos(a)-y*sin(a),v*sin(a)+y*cos(a),sin(b)*w*.074+cos(b)*w*(.38-.31*t)))
                    if j:
                        q=(k+1)%16
                        faces.append(((j-1)*16+k,j*16+k,j*16+q,(j-1)*16+q))
            mesh=bpy.data.meshes.new('Blade')
            mesh.from_pydata(verts,[],faces)
            obj=bpy.data.objects.new('Vane',mesh)
            scene.collection.objects.link(obj)
            for poly in mesh.polygons:poly.use_smooth=True
            mesh.materials.append(tone)
            continue
        def strip(u,v,z,w,h,m):
            box(u*cos(a)-v*sin(a),u*sin(a)+v*cos(a),z,w,h,.25,m,a)
        if name=='moulin':
            strip(0,2.85,0,.29,5.82,brass)
            for i in [0,1.27]:strip(i,3.54,.01,.095,4.35,steel)
            for i in range(19):strip(.64,1.39+i*.235,.18,1.28,.071,brass)
            for i in range(6):strip(i*.22,3.54,-.22,.195,4.28,nickel)
        elif name=='roue-aubes':
            strip(.16,4.85,.18,1.57,.55,brass)
            strip(0,5.21,.41,1.52,.13,steel)
            if n%3==0:strip(0,2.48,-.25,.39,5.23,brass)
        elif name=='induit':
            strip(0,3.64,.18,2.29,2.53,steel)
            for j in range(12):strip(0,2.53+j*.185,.43,2.4,.15,brass)
        else:
            strip(0,2.78,0,.46,5.34,steel)
            strip(0,2.82,.14,.17,4.87,nickel)
            ring(0,0,5.56,0,nickel)
    for r,z,m in [(1.07,.23,graphite),(.91,.42,tone),(.46,.69,steel),(.3,.84,nickel)]:finish(cylinder(r,.42,z),m,.077)
    for i in range(8):finish(cylinder(.079,.22,.68,.71*cos(pi*i/4),.71*sin(pi*i/4)),steel,.01)
    export("a154-"+name)
