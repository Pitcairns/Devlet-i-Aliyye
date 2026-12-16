import os,bpy as b, mathutils as m, math,sys,json
from mathutils import Vector
C=json.load(open('web.json'))
def pt(file,name):
 b.ops.wm.read_factory_settings(use_empty=True)
 b.ops.import_scene.gltf(filepath=os.path.abspath(file))
 s=b.context.scene;obs=[o for o in s.objects if o.type=='MESH']
 def counts():return sum(len(o.data.polygons) for o in obs)
 corners=[o.matrix_world@Vector(p) for o in obs for p in o.bound_box]
 mi=Vector(map(min,zip(*corners)));ma=Vector(map(max,zip(*corners)));center=(ma+mi)/2;size=max(ma-mi)
 print('BOUNDS',name,counts(),ma-mi,center,flush=True)
 total=counts()
 for o in obs:
  o.select_set(True)
  w=o.matrix_world.copy()
  o.parent=None;o.matrix_world=m.Matrix.Scale(2/size,4)@m.Matrix.Translation(-center)@w
  b.context.view_layer.objects.active=o
  if total>C['targetFaces'] and len(o.data.polygons)>250:
   d=o.modifiers.new('lower','DECIMATE');d.ratio=C['targetFaces']/total;d.use_collapse_triangulate=True
   b.ops.object.modifier_apply(modifier=d.name)
  o.name=name+str(obs.index(o))
 b.ops.object.select_all(action='DESELECT')
 for o in obs:o.select_set(True)
 b.context.view_layer.objects.active=obs[0]
 if len(obs)>1:b.ops.object.join()
 ob=b.context.view_layer.objects.active;ob.name=name
 b.ops.object.transform_apply(location=True,rotation=True,scale=True)
 print('RESULT',name,len(ob.data.polygons),ob.dimensions,flush=True)
 b.ops.export_scene.gltf(filepath=os.path.abspath('prep/'+name+'.glb'),export_format='GLB',use_selection=True,export_extras=False,export_animations=False,export_cameras=False,export_lights=False)
for f,n in C['sections'].items():
 try:
  if os.path.isfile(f+'.glb') and not os.path.isfile('prep/'+n+'.glb'):pt(f+'.glb',n)
 except Exception as e: print('FAIL',n,e,flush=True)
