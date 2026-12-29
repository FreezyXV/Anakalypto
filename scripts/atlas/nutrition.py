"""Render individual transparent specimens for the nutrition lessons with Blender Cycles."""
import bpy as b, math as m, random as r
from pathlib import Path
from mathutils import Vector
r.seed(45)
s=b.context.scene
b.ops.object.select_all(action='SELECT')
b.ops.object.delete()
s.render.engine='CYCLES'
s.cycles.samples=6
s.cycles.use_denoising=True
s.render.film_transparent=True
s.render.resolution_x=s.render.resolution_y=640
s.render.resolution_percentage=100
s.world.color=(.54,.56,.61)
b.ops.object.camera_add(location=(4,-9,4))
s.camera=b.context.object
def aim(o):
 o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
aim(s.camera)
s.camera.data.type='ORTHO'
for pos,power in [((-4,-5,6),750),((3,4,5),510)]:
 b.ops.object.light_add(type='AREA',location=pos)
 o=b.context.object
 o.data.energy=power
 o.data.size=4
 aim(o)
def mat(name,c):
 a=b.data.materials.new(name)
 a.use_nodes=True
 next(n for n in a.node_tree.nodes if n.type=="BSDF_PRINCIPLED").inputs[0].default_value=(*c,1)
 return a
red=mat('oxygen',(.64,.025,.014))
carbon=mat('carbon',(.045,.065,.09))
white=mat('hydrogen',(.94,.94,.93))
gold=mat('lipid',(.86,.43,.034))
blue=mat('nitrogen',(.015,.23,.49))
pink=mat('mucosa',(.7,.19,.12))
def ball(p,d,c,scale=(1,1,1)):
 b.ops.mesh.primitive_uv_sphere_add(segments=28,ring_count=18,radius=d,location=p)
 o=b.context.object
 o.scale=scale
 o.data.materials.append(c)
 for f in o.data.polygons:f.use_smooth=True
 return o
def bond(a,z):
 v=Vector(z)-Vector(a)
 b.ops.mesh.primitive_cylinder_add(vertices=18,location=(Vector(a)+Vector(z))/2,radius=.065,depth=v.length)
 o=b.context.object
 o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
 o.data.materials.append(white)
def render(name,size):
 s.camera.data.ortho_scale=size
 s.render.filepath=str(Path('/tmp/atlas150')/(name+'.png'))
 b.ops.render.render(write_still=True)
 for o in list(s.objects):
  if o.type=='MESH':b.data.objects.remove(o,do_unlink=True)
for k in [1,2]:
 chain=[(i*.47-2.6,.12*(-1)**i,.15*(-1)**i+max(i-5,0)*.32-max(i-8,0)*.6*(k-1)-.6) for i in range(12)]
 for i,p in enumerate(chain):
  ball(p,.22,carbon)
  if i:bond(chain[i-1],p)
  else:
   for j in [-1,1]:
    end=(-3,0,p[2]+j*.46)
    ball(end,.22,red)
    bond(p,end)
  if i not in (0,5,6) and (k==1 or i not in (8,9)):
   end=(p[0],p[1]-.35,p[2]+.32*(-1)**i)
   ball(end,.13,white)
   bond(p,end)
 render('lipide'+str(k),6.6)
for n in [1,2]:
 for side in range(n):
  ring=[(1.65*(side-(n-1)/2)+.71*m.cos(i*m.pi/3),0,.71*m.sin(i*m.pi/3)) for i in range(6)]
  for i,p in enumerate(ring):
   ball(p,.24,red if i==2 else carbon)
   bond(p,ring[i-1])
   if i in (1,4,5):
    q=(p[0],-.38,p[2]*1.65)
    bond(p,q)
    ball(q,.19,red)
    ball((q[0],q[1]-.17,q[2]+.18),.12,white)
 if n==2:ball((0,0,0),.19,red)
 render('sucre'+str(n),4.4)
for name,c in [('ldl',gold),('hdl',blue)]:
 ball((0,0,0),1.45,c)
 for i in range(420):
  z=1-2*i/420
  a=i*2.39996
  p=Vector((m.cos(a)*m.sqrt(1-z*z),m.sin(a)*m.sqrt(1-z*z),z))
  ball(p*1.48,.139,white if abs(z-.28*m.cos(a*4))<.15 else c)
 render(name,3.8)
for name,h in [('villosites',1),('atrophie',.16)]:
 for i in range(-4,5):
  for j in range(-2,3):
   v=h*r.uniform(.7,1.3)
   ball((i*.48,j*.5,v-.6),1,pink,(.245,.26,v+.25))
 ball((0,0,-.8),1,pink,(2.65,1.62,.49))
 render(name,5.7)
tan=mat('spongy',(.76,.55,.31))
ivory=mat('cortex',(.94,.83,.62))
for j in range(34):
 z=j*.12-2
 rad=.52+.44*(abs(z)/2)**3
 for i in range(17):
  a=i*.23
  ball((rad*m.cos(a),rad*m.sin(a),z),.125,ivory)
for i in range(450):
 x=r.uniform(-.45,.45)
 z=r.uniform(-1.95,1.95)
 ball((x,-.12,z),r.uniform(.035,.081),tan)
render('corticale',5.3)
for i in range(38):
 p=(r.uniform(-1.8,1.8),r.uniform(-1,1),0)
 ball(p,1,pink,(.36,.45,.53))
for i in range(16):
 p=(.02*m.sin(i*.45),0,i*.2-.95)
 ball(p,.09,carbon)
ball((0,0,-.96),.31,ivory,(.8,.8,1.55))
render('follicule',5.6)
ball((0,0,0),1.5,white)
for i in range(19):
 a=i*.34
 ball((.99*m.cos(a),.99*m.sin(a),.02),.58,pink)
ball((.54,-1.23,.57),.88,blue,(1,.85,1))
ball((.69,-1.59,.78),.52,carbon)
ball((.78,-1.88,.96),.15,white)
render('oculaire',4.2)
for i in range(150):
 a=i*2.39996
 z=1-2*i/150
 p=Vector((m.cos(a)*m.sqrt(1-z*z),m.sin(a)*m.sqrt(1-z*z),z))
 ball(p*1.1,r.uniform(.22,.38),white)
for x in [-.45,.5]:ball((x,-1.08,.46),.57,blue)
render('leucocyte',3.6)
for i in range(320):
 p=(r.gauss(0,.62),r.gauss(0,.52),r.random()*.32)
 o=ball(p,.09,white,(1,1,1.3));o.rotation_euler=(r.random()*3,r.random()*3,0)
render('cristaux',4.75)
