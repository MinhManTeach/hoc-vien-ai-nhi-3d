"""Blender 5.x: reproducible vinyl characters, gateways and CC0 scenery conversion.
Usage: blender -b --python scripts/blender/build_assets.py -- --sample / --all
Coordinates authored in Blender Z-up, fronts face -Y; glTF exports Y-up +Z-front.
"""
import bpy,math,colorsys,json,sys,pathlib,time
from mathutils import Vector
ROOT=pathlib.Path(__file__).resolve().parents[2]
OUT=ROOT/'source-assets/raw-glb';OUT.mkdir(parents=True,exist_ok=True)
ARGS=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
TOOLS=[['gear','bulb','camera','microphone','headphones','key','speaker','chat','script','shield','heart','book'],['cards','shapes','stack','camera','sort','check','wrench','cat','recycle','lock','balance','clock'],['database','chip','radar','chart','branch','magnifier','question','upload','code','target','shield','link'],['globe','book','medical','rocket','clock','lock','school','bulb','chip','tag','wrench','podium'],['medical','magnifier','heart','balance','compass','code','speaker','camera','target','chart','link','graduate']]
BODIES=[['box','tank','owl','bulb','bee','mono','sub','cat','tv','spider','egg','dino'],['owl','tv','spider','sub','egg','mono','tank','cat','bee','dino','box','bulb'],['tv','spider','owl','box','bee','cat','tank','egg','dino','sub','mono','bulb'],['bee','owl','tank','sub','mono','cat','tv','bulb','box','spider','dino','egg'],['egg','owl','cat','mono','sub','box','bulb','tv','tank','spider','bee','dino']]
MAT={}
FACE_STYLE=0
LEGACY_FACE=False
def material(name,c,rough=.35,metal=.0,emit=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 p.inputs['Coat Weight'].default_value=.28 if rough<.5 else 0;p.inputs['Coat Roughness'].default_value=.2
 if emit:p.inputs['Emission Color'].default_value=(*c,1);p.inputs['Emission Strength'].default_value=emit
 return m
def reset():
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 for d in list(bpy.data.meshes):
  if d.users==0:bpy.data.meshes.remove(d)
 for d in list(bpy.data.materials):
  if d.users==0:bpy.data.materials.remove(d)
def palette(g,l):
 global MAT
 h=(.51+g*.113+l*.071)%1
 MAT={'shell':material('Porcelain vinyl',(.88,.93,.91),.25),'accent':material('Enamel candy',colorsys.hsv_to_rgb(h,.62,.7),.29),'pastel':material('Soft secondary',colorsys.hsv_to_rgb((h+.13)%1,.32,.95),.46),'dark':material('Smoked glass',(.012,.032,.06),.18,.22),'rubber':material('Matte rubber',(.045,.075,.09),.88),'metal':material('Brushed alloy',(.35,.48,.54),.38,.65),'gold':material('Warm brass',(.95,.59,.12),.28,.55),'eye':material('LED colour',colorsys.hsv_to_rgb((.48+g*.13+l*.043)%1,.9,.7) if g else (.1,.87,1),.22,0,.45 if g else 1.7),'pink':material('Cheek silicone',(.95,.3,.4),.5)}
def finish(o,name,mat):
 o.name=name;o.data.materials.append(MAT[mat] if isinstance(mat,str) else mat)
 if o.type=='MESH':
  for p in o.data.polygons:p.use_smooth=True
 return o
def uv(name,loc,scale,mat='shell',segments=24,rings=12):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=segments,ring_count=rings,location=loc);o=bpy.context.object;o.scale=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);return finish(o,name,mat)
def box(name,loc,scale,mat='shell',bevel=.1):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.dimensions=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if bevel:
  b=o.modifiers.new('Soft machined edges','BEVEL');b.width=min(bevel,min(scale)*.35);b.segments=3
  bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=b.name)
  w=o.modifiers.new('Weighted corner normals','WEIGHTED_NORMAL');w.keep_sharp=True;bpy.ops.object.modifier_apply(modifier=w.name)
 return finish(o,name,mat)
def cyl(name,loc,r,depth,mat='accent',axis='Z',vertices=24):
 bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=depth,location=loc);o=bpy.context.object
 if axis=='Y':o.rotation_euler.x=math.pi/2
 if axis=='X':o.rotation_euler.y=math.pi/2
 b=o.modifiers.new('Rounded rim','BEVEL');b.width=min(.035,depth*.15);b.segments=2;bpy.ops.object.modifier_apply(modifier=b.name)
 return finish(o,name,mat)
def torus(name,loc,r,t,mat='accent',axis='Y'):
 bpy.ops.mesh.primitive_torus_add(major_segments=32,minor_segments=8,location=loc,major_radius=r,minor_radius=t);o=bpy.context.object
 if axis=='Y':o.rotation_euler.x=math.pi/2
 elif axis=='X':o.rotation_euler.y=math.pi/2
 return finish(o,name,mat)
def tube(name,pts,r,mat='accent'):
 cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.resolution_u=8;cu.bevel_depth=r;cu.bevel_resolution=2;cu.use_fill_caps=True
 sp=cu.splines.new('BEZIER');sp.bezier_points.add(len(pts)-1)
 for p,v in zip(sp.bezier_points,pts):p.co=v;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 o=bpy.data.objects.new(name,cu);bpy.context.collection.objects.link(o);o.data.materials.append(MAT[mat]);bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.convert(target='MESH');o.select_set(False);return o
def cone(name,loc,r,depth,mat='accent',verts=20):
 bpy.ops.mesh.primitive_cone_add(vertices=verts,radius1=r,radius2=.035,depth=depth,location=loc);return finish(bpy.context.object,name,mat)
def star(loc,size=.16):
 x,y,z=loc;vs=[]
 for dy in [-.025,.025]:
  for i in range(10):
   a=math.pi/2+i*math.pi/5;r=size*(1 if i%2==0 else .46);vs.append((x+math.cos(a)*r,y+dy,z+math.sin(a)*r))
 faces=[tuple(range(9,-1,-1)),tuple(range(10,20))]+[(i,(i+1)%10,(i+1)%10+10,i+10) for i in range(10)]
 me=bpy.data.meshes.new('Star badge');me.from_pydata(vs,[],faces);me.update();o=bpy.data.objects.new('Tit family star',me);bpy.context.collection.objects.link(o);finish(o,'Tit family star','gold')
def face(z=1.8,w=1.0,y=-.43,expr=0):
 if not LEGACY_FACE:
  return varied_face(z,w,y,expr)
 box('Face gasket',(0,y+.035,z),(w+.1,.12,.64),'rubber',.15);box('Curved glass screen',(0,y-.035,z),(w,.12,.56),'dark',.16)
 front=y-.105
 for s in [-1,1]:
  if expr==2 and s==1:box('Wink',(s*w*.22,front,z+.06),(.19,.025,.035),'eye',.01)
  elif expr==3:tube('Happy eyes',[(s*w*.22-.09,front,z+.02),(s*w*.22,front-.005,z+.1),(s*w*.22+.09,front,z+.02)],.026,'eye')
  else:uv('LED eye',(s*w*.22,front,z+.07),(.065,.024,.095 if expr!=1 else .065),'eye',16,8)
  uv('Cheek',(s*w*.35,front+.005,z-.13),(.075,.015,.032),'pink',12,6)
 tube('Warm smile',[(-.12,front,z-.13),(0,front-.01,z-.2),(.12,front,z-.13)],.022,'eye')
 # Glass reflection, deliberately small so expressions remain legible.
 box('Glass glint',(-w*.32,front+.005,z+.2),(.12,.009,.025),'metal',.01)
def varied_face(z,w,y,expr):
 front=y-.15
 style=FACE_STYLE
 if style in [0,1]:
  uv('Round face rim',(0,y,z),(w*.54,.14,.37 if style==0 else .29),'accent')
  uv('Oval smoked lens',(0,y-.09,z),(w*.49,.09,.32 if style==0 else .24),'dark')
 elif style==2:
  cyl('Monocle housing',(0,y,z),w*.32,.18,'metal','Y')
  cyl('Monocle glass',(0,y-.11,z),w*.27,.08,'dark','Y')
 elif style==3:
  for side in [-1,1]:
   cyl('Binocular bezel',(side*w*.25,y,z+.03),w*.24,.18,'accent','Y')
   cyl('Optical glass',(side*w*.25,y-.11,z+.03),w*.19,.08,'dark','Y')
  tube('Spectacle bridge',[(-w*.09,y-.1,z+.03),(w*.09,y-.1,z+.03)],.035,'metal')
 else:
  box('LED panel rim',(0,y,z),(w+.08,.15,.61),'accent',.1)
  box('LED matrix glass',(0,y-.09,z),(w,.08,.53),'dark',.08)
 if style==2:
  torus('Iris ring',(0,front-.03,z+.04),w*.15,.028,'eye')
  uv('Lens pupil',(.03,front-.045,z+.06),(.065,.025,.08),'eye',16,8)
 else:
  for side in [-1,1]:
   x=side*w*.23
   if expr==2 and side==1:
    tube('Wink',[(x-.085,front-.03,z+.05),(x,front-.04,z+.08),(x+.085,front-.03,z+.05)],.025,'eye')
   elif expr in [3,5]:
    tube('Joyful arch',[(x-.075,front-.03,z+.03),(x,front-.04,z+.12),(x+.075,front-.03,z+.03)],.025,'eye')
   elif style==4:
    for dx in [-.035,.035]:
     for dz in [0,.065]:box('LED pixel',(x+dx,front-.025,z+.03+dz),(.045,.025,.045),'eye',.005)
   else:
    uv('Expressive eye',(x,front-.03,z+.07+(side*.025 if expr==4 else 0)),(.065,.025,.11 if expr==1 else .075),'eye',16,8)
 if expr==1:
  torus('Surprised mouth',(0,front-.04,z-.15),.055,.018,'eye')
 elif expr==4:
  tube('Curious mouth',[(-.08,front-.03,z-.16),(0,front-.04,z-.14),(.08,front-.03,z-.17)],.018,'eye')
 else:
  tube('Proud smile',[(-.12,front-.03,z-.12),(0,front-.04,z-.18),(.12,front-.03,z-.12)],.022,'eye')
 if expr==4:
  tube('Raised eyebrow',[(-w*.32,front-.04,z+.2),(-w*.18,front-.04,z+.23)],.018,'eye')

def boots():
 for s in [-1,1]:
  uv('Ankle',(s*.3,0,.38),(.12,.13,.2),'metal');box('Vinyl boot',(s*.3,-.08,.16),(.44,.6,.26),'accent',.12);box('Sole',(s*.3,-.08,.055),(.46,.61,.075),'rubber',.025)
def arms(z=1.15):
 for s in [-1,1]:
  uv('Shoulder',(s*.56,0,z),(.16,.17,.18),'accent');tube('Curved arm',[(s*.58,0,z),(s*.72,-.02,z-.15),(s*.75,-.08,z-.36)],.105,'shell');uv('Mitten',(s*.75,-.08,z-.39),(.16,.16,.17),'accent')
def body(kind,g,l):
 ex=(g+l)%4 if LEGACY_FACE else (g*2+l)%6
 if kind=='box':
  boots();box('Broad square torso',(0,0,.94),(1.12,.7,.98),'shell',.2);box('Jacket',(0,-.38,.98),(.72,.1,.54),'accent',.14);cyl('Neck',(0,0,1.51),.16,.18,'metal');box('Pilot helmet',(0,0,1.99),(1.27,.85,.88),'shell',.22);face(2.0,1.04,-.43,ex);arms();star((0,-.46,1.02));[cyl('Helmet ear',(side*.66,0,1.99),.17,.12,'accent','X',20) for side in [-1,1]]
 elif kind=='egg':
  boots();uv('Egg shell',(0,0,1.35),(.72,.53,1.0));face(1.57,1.05,-.49,ex);torus('Waist seal',(0,0,.88),.55,.045,'accent','Z');star((0,-.54,1.0));arms(1.1)
 elif kind=='bee':
  uv('Bumble body',(0,0,1.18),(.7,.58,.64),'accent');face(1.3,1.0,-.55,ex)
  for s in [-1,1]:
   uv('Soft wing',(s*.86,.16,1.42),(.55,.17,.27),'pastel');tube('Landing leg',[(s*.4,0,.8),(s*.58,-.05,.4),(s*.58,-.3,.3)],.07,'metal');uv('Landing ski',(s*.58,-.2,.25),(.22,.4,.07),'rubber')
  cyl('Rotor mast',(0,0,1.96),.065,.45,'metal');uv('Rotor hub',(0,0,2.2),(.13,.13,.1),'gold')
  for a in [0,math.pi/2]:o=box('Propeller',(0,0,2.24),(1.4,.13,.05),'pastel',.04);o.rotation_euler.z=a
  star((0,-.56,.94));tube('Antenna',[(.3,0,1.7),(.4,0,1.98)],.035,'metal');uv('Antenna lamp',(.4,0,2.0),(.08,.08,.08),'gold')
 elif kind=='tank':
  for s in [-1,1]:
   box('Caterpillar tread',(s*.54,0,.33),(.36,1.27,.58),'rubber',.19)
   for j in [-1,0,1]:cyl('Track roller',(s*.735,j*.38,.33),.18,.04,'metal','X',16);cyl('Roller bolt',(s*.76,j*.38,.33),.06,.03,'gold','X',12)
   for j in range(7):box('Tread pad',(s*.54,-.53+j*.18,.61),(.38,.08,.055),'accent',.015)
  box('Rover hull',(0,0,.75),(1.1,1.0,.48),'accent',.2);uv('Turret dome',(0,0,1.45),(.63,.54,.68));face(1.53,1.0,-.5,ex);star((0,-.57,.86));arms(1.18)
 elif kind=='mono':
  torus('Single wheel',(0,0,.45),.32,.16,'rubber','X');cyl('Wheel hub',(0,0,.45),.2,.4,'gold','X');tube('Wheel fork',[(-.25,0,.4),(-.28,0,.92),(0,0,1.07)],.07,'metal');uv('Pear chassis',(0,0,1.4),(.55,.4,.64),'accent');box('Helmet',(0,0,2.0),(1.08,.75,.67),'shell',.23);face(2.01,.88,-.39,ex);star((0,-.43,1.4));arms(1.5)
 elif kind=='spider':
  uv('Pebble chassis',(0,0,1.1),(.64,.57,.5));face(1.22,.98,-.52,ex)
  for s in [-1,1]:
   for j in [-1,0,1]:
    x=s*(.78+(j==0)*.13);yy=j*.37
    tube('Articulated spider leg',[(s*.45,yy,1.0),(x,yy,.68),(s*1.0,yy-.08,.15)],.065,'accent');uv('Knee joint',(x,yy,.68),(.11,.11,.11),'metal');uv('Soft foot',(s*1.0,yy-.08,.12),(.14,.18,.1),'rubber')
  uv('Radar dome',(0,.03,1.62),(.28,.3,.16),'pastel');star((0,-.54,.92))
 elif kind=='sub':
  uv('Submarine fuselage',(0,0,1.03),(1.02,.5,.57),'accent');face(1.15,.97,-.48,ex)
  for s in [-1,1]:
   uv('Pontoon',(s*.68,0,.39),(.29,.63,.16),'shell');box('Fin',(s*.92,.17,1.05),(.52,.47,.09),'pastel',.06)
   torus('Porthole',(s*.65,-.43,1.03),.15,.035,'gold');uv('Porthole glass',(s*.65,-.45,1.03),(.11,.03,.11),'dark')
  tube('Periscope',[(0,.12,1.45),(0,.12,1.97),(.32,.12,2.02)],.08,'shell');cyl('Periscope lens',(.35,.07,2.02),.1,.17,'dark','Y');star((0,-.51,.77))
 elif kind=='cat':
  for s in [-1,1]:
   for j in [-1,1]:uv('Cat paw',(s*.4,j*.27,.17),(.22,.25,.17),'accent');tube('Cat leg',[(s*.35,j*.25,.25),(s*.35,j*.25,.63)],.11,'shell')
  uv('Cat torso',(0,.08,.8),(.62,.54,.46));uv('Cat head',(0,-.08,1.55),(.65,.48,.59));face(1.58,1.0,-.54,ex)
  for s in [-1,1]:cone('Cat ear',(s*.4,-.03,2.12),.2,.43,'accent',3);cone('Ear insert',(s*.4,-.11,2.14),.11,.25,'pink',3)
  tube('Curled cat tail',[(0,.42,.9),(.45,.65,1.0),(.75,.58,1.48),(.55,.48,1.65)],.08,'accent');star((0,-.5,.85))
 elif kind=='owl':
  uv('Owl pear body',(0,0,1.13),(.72,.49,.9),'accent');uv('Belly bib',(0,-.4,.85),(.48,.17,.47),'shell')
  for s in [-1,1]:
   uv('Owl foot',(s*.28,-.12,.15),(.21,.32,.13),'gold');uv('Owl wing',(s*.65,.04,1.01),(.23,.29,.6),'pastel');uv('Owl facial disc',(s*.29,-.41,1.58),(.34,.18,.34),'shell');torus('Eye bezel',(s*.29,-.6,1.6),.22,.035,'gold');uv('Big owl eye',(s*.29,-.59,1.6),(.2,.065,.22),'dark');uv('Owl LED',(s*.29,-.66,1.61),(.075,.018,.09),'eye')
   cone('Ear tuft',(s*.46,0,2.02),.13,.3,'pastel',3)
  o=cone('Golden beak',(0,-.58,1.32),.11,.28,'gold',3);o.rotation_euler.x=math.pi/2;star((0,-.58,.88))
 elif kind=='dino':
  uv('Dino hips',(0,.08,.83),(.6,.49,.6),'accent');boots();tube('Long curved tail',[(0,.38,.86),(0,.9,.68),(.38,1.17,.9),(.55,1.2,1.15)],.16,'accent');uv('Tail tip',(.55,1.2,1.15),(.16,.16,.16),'accent');uv('Dino neck',(0,-.1,1.36),(.37,.35,.53));box('Dino head',(0,-.18,1.88),(1.05,.94,.63),'accent',.22);box('Dino snout',(0,-.62,1.55),(.94,.42,.25),'shell',.12);face(1.94,.9,-.66,ex)
  for z,yy in [(.95,.52),(1.2,.43),(1.45,.28),(1.65,.1)]:cone('Soft back spine',(0,yy,z),.14,.27,'gold',3)
  for s in [-1,1]:tube('Tiny dino arm',[(s*.38,-.12,1.2),(s*.55,-.4,1.0)],.09,'shell');uv('Dino mitten',(s*.55,-.4,1.0),(.13,.13,.13),'pastel')
  star((0,-.39,.95))
 elif kind=='tv':
  for s in [-1,1]:box('TV feet',(s*.45,0,.13),(.28,.48,.21),'rubber',.07)
  box('Television cabinet',(0,0,1.12),(1.65,.82,1.6),'accent',.22);box('Screen trim',(-.13,-.46,1.22),(1.25,.12,1.16),'shell',.2);face(1.28,1.04,-.55,ex)
  for z in [.67,.9]:cyl('Tuning knob',(.66,-.45,z),.1,.08,'gold','Y',16)
  for s in [-1,1]:tube('Rabbit aerial',[(0,0,1.92),(s*.47,0,2.39)],.025,'metal');uv('Aerial tip',(s*.47,0,2.39),(.065,.065,.065),'pastel')
  star((-.14,-.54,.68))
 elif kind=='bulb':
  boots();cyl('Screw socket',(0,0,.88),.43,.82,'metal')
  for z in [.56,.72,.88,1.04]:torus('Socket thread',(0,0,z),.44,.038,'gold','Z')
  uv('Pearl bulb',(0,0,1.65),(.71,.5,.73),'pastel');face(1.73,1.08,-.48,ex);arms(1.0);star((0,-.46,.88));uv('Bulb top glint',(-.3,-.33,2.0),(.065,.02,.15),'shell')
 # Unique serial pip and assembly screws, not relied on for silhouettes.
 for s in [-1,1]:uv('Assembly screw',(s*.35,-.37,.65),(.025,.02,.025),'metal',12,6)
def tool(kind):
 x,y,z=.83,-.3,1.0
 def panel():box('Learning console',(x,y,z),(.5,.15,.55),'accent',.07)
 if kind in ['camera','headphones']:
  if kind=='headphones':
   tube('Headphone arch',[(-.69,0,1.8),(-.6,0,2.35),(0,0,2.55),(.6,0,2.35),(.69,0,1.8)],.065,'accent')
   for s in [-1,1]:box('Ear cushion',(s*.69,0,1.8),(.18,.32,.4),'gold',.06)
  box('Camera body',(x,y,z),(.56,.28,.4),'pastel',.08);cyl('Lens barrel',(x,y-.19,z),.19,.21,'rubber','Y');torus('Lens rim',(x,y-.3,z),.15,.025,'gold');uv('Lens',(x,y-.3,z),(.12,.035,.12),'eye');box('Shutter',(x+.12,y,z+.25),(.16,.12,.07),'gold',.025)
 elif kind=='microphone':tube('Microphone stem',[(x,y,z-.35),(x,y,z+.13)],.05,'metal');uv('Microphone',(x,y,z+.22),(.16,.14,.22),'rubber');[box('Mic grille',(x,y-.14,z+.1+i*.08),(.22,.025,.022),'metal',.005) for i in range(4)]
 elif kind=='heart':
  for s in [-1,1]:uv('Heart lobe',(x+s*.11,y,z+.07),(.19,.1,.2),'pink')
  o=cone('Heart point',(x,y,z-.1),.25,.33,'pink',3);o.rotation_euler.y=math.pi
 elif kind in ['shield','lock','medical']:
  box('Shield',(x,y,z),(.5,.15,.62),'accent',.12)
  if kind=='medical':box('Cross vertical',(x,y-.1,z),(.09,.04,.35),'shell',.015);box('Cross horizontal',(x,y-.1,z),(.32,.04,.09),'shell',.015)
  elif kind=='lock':torus('Padlock hoop',(x,y-.14,z+.1),.1,.035,'gold');box('Padlock',(x,y-.14,z-.08),(.26,.06,.19),'gold',.03)
  else:tube('Shield tick',[(x-.15,y-.1,z),(x-.04,y-.1,z-.1),(x+.15,y-.1,z+.16)],.035,'gold')
 elif kind=='rocket':uv('Rocket',(x,y,z),(.16,.16,.34),'shell');cone('Rocket nose',(x,y,z+.35),.16,.26,'accent');cone('Rocket flame',(x,y,z-.4),.1,.25,'gold');[box('Rocket fin',(x+s*.18,y,z-.15),(.15,.12,.25),'pastel',.03) for s in [-1,1]]
 elif kind in ['magnifier','question','key']:
  torus('Round tool',(x,y,z+.12),.19,.05,'gold');tube('Handle',[(x-.13,y,z-.02),(x-.3,y,z-.35)],.05,'accent')
  if kind=='key':box('Key tooth',(x-.17,y,z-.3),(.18,.08,.06),'gold',.01)
 elif kind=='balance':
  tube('Scale pillar',[(x,y,z-.3),(x,y,z+.3)],.035,'gold');tube('Scale beam',[(x-.32,y,z+.22),(x+.32,y,z+.22)],.035,'gold')
  for s in [-1,1]:tube('Pan hanger',[(x+s*.29,y,z+.22),(x+s*.29,y,z-.12)],.015,'metal');uv('Scale pan',(x+s*.29,y,z-.14),(.16,.16,.055),'accent')
 elif kind in ['gear','wrench']:
  torus('Tool ring',(x,y,z+.12),.17,.055,'metal');tube('Tool handle',[(x,y,z),(x,y,z-.35)],.065,'gold')
  for i in range(6):a=i*math.pi/3;box('Gear tooth',(x+math.cos(a)*.22,y,z+.12+math.sin(a)*.22),(.09,.1,.1),'accent',.02)
 elif kind=='cat':uv('Cat token',(x,y,z),(.27,.09,.23),'pastel');[cone('Token ear',(x+s*.17,y,z+.23),.1,.18,'accent',3) for s in [-1,1]]
 elif kind=='speaker':
  panel()
  for dz in [-.15,.15]:cyl('Speaker cone',(x,y-.11,z+dz),.13,.06,'rubber','Y');torus('Speaker rim',(x,y-.15,z+dz),.1,.018,'eye')
 elif kind=='bulb':uv('Idea lamp',(x,y,z+.1),(.2,.17,.25),'gold');cyl('Idea socket',(x,y,z-.15),.12,.18,'metal')
 elif kind in ['clock','compass','target','radar','globe']:
  cyl('Round display',(x,y,z),.27,.1,'accent','Y');torus('Display rim',(x,y-.08,z),.23,.023,'gold');tube('Pointer',[(x,y-.1,z),(x+.12,y-.1,z+.16)],.02,'eye')
  if kind in ['target','radar']:torus('Target ring',(x,y-.08,z),.12,.015,'eye')
 elif kind in ['link']:
  for s in [-1,1]:o=torus('Chain link',(x+s*.08,y,z+s*.11),.15,.045,'gold' if s==1 else 'accent');o.scale.x=.7
 elif kind in ['graduate','school','podium']:
  box('Graduation cap',(x,y,z+.18),(.56,.38,.07),'accent',.02);cyl('Cap band',(x,y,z+.03),.18,.25,'pastel');tube('Tassel',[(x+.2,y-.12,z+.2),(x+.26,y-.12,z-.12)],.018,'gold');uv('Tassel bead',(x+.26,y-.12,z-.12),(.045,.045,.07),'gold')
 else:
  panel()
  if kind in ['cards','stack','database','book','script','tag','upload']:
   for i in range(3):box('Data page',(x+.04*i,y+.05*i,z+.04*i),(.41,.025,.45),'shell',.025)
   for i in range(3):box('Printed line',(x,y-.03,z-.12+i*.11),(.28,.025,.025),'metal',.005)
  elif kind=='check':tube('Check',[(x-.15,y-.1,z),(x-.03,y-.1,z-.11),(x+.15,y-.1,z+.17)],.03,'gold')
  else:
   for i in range(3):box('Learning glyph',(x-.14+i*.14,y-.1,z-.12+i*.05),(.07,.05,.15+i*.1),'gold' if i==1 else 'eye',.01)

def combine_and_ao(bake=True):
 # Bake actual ambient occlusion into vertex colors, then merge meshes per material.
 bpy.ops.object.select_all(action='DESELECT')
 meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
 for o in meshes:
  if len(o.data.color_attributes)==0:o.data.color_attributes.new(name='AO',type='FLOAT_COLOR',domain='CORNER')
  for c in o.data.color_attributes.active_color.data:c.color=(1,1,1,1)
  o.select_set(True)
 if bake and meshes:
  bpy.context.view_layer.objects.active=meshes[0];sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=8;sc.render.bake.target='VERTEX_COLORS';sc.render.bake.use_clear=True;sc.render.bake.margin=2
  bpy.ops.object.bake(type='AO')
  # Prevent baked cavities from crushing the pastel palette.
  for o in meshes:
   for c in o.data.color_attributes.active_color.data:
    a=max(.5,min(1,c.color[0]));c.color=(a,a,a,1)
 # Join by material for low draw-call counts. Apply world transforms during export.
 by={}
 for o in meshes:
  key=o.data.materials[0].name if o.data.materials else 'default';by.setdefault(key,[]).append(o)
 for key,objs in by.items():
  bpy.ops.object.select_all(action='DESELECT')
  for o in objs:o.select_set(True)
  bpy.context.view_layer.objects.active=objs[0]
  if len(objs)>1:bpy.ops.object.join()
  objs[0].name=key

def normalize(height):
 bpy.context.view_layer.update()
 for o in bpy.context.scene.objects:
  if o.type=='MESH' and o.parent:
   matrix=o.matrix_world.copy();o.parent=None;o.matrix_world=matrix
 bpy.context.view_layer.update()
 pts=[o.matrix_world@Vector(c) for o in bpy.context.scene.objects if o.type=='MESH' for c in o.bound_box]
 if not pts:return
 lo=Vector([min(p[i] for p in pts) for i in range(3)]);hi=Vector([max(p[i] for p in pts) for i in range(3)]);scale=height/(hi.z-lo.z)
 center=Vector(((lo.x+hi.x)/2,(lo.y+hi.y)/2,lo.z))
 for o in bpy.context.scene.objects:
  if o.type=='MESH':o.location=(o.location-center)*scale;o.scale*=scale

def export(name,height=None,bake=True):
 if height:normalize(height)
 combine_and_ao(bake)
 path=OUT/(name+'.glb');path.parent.mkdir(parents=True,exist_ok=True)
 bpy.ops.export_scene.gltf(filepath=str(path),export_format='GLB',export_yup=True,export_apply=True,export_materials='EXPORT',export_animations=False,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_extras=True)
 return path.stat().st_size

def robot(g,l,kind,accessory):
 global FACE_STYLE
 FACE_STYLE=(g*2+l)%5
 reset();palette(g,l);body(kind,g,l);tool(accessory)
 id=f'g{g}-bai-{l}' if g>1 else f'bai-{l}'
 n=export('robots/'+id,2.55,True)
 print('ROBOT_DONE',id,kind,n,flush=True)
 return dict(id=id,grade=g,lesson=l,body=kind,tool=accessory,faceStyle="owl lenses" if kind=="owl" else ["round","oval","monocle","binocular","LED matrix"][FACE_STYLE],expression=(g*2+l)%6,eyeHue=(.48+g*.13+l*.043)%1,bytesRaw=n)

if '--sample' in ARGS:
 print(json.dumps(robot(1,1,'egg','camera')))
 bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'source-assets/robot-sample.blend'))
elif '--all' in ARGS:
 manifest=[]
 for g in range(1,6):
  for l in range(1,13):manifest.append(robot(g,l,BODIES[g-1][l-1],TOOLS[g-1][l-1]))
 (ROOT/'source-assets/robot-manifest.json').write_text(json.dumps(manifest,indent=2))
if '--tit' in ARGS:
 LEGACY_FACE=True
 reset();palette(0,0)
 MAT['accent'].node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=(.06,.43,.66,1)
 body('box',1,3);tube('Tit antenna',[(0,0,2.41),(0,0,2.63)],.035,'metal');uv('Tit antenna pearl',(0,0,2.68),(.09,.09,.09),'gold');export('mascot/tit',2.55,True);print('TIT_DONE',flush=True)
