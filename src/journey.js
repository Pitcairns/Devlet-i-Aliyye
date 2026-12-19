import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
window.openDiorama=function(canvas,id,phase=3){

 const display=id<0
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.toneMapping=T.ACESFilmicToneMapping
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(display?38:61,1,.005,115)
 const group=new T.Group()
 scene.add(group)
 const tint=id===0?0xc6a681:id===1?0x9dabba:0xaaceda
 scene.background=new T.Color(display?0x152222:tint)
 if(!display)scene.fog=new T.FogExp2(tint,.024)
 const sun=new T.DirectionalLight(0xffe6bc,3.2)
 sun.position.set(6,10,7);sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-14,right:14,top:15,bottom:-14,near:.1,far:65})
 sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0002
 scene.add(sun,new T.HemisphereLight(0xfff0d7,0xb5c0ca,1.65))
 const mats=new Map()
 function mat(c){
  if(typeof c==='object')return c
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.78}))
  return mats.get(c)
 }
 function add(geometry,color,x,y,z,parent=group){
  const m=new T.Mesh(geometry,mat(color))
  m.position.set(x,y,z);parent.add(m);m.castShadow=m.receiveShadow=true
  return m
 }
 const cube=new T.BoxGeometry()
 function box(x,y,z,w,h,d,c,p){
  const mesh=add(cube,c,x,y,z,p);mesh.scale.set(w,h,d);return mesh
 }
 function round(x,y,z,r,h,c,k=18,top=r,p){
  return add(new T.CylinderGeometry(top,r,h,k),c,x,y,z,p)
 }
 const wood=0x66412a,brick=0x973e24,stone=0xaf9680,ivory=0xeed6aa,iron=0x22343a,sea=0x175065,gold=0xd2a044
 const ground=(color=0x968267)=>box(0,-.18,0,66,.35,66,color)
 const arch=(x,z,w=4)=>{
  box(x,4.2,z,w+.6,.3,.8,ivory)
  for(const s of [-1,1]){
   round(x+s*w/2,2,z,.17,4,ivory)
   box(x+s*w/2,.2,z,.55,.4,.55,stone)
  }
  add(new T.TorusGeometry(w/2,.18,8,36,Math.PI),ivory,x,2,z)
 }
 function roof(x,y,z,w,d){
  for(const s of [-1,1])box(x,y,z+s*d/4,w+.7,.18,d*.58,brick).rotation.x=s*.38
 }
 function house(x,z,w,d,h,c){
  box(x,h/2,z,w,h,d,c);roof(x,h+.5,z,w,d)
  for(let y=1.5;y<h;y+=2.5)for(let i=-1;i<=1;i++){
   box(x+i*w*.29,y,z+d/2,.8,1.25,.12,iron)
   box(x+i*w*.29,y,z+d/2+.065,.055,1.24,.04,ivory)
  }
  for(const s of [-1,1])box(x+s*w*.49,h/2,z+d/2,.12,h,.16,wood)
 }
 let pivot,face,metal,env,layers=[],dialTexture,xr,dead=false,yaw=0,pitch=0
 const eye=new T.Vector3(0,1.65,7)
 function dial(size){
  const c=document.createElement('canvas');c.width=c.height=size
  const g=c.getContext('2d');g.scale(size/512,size/512);g.translate(256,256)
  const wash=g.createRadialGradient(-35,20,20,0,0,255)
  wash.addColorStop(0,'#fff7dd');wash.addColorStop(1,'#d7c396')
  g.fillStyle=wash;g.fillRect(-256,-256,512,512)
  g.fillStyle='#192d30';g.textAlign='center';g.textBaseline='middle'
  g.font='42px serif'
  for(let j=0;j<60;j++){
   g.rotate(Math.PI/30);g.fillRect(-1,-238,j%5?2:5,j%5?10:21)
   if(!(j%5)){g.save();g.translate(0,-182);g.rotate(-j*Math.PI/30);g.fillText((j/5||12).toLocaleString('ar-EG'),0,0);g.restore()}
  }
  g.font='20px serif';g.fillText('✧   ❧   ✧',0,101)
  for(const r of [246,210,140,135,22]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
  dialTexture?.dispose();dialTexture=tex
  face.material.map=tex;face.material.needsUpdate=true
 }
 if(display){
  const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
  env=pm.fromScene(room);scene.environment=env.texture;room.dispose();pm.dispose()
  metal=new T.MeshStandardMaterial({color:0xe6b04a,metalness:.91,roughness:.25})
  pivot=new T.Group();group.add(pivot)

  if(id===-2){
   round(0,-.12,0,.033,2.4,wood,32,.063,pivot)
   round(0,-1.32,0,.026,.13,metal,32,.035,pivot)
   for(let j=0;j<4;j++)round(0,.91+j*.045,0,.075,.026,metal,36,.075,pivot)
   const arc=new T.CatmullRomCurve3([[0,1.08,0],[-.14,1.21,.02],[.05,1.24,0],[.33,1.17,0],[.42,1.08,0]].map(v=>new T.Vector3(...v)))
   add(new T.TubeGeometry(arc,40,.068,16,false),metal,0,0,0,pivot)
   add(new T.SphereGeometry(.068,22,18),metal,.42,1.08,0,pivot)
  }else if(id===-3){
   const amber=new T.MeshStandardMaterial({color:0x963c15,roughness:.22})
   const bead=new T.SphereGeometry(.068,24,16),cord=[]
   for(let j=0;j<33;j++){
    const a=2*Math.PI*(j+.5)/33,x=.69*Math.sin(a),y=.78*Math.cos(a)-.29,z=.09*Math.sin(3*a)
    cord.push(new T.Vector3(x,y,z))
    add(bead,j%11===5?metal:amber,x,y,z,pivot)
   }
   add(new T.TubeGeometry(new T.CatmullRomCurve3(cord,true),128,.014,6,true),metal,0,0,0,pivot)
   round(0,.68,0,.086,.34,amber,32,.036,pivot)
   for(const y of [.53,.57,.84,.9])round(0,y,0,.09,.028,metal,24,.09,pivot)
   for(let j=-5;j<=5;j++)round(.014*j,1.11,0,.009,.42,metal,8,.01,pivot).rotation.z=-j*.045
  }
  else{
  layers=Array.from({length:4},()=>{const p=new T.Group();pivot.add(p);return p})
  const disc=(r,z,w,c,p)=>{const a=round(0,0,z,r,w,c,96,r,layers[p]);a.rotation.x=Math.PI/2;return a}
  disc(1,-.15,.22,metal,0)
  add(new T.TorusGeometry(.19,.035,12,48),metal,0,1.25,-.14,layers[0])
  round(0,1.04,-.14,.085,.2,metal,22,.085,layers[0])
  disc(.93,0,.07,wood,1)
  for(const [x,y,r] of [[-.35,.25,.39],[.3,.35,.23],[.14,-.27,.38],[-.44,-.45,.16]]){
   const gear=new T.Group();layers[1].add(gear);gear.position.set(x,y,.06)
   add(new T.TorusGeometry(r*.88,.04,6,40),metal,0,0,0,gear)
   for(let j=0;j<20;j++){
    const a=j*Math.PI/10
    box(r*Math.sin(a),r*Math.cos(a),0,.05,.1,.04,metal,gear).rotation.z=-a
    if(j%5===0)box(0,0,0,.055,r*1.65,.04,metal,gear).rotation.z=a
   }
  }
  face=add(new T.CircleGeometry(.875,128),new T.MeshStandardMaterial({roughness:.47,side:T.DoubleSide}),0,0,.16,layers[2])
  dial(1024)
  add(new T.TorusGeometry(.927,.08,16,96),metal,0,0,.16,layers[2])
  for(const a of [-1,.96]){
   const len=a<0?.69:.52
   box(-Math.sin(a)*len/2,Math.cos(a)*len/2,.19,.031,len,.018,iron,layers[3]).rotation.z=a
  }
  disc(.065,.21,.03,metal,3)
  }
  pivot.scale.setScalar(.025);eye.set(0,0,.122);pitch=.08
 }


 if(id===0){
  ground()
  for(let j=-4;j<=4;j++){
   const x=j*6
   box(x,3,-7,6,6,1.7,stone)
   for(let n=0;n<6;n++)box(x-2.5+n,6.35,-7,.6,.7,1.7,stone)
   if(j%2!==0){
    round(x,4,-6,2,8,stone,8)
    for(let n=0;n<10;n++)box(x+1.75*Math.sin(n*.628),8.35,-6+1.75*Math.cos(n*.628),.6,.7,.6,stone)
   }
  }
  box(0,1.85,-6,3,3.7,.3,wood)
  for(let i=0;i<6;i++)box(i*.48-1.2,1.85,-5.8,.07,3.6,.15,iron)
  for(const s of [-1,1])for(let i=0;i<4;i++)round(s*(4+i),1,i*3,1.6,2,ivory,14,.01)
 }else if(id===1){
  ground(0x87674c)
  for(const s of [-1,1]){
   box(s*8,1,-1,13.4,2,44,0x806248)
   for(let j=-8;j<7;j++){
    box(s*1.34,.9,j*2,.24,1.8,1.98,wood)
    box(s*1.18,1,j*2,.17,2.1,.19,0x412d22)
    for(let k=0;k<2;k++)box(s*1.55,2.1+k*.26,j*2,.9,.29,1.91,k?stone:0x9f8963)
   }
  }
  for(let j=-24;j<18;j++)box(0,0,j*.63,2.3,.1,.58,wood)
  box(0,1,-14,5,2,1,stone)
 }else if(id===2){
  ground(sea)
  for(let j=0;j<28;j++)box(0,.01,9-j*.57,2.9,.12,.54,wood)
  for(let j=-3;j<5;j++)for(const s of [-1,1])round(s*1.49,.12,j*2,.12,1.2,wood)
  box(0,.8,-9,16,2.3,4,iron)
  for(const s of [-1,1])round(s*7,1,-9,2,2,iron)
  box(0,2.65,-9,9,1.5,3,ivory)
  box(0,3.9,-9,5,1.2,2.6,wood)
  for(let i=-4;i<=4;i++)box(i,2.65,-7.49,.55,.66,.05,iron)
  for(const x of [-5,5])round(x,4.7,-9,.07,6,wood)
  round(0,5,-9,.64,2,iron);round(0,5,-9,.65,.36,brick)
  for(let i=-4;i<=4;i++)house(i*4,-22,4,3,3+(i&1),i%2?stone:ivory)
 }else if(id===3){
  ground(0x967f63)
  box(0,3,-6,14,6,1,ivory);roof(0,6,-6,15,4)
  for(let j=-6;j<=6;j++)for(let row=0;row<3;row++)box(j,row+1,-5.45,.9,.92,.16,wood)
  for(const s of [-1,1]){
   box(s*5,2,0,.4,4,13,ivory)
   for(let j=-2;j<4;j++)for(const x of [1.5,2.6,3.7]){
    box(s*x,.74,j*2,1,.16,.58,wood)
    for(const z of [-.21,.21])box(s*x,.38,j*2+z,.9,.76,.07,wood)
    box(s*x,.44,j*2+.69,.88,.12,.55,wood)
    box(s*x,.32,j*2+.89,.84,.64,.12,wood)
   }
  }
  box(0,.6,-4,2.4,1.2,1,wood);box(0,3,-5.31,1.9,1.22,.04,brick)
  box(0,4.6,0,11,.16,14,wood)
  for(let j=-2;j<3;j++)box(0,4.45,j*2,11,.18,.18,iron)
  scene.add(new T.HemisphereLight(0xffdca9,0xa76b43,1.8))
 }else if(id===4){
  ground()
  for(const s of [-1,1])for(let j=-4;j<4;j++){
   const shop=new T.Group();group.add(shop);shop.position.set(s*5,0,j*4);shop.rotation.y=-s*Math.PI/2
   box(0,2.4,0,4,4.8,3,j%2?ivory:stone,shop);box(0,1.4,1.51,3.4,2.8,.04,wood,shop)
   box(0,1,2,3.6,.19,1,wood,shop)
   for(let i=0;i<6;i++){
    box(i*.65-1.65,3,2.15,.65,.1,1.8,i%2?ivory:brick,shop).rotation.x=.26
    round(i*.55-1.38,1.38,2,.21,.6,i%2?gold:brick,10,.12,shop)
   }
  }
  arch(0,-11)
 }else if(id===5){
  ground(0x77835d)
  house(0,-7,11,7,5.5,ivory);box(0,1.5,-3.45,1.5,3,.25,wood)
  for(let j=-3;j<=3;j++)for(const s of [-1,1]){
   round(s*5,1.6,2*j,.16,3.2,wood)
   add(new T.SphereGeometry(1.25,12,10),0x52603c,s*5,3.4,2*j)
  }
 }else if(id===6){
  ground()
  box(0,6,-10,28,12,5,ivory)
  for(let j=-3;j<=3;j++)for(let k=0;k<3;k++){
   box(j*4,2+k*3.4,-7.42,1.8,2.5,.16,iron)
   box(j*4,3.4+k*3.4,-7.26,2.5,.22,.38,stone)
  }
  for(let j=-3;j<3;j++)arch(j*4+2,-6.8)
  eye.z=12
 }else 
  if(id===7){
   ground(0x95836d);eye.z=15;pitch=.12
   for(const s of [-1,1])box(s*9,.5,1,1,1,14,stone)
   if(phase>=1){
    box(0,.5,-10,21,1,10,stone)
    box(0,6,-10,17,10,6,stone)
    for(let j=-4;j<=4;j++)box(j*2.35,6,-6,.92,10,1,ivory)
    box(0,11.45,-8,21,1,9,stone)
   }
   if(phase>=2){
    box(0,.01,8,26,.1,17,ivory)
    for(let j=0;j<10;j++)box(0,.12*j+.1,-j*.5,19,.16,1,ivory)
   }
   if(phase>=3){
    box(0,12,-8,21,2,9,ivory)
    box(0,5,-6.8,3,8,.15,iron)
    for(const s of [-1,1])for(let i=0;i<6;i++)round(s*14,2,i*3-5,1.3,5,0x354f35,16,.22)
   }
  }else if(id>7){
   const hall=id===10,w=hall?8:5
   eye.set(0,1.7,5.4)
   ground(wood)
   for(let i=-16;i<=16;i++)box(i*.35,.002,0,.341,.015,15,i%3?0x70462c:0x794f34)
   for(let j=0;j<4;j++)box(0,.018+j*.006,0,6-j*.24,.01,9-j*.24,[brick,ivory,iron,0x722e28][j])
   box(0,4,-6,w*2,8,.25,ivory)
   box(0,6.6,0,w*2,.24,16,ivory)
   box(0,3.3,7,w*2,6.6,.25,stone)
   const glass=new T.MeshStandardMaterial({color:0xbad9dc,emissive:0x648292})
   for(const s of [-1,1]){
    const x=s*w
    box(x,3,0,.25,7,15,ivory)
    for(let j=-2;j<=2;j++){
     const z=j*2.6
     box(x*.97,2.85,z,.13,3.9,1.94,wood)
     box(x*.95,2.85,z,.12,3.7,1.8,glass)
     for(let n=0;n<3;n++)box(x*.93,2+n,z,.1,.047,1.82,wood)
     box(x*.93,2.8,z,.11,3.72,.05,wood)
     for(const a of [-1,1])round(x*.92,2.8,z+a,.24,5.4,brick,14,.32)
     if(hall){
      round(s*4.6,3.2,z,.36,6.4,ivory,32,.31)
      for(const y of [.4,5.7,6])round(s*4.6,y,z,.51,.19,gold)
     }
    }
   }
   for(const y of [.25,5.7,6])box(0,y,-5.8,2*w,.14,.24,gold)
   const lamp=new T.PointLight(0xffdb9c,46,16)
   lamp.position.set(0,4,0);scene.add(lamp)
   round(0,5.6,0,.052,2,gold)
   for(let j=0;j<16;j++){
    const a=j*Math.PI/8,r=hall?1.4:.6
    box(0,4.6,0,.034,.04,r*2,gold).rotation.y=a
    round(r*Math.sin(a),4.6,r*Math.cos(a),.08,.54,glass,8,.16)
   }
   if(id===8||id===9){
    for(let j=-2;j<=2;j++){
     box(j*1.56,2,-5.48,1.55,4,.43,wood)
     for(let l=0;l<6;l++){
      box(j*1.56,l*.59+.35,-5.2,1.55,.07,.38,wood)
      if(id===8)for(let k=-4;k<=4;k++)box(j*1.56+k*.15,l*.59+.63,-5.1,.135,.47-.025*(k%3),.15,[brick,iron,0x464328,gold][(k+l+4)%4])
     }
    }
    const d=id===8?1.48:4
    box(0,1,-1,3,.18,d,wood)
    for(const s of [-1,1])for(const a of [-1,1])box(s*1.36,.5,-1+a*(d/2-.14),.12,1,.12,wood)
    if(id===8){box(0,1.1,-.82,1,.03,.62,ivory);round(-1,1.23,-1,.12,.32,iron)}
    else for(const s of [-1,1])for(let j=-2;j<=1;j++){
     round(s,1.11,j-.5,.29,.03,ivory,30)
     box(s*1.87,.57,j-.5,.66,.16,.66,wood);box(s*2.16,.83,j-.5,.1,1.66,.66,wood)
    }
   }else if(id===11){
    box(0,.51,-2,2.5,.75,3.6,wood);box(0,1,-2,2.6,.4,3.72,ivory)
    box(0,1.2,-3.84,2.7,2.2,.19,wood);box(0,1.35,-3.26,1.84,.32,.72,0xfff8ea)
    for(const s of [-1,1]){
     box(2*s,.6,-3.4,1,1.2,1,wood)
     round(2*s,1.56,-3.4,.046,.74,gold);round(2*s,2,-3.4,.39,.45,ivory,28,.26)
    }
   }
  }

 const start=eye.z
 function draw(){
  if(dead||xr)return
  camera.position.copy(eye)
  if(display)pivot.rotation.set(pitch,yaw,0,'YXZ')
  else camera.rotation.set(pitch,yaw,0,'YXZ')
  renderer.render(scene,camera)
 }
 function fit(){
  const {clientWidth:w,clientHeight:h}=canvas
  if(!w||!h||xr)return
  camera.aspect=w/h
  camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw()
 }
 const obs=new ResizeObserver(fit);obs.observe(canvas);fit()
 let last
 canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);last=e}
 canvas.onpointermove=e=>{
  if(!last||!canvas.hasPointerCapture(e.pointerId))return
  yaw+=(e.clientX-last.clientX)*.009
  pitch=T.MathUtils.clamp(pitch+(e.clientY-last.clientY)*.008,-1.45,1.45)
  last=e;draw()
 }
 const move=k=>{
  if(k===0){eye.z=start;yaw=pitch=0}
  else if(Math.abs(k)===2)yaw-=k*.15
  else eye.z=T.MathUtils.clamp(eye.z+k*(display?.014:1),display?.082:[-4,-11,-5,-2,-9,-1,-2,2,1.2,2,-3,.5][id],display?.24:start+1)
  draw()
 }
 canvas.onkeydown=e=>{
  const k={ArrowRight:2,ArrowLeft:-2,ArrowUp:-1,ArrowDown:1,w:-1,s:1,a:-2,d:2}[e.key]
  if(k){e.preventDefault();move(k)}
 }
 async function enter(mode){
  const session=await navigator.xr.requestSession(mode)
  if(dead){session.end();return}
  xr=session
  const background=scene.background
  session.addEventListener('end',()=>{
   renderer.setAnimationLoop(null);xr=null;scene.background=background;group.position.set(0,0,0)
   if(!dead)fit()
  },{once:true})
  renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local')
  if(mode==='immersive-ar')scene.background=null
  group.position.set(0,display?0:-eye.y,display?-.35:-eye.z)
  camera.position.set(0,0,0);camera.rotation.set(0,0,0)
  try{await renderer.xr.setSession(session);renderer.setAnimationLoop(()=>renderer.render(scene,camera))}
  catch(e){await session.end();throw e}
 }
 return {move,enter,
  light(n){sun.position.x=n;draw()},
  precision(n){dial(n);draw()},
  patina(v){metal.color.setHex(v?0x586952:0xe6b04a);metal.roughness=v?.72:.25;draw()},
  split(n){layers.forEach((g,i)=>g.position.z=(i-1.5)*n*.8);yaw=n*.92;eye.z=.122+n*.061;draw()},
  dispose(){
   dead=true;obs.disconnect();renderer.setAnimationLoop(null);xr?.end()
   const bag=new Set()
   group.traverse(o=>{if(o.isMesh){bag.add(o.geometry);bag.add(o.material)}})
   bag.forEach(x=>x.dispose());env?.dispose();dialTexture?.dispose();sun.shadow.dispose()
   renderer.dispose();renderer.forceContextLoss()
  }}
}
