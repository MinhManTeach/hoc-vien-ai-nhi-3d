import sys,pathlib,math,json,bpy,bmesh
sys.path.insert(0,str(pathlib.Path(__file__).parent))
from build_assets import *
import build_assets as assets
def palette(g,l):
 global MAT
 assets.palette(g,l);MAT=assets.MAT

def gate(index):
 reset();palette(index+1,1)
 MAT['accent'].diffuse_color=(*[(.025,.4,.65),(.02,.5,.32),(.88,.42,.07)][index],1)
 MAT['accent'].node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=MAT['accent'].diffuse_color
 for s in [-1,1]:
  box('Ceramic plinth',(s*3,0,.18),(1.32,1.24,.36),'shell',.14)
  box('Sculpted pier',(s*3,0,1.95),(.83,.9,3.5),'accent',.25)
  box('Inlaid panel',(s*3,-.48,2.1),(.46,.1,2.6),'shell',.13)
  for j in range(4):uv('Pier indicator',(s*3,-.57,1.25+j*.45),(.075,.035,.075),'gold')
  torus('Pier crown',(s*3,0,3.52),.47,.07,'gold','Z')
  uv('Pier cap',(s*3,0,3.7),(.52,.5,.27),'pastel')
 # Sign deliberately below the crest, with front/back label planes added by app.
 box('Nameplate surround',(0,0,4.6),(6.25,.65,1.4),'gold',.16)
 box('Nameplate porcelain',(0,-.04,4.6),(6.0,.72,1.2),'shell',.14)
 if index==0:
  for r,mat in [(3.0,'shell'),(2.75,'accent')]:
   pts=[(math.cos(math.pi-i*math.pi/16)*r,0,3.5+math.sin(math.pi-i*math.pi/16)*r) for i in range(17)]
   tube('Observatory rainbow arch',pts,.22 if mat=='shell' else .11,mat)
  for s in [-1,1]:
   cyl('Optical eyepiece',(s*.55,-.12,6.8),.47,.65,'accent','Y');torus('Optical brass rim',(s*.55,-.49,6.8),.37,.055,'gold');uv('Optical lens',(s*.55,-.49,6.8),(.32,.06,.32),'dark');uv('Optical glint',(s*.55-.1,-.55,6.92),(.085,.015,.085),'eye')
   for i in range(3):torus('Hearing grille',(s*3,-.58,2.65),.13+i*.08,.018,'accent')
  star((0,-.13,7.5),.32)
 elif index==1:
  tube('Conversation bridge',[(-3,0,3.65),(-2.5,0,5.45),(0,0,5.85),(2.5,0,5.45),(3,0,3.65)],.31,'shell')
  for s in [-1,1]:
   o=box('Speech cloud',(s*1.2,0,6.5),(2.12,.6,1.15),'accent' if s>0 else 'pastel',.25);o.rotation_euler.y=s*.07
   tube('Speech tail',[(s*1.45,-.04,6.07),(s*1.78,-.04,5.72),(s*.9,-.04,6.02)],.13,'accent' if s>0 else 'pastel')
   for x in [-.4,0,.4]:uv('Speech dot',(s*1.2+x,-.34,6.5),(.095,.035,.095),'shell')
  for s in [-1,1]:tube('Signal mast',[(s*3,0,3.8),(s*3,0,4.6)],.045,'metal');uv('Signal globe',(s*3,0,4.7),(.17,.17,.17),'eye')
 else:
  # Swept roof is an authored solid mesh with bevel, rather than a flat triangle.
  verts=[(-3.8,-.9,5.45),(0,-.9,6.8),(3.8,-.9,5.45),(-3.8,.9,5.45),(0,.9,6.8),(3.8,.9,5.45)]
  me=bpy.data.meshes.new('Roof');me.from_pydata(verts,[],[(0,1,2),(3,5,4),(0,3,4,1),(1,4,5,2),(0,2,5,3)]);me.update();o=bpy.data.objects.new('Safety pavilion roof',me);bpy.context.collection.objects.link(o);finish(o,'Safety pavilion roof','accent');b=o.modifiers.new('Soft roof edges','BEVEL');b.width=.09;b.segments=3;bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=b.name)
  tube('Roof eave',[(-3.8,-.98,5.45),(0,-.98,6.8),(3.8,-.98,5.45)],.07,'gold')
  box('Shield plaque',(0,0,7.15),(1.13,.3,1.23),'shell',.28)
  for s in [-1,1]:uv('Heart crest',(s*.15,-.21,7.3),(.25,.1,.27),'pink')
  o=cone('Heart tip',(0,-.21,7.07),.32,.44,'pink',3);o.rotation_euler.y=math.pi
  for s in [-1,1]:uv('Guardian wing',(s*.72,.05,7.13),(.4,.14,.17),'gold')
 n=export(f'gates/zone-{index+1}',None,True);print('GATE_DONE',index,n,flush=True)

NATURE={'tree-round':('tree_default',4.0),'tree-tall':('tree_detailed',4.8),'tree-pine':('tree_pineTallA',4.6),'tree-pink':('tree_default_fall',3.5),'bush':('plant_bush',1.2),'flower-purple':('flower_purpleC',.9),'flower-yellow':('flower_yellowC',.9),'rock':('rock_largeA',.85),'fence':('fence_simpleHigh',1.2)}
if '--gates' in ARGS:
 for i in range(3):gate(i)
if '--nature' in ARGS:
 base=ROOT/'source-assets/kenney/nature/Models/OBJ format'
 for name,(original,height) in NATURE.items():
  path=base/(original+'.obj')
  if not path.exists():print('MISSING',path);continue
  reset();bpy.ops.wm.obj_import(filepath=str(path))
  # Preserve Kenney palette, add softly rounded edges and smooth lighting.
  for o in list(bpy.context.scene.objects):
   if o.type!='MESH':continue
   bpy.context.view_layer.objects.active=o
   b=o.modifiers.new('Soft toy bevel','BEVEL');b.width=.025;b.segments=2;bpy.ops.object.modifier_apply(modifier=b.name)
   for p in o.data.polygons:p.use_smooth=True
   for m in o.data.materials:
    if m and m.use_nodes:
     bsdf=m.node_tree.nodes.get('Principled BSDF')
     if bsdf:bsdf.inputs['Roughness'].default_value=.65
  if name=='tree-pink':
   for m in bpy.data.materials:
    if m.use_nodes:
     b=m.node_tree.nodes.get('Principled BSDF')
     if b:
      c=b.inputs['Base Color'].default_value
      if c[0]>.35 and c[1]>.1:b.inputs['Base Color'].default_value=(.93,.48,.61,1)
  n=export('nature/'+name,height,True);print('NATURE_DONE',name,n,flush=True)
if '--cloud' in ARGS:
 reset();bpy.ops.import_scene.gltf(filepath=str(ROOT/'source-assets/kenney/cloud.glb'))
 for o in list(bpy.context.scene.objects):
  if o.type=='MESH':
   bpy.context.view_layer.objects.active=o
   bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.0001);bmesh.ops.recalc_face_normals(bm,faces=list(bm.faces));bm.to_mesh(o.data);bm.free()
   sub=o.modifiers.new('Cloud softness','SUBSURF');sub.levels=1;bpy.ops.object.modifier_apply(modifier=sub.name)
   for p in o.data.polygons:p.use_smooth=True
   for m in o.data.materials:
    if m and m.use_nodes:
     bs=m.node_tree.nodes.get('Principled BSDF')
     if bs:bs.inputs['Roughness'].default_value=.95
 export('nature/cloud',2.6,True);print('CLOUD_DONE',flush=True)
