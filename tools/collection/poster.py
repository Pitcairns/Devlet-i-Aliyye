import os,bpy as b, mathutils as m, math,sys,json
from mathutils import Vector
C=json.load(open('web.json'))
def shot(name):
 b.ops.wm.read_factory_settings(use_empty=True)
 b.ops.import_scene.gltf(filepath=os.path.abspath('check/'+name+'.glb'))
 s=b.context.scene;obs=[o for o in s.objects if o.type=='MESH']
 ob=obs[0]
 if name=="selanik":ob.matrix_world=m.Matrix.Rotation(-math.pi/2,4,"X")@ob.matrix_world
 b.context.view_layer.update()
 pts=[ob.matrix_world@v.co for v in ob.data.vertices]
 mi=Vector(map(min,zip(*pts)));ma=Vector(map(max,zip(*pts)));center=(ma+mi)/2;size=max(ma-mi)
 print('VIEW',name,list(center),list(ma-mi),flush=True)
 pos=Vector([.42,-1,.37]).normalized()
 if name in ['selimiye','asariye','firin']:pos=Vector([.4,-1,.68]).normalized()
 if name in ['eyup','yafa']:pos=Vector([-.15,-1,.08]).normalized()
 b.ops.object.camera_add(location=center+pos*size*2)
 s.camera=b.context.object;s.camera.rotation_euler=(-pos).to_track_quat('-Z','Y').to_euler()
 s.camera.data.type='ORTHO';s.camera.data.ortho_scale=size*1.22
 s.render.engine='CYCLES';s.cycles.samples=2;s.cycles.max_bounces=2;s.cycles.use_denoising=False;s.render.resolution_x=560;s.render.resolution_y=560;s.render.resolution_percentage=100
 s.render.film_transparent=True;s.render.image_settings.file_format='PNG'
 s.world=b.data.worlds.new("studio");s.world.color=(.81,.81,.81)
 s.view_settings.view_transform='Standard'
 b.ops.object.light_add(type='SUN',location=(1,-4,4))
 b.context.object.data.energy=1.1;b.context.object.rotation_euler=(.6,-.5,.1)
 s.render.filepath=os.path.abspath("checkpost/"+name+".png");b.ops.render.render(write_still=True)
for name in C['sections'].values():
 if os.path.isfile('check/'+name+'.glb') and not os.path.isfile('checkpost/'+name+'.png'):shot(name)
