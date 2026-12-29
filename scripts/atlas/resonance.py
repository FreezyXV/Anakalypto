"""Orthographic tuning fork, stylus and trans/cis chain models in the Atlas lighting rig."""
from pathlib import Path
from math import pi,cos,sin
import bpy
from mathutils import Vector

source=Path(__file__).with_name("instruments.py").read_text()
source=source.replace('nodes.get("Principled BSDF")', 'next(n for n in nodes if n.type=="BSDF_PRINCIPLED")').replace('inputs["Base Color"]','inputs[0]')
exec(source[source.index('scene = bpy.context.scene'):source.index('def bore(')])
metal=alloy('Tempered steel',(.57,.61,.65),.23)
dark=alloy('Blued steel',(.058,.083,.12),.36)
gold=alloy('Brass',(.76,.42,.09),.27)
def finish(obj,mat,width=.04):
 obj.data.materials.append(mat)
 bevel=obj.modifiers.new('Machining','BEVEL')
 bevel.width=width
 bevel.segments=4
 obj.modifiers.new('Rounded edges','WEIGHTED_NORMAL')
def rod(a,b,r,mat):
 v=Vector(b)-Vector(a)
 ob=cylinder(r,v.length,0)
 ob.location=(Vector(a)+Vector(b))/2
 ob.rotation_euler=v.to_track_quat('Z','Y').to_euler()
 finish(ob,mat,min(.04,r*.3))
def sphere(pt,r,mat):
 bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=pt,segments=40,ring_count=24)
 for f in bpy.context.object.data.polygons:f.use_smooth=True
 bpy.context.object.data.materials.append(mat)
def output(name,scale):
 scene.camera.data.ortho_scale=scale
 scene.render.filepath='/tmp/atlas151/'+name+'.png'
 bpy.ops.render.render(write_still=True)
 for ob in list(scene.objects):
  if ob.type=='MESH':bpy.data.objects.remove(ob,do_unlink=True)
for x in [-1,1]:
 rod((x,-1,0),(x,4,0),.24,metal)
for i in range(32):
 a=pi*i/32
 b=pi*(i+1)/32
 rod((cos(a),-1-sin(a),0),(cos(b),-1-sin(b),0),.24,metal)
rod((0,-2,0),(0,-4,0),.17,metal)
sphere((0,-4,0),.32,metal)
for i in range(9):rod((0,-2.36-i*.145,0),(0,-2.42-i*.145,0),.19,dark)
output('fourche-acier',9)
for i,(y,z,r,m) in enumerate([(2,1.5,1.6,dark),(.7,1.1,1.25,gold),(-.3,1,.85,metal),(-1,.5,.5,gold)]):
 rod((0,y,0),(0,y+z,0),r,m)
for i in range(20):
 t=pi*2*i/20
 rod((1.58*cos(t),2,1.58*sin(t)),(1.58*cos(t),3.5,1.58*sin(t)),.05,metal)
bpy.ops.mesh.primitive_cone_add(vertices=64,radius1=.009,radius2=.46,depth=2.8,location=(0,-2.4,0))
ob=bpy.context.object
ob.rotation_euler.x=-pi/2
finish(ob,metal,.008)
output('pointe-graveur',8.4)
for sign,tag in [(1,'cis'),(-1,'trans')]:
 chain=[(-3.1,.85,0),(-2.2,1.39,0),(-1.35,.8,0),(-.55,0,0),(.55,0,0),(1.35,.8*sign,0),(2.2,1.39*sign,0),(3.1,.85*sign,0)]
 for i,p in enumerate(chain):
  sphere(p,.37,dark)
  if i and i!=4:rod(chain[i-1],p,.12,metal)
  if i in (3,4):
   h=(p[0]*1.8,-.81*(sign if i==4 else 1),0)
   rod(p,h,.08,metal)
   sphere(h,.21,metal)
 for y in [-.15,.15]:rod((-.55,y,0),(.55,y,0),.09,gold)
 output('chaine-'+tag,7.6)
