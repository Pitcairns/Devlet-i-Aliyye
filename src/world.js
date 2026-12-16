import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
const V=(...a)=>new T.Vector3(...a),pi=Math.PI
const gold=0xb99454,ivory=0xd4c19b,lead=0x465964,night=0x15232a
function dispose(ob){
 const resources=new Set()
 ob.traverse(m=>{if(m.geometry)resources.add(m.geometry)
 for(const mat of [m.material].flat().filter(Boolean)){resources.add(mat);for(const v of Object.values(mat))if(v?.isTexture)resources.add(v)}})
 resources.forEach(v=>v.dispose())
}
function kit(parent){
 const mats=new Map()
 function add(g,x,y,z,c){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:c===gold?.26:.78,metalness:c===gold?.7:.06}))
  const o=new T.Mesh(g,mats.get(c));o.position.set(x,y,z);parent.add(o);return o
 }
 const box=(x,y,z,w,h,d,c)=>add(new T.BoxGeometry(w,h,d),x,y,z,c)
 const cyl=(x,y,z,r,h,c,t=r,n=24)=>add(new T.CylinderGeometry(t,r,h,n),x,y,z,c)
 const dome=(x,y,z,r,c=lead)=>add(new T.SphereGeometry(r,36,16,0,2*pi,0,pi/2),x,y,z,c)
 const arch=(x,y,z,r,c)=>add(new T.TorusGeometry(r,.085,6,26,pi),x,y,z,c)
 return {add,box,cyl,dome,arch}
}
function batch(g){
 const buckets=new Map()
 for(const m of [...g.children]){
  if(!m.isMesh||m.material.transparent)continue
  m.updateMatrix()
  const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry
  geo.applyMatrix4(m.matrix)
  if(!buckets.has(m.material))buckets.set(m.material,[])
  buckets.get(m.material).push(geo)
  g.remove(m);if(geo!==m.geometry)m.geometry.dispose()
 }
 for(const [mat,geos]of buckets){g.add(new T.Mesh(mergeGeometries(geos),mat));geos.forEach(t=>t.dispose())}
}
function minaret(k,x,z,y=0){
 k.cyl(x,y+2.35,z,.22,4.7,ivory,.14)
 k.cyl(x,y+3.45,z,.17,.22,gold,.34)
 k.cyl(x,y+3.65,z,.34,.2,ivory)
 k.cyl(x,y+5.23,z,.23,1.15,lead,0)
 k.cyl(x,y+5.83,z,.034,.22,gold,.01)
}
function building(parent){
 const parts=Array.from({length:7},()=>{const p=new T.Group();parent.add(p);return p})
 let k=kit(parts[0])
 k.box(0,.1,0,5.1,.2,5.5,0xa08c70)
 for(let i=0;i<3;i++)k.box(0,.21+i*.08,.05,4.8-i*.25,.09,5.25-i*.27,ivory)
 k=kit(parts[1])
 for(const z of [-1.52,1.52])for(const x of [-1.52,1.52]){
 k.box(x,1.5,z,.38,2.2,.38,ivory);k.box(x,2.6,z,.5,.16,.5,gold)
 }
 for(let i=0;i<4;i++){
 const a=i*pi/2
 for(let j=-4;j<=4;j++){
 if(i===0&&Math.abs(j)<2)continue
 const x=1.65*Math.sin(a)+j*.34*Math.cos(a),z=1.65*Math.cos(a)-j*.34*Math.sin(a)
 k.box(x,1.51,z,.36,2.15,.22,ivory).rotation.y=a
 if(j%2===0)k.box(x,1.52,z,.17,.73,.265,night).rotation.y=a
 }}
 k=kit(parts[2])
 for(let i=0;i<4;i++){const a=i*pi/2,x=1.52*Math.sin(a),z=1.52*Math.cos(a)
 k.arch(x,2.6,z,1.52,ivory).rotation.y=a
 k.box(x,2.6,z,3.54,.12,.43,gold).rotation.y=a}
 k=kit(parts[3]);k.cyl(0,3.3,0,2.24,1.3,ivory,1.77,8).rotation.y=pi/8
 k.cyl(0,4.06,0,1.78,.45,ivory,1.78,32)
 for(let i=0;i<24;i++){let a=2*pi*i/24;k.box(1.76*Math.sin(a),4.05,1.76*Math.cos(a),.12,.25,.12,night).rotation.y=a}
 k=kit(parts[4]);k.dome(0,4.28,0,1.78).scale.y=.72;k.cyl(0,5.64,0,.052,.48,gold,.008)
 k=kit(parts[5]);for(let i=-1.5;i<2;i++){k.cyl(i,1.36,2.23,.075,1.98,ivory);k.cyl(i,2.28,2.23,.14,.12,gold)}
 k.box(0,2.37,2.13,3.3,.14,.98,ivory)
 for(let i=-1;i<=1;i++){k.dome(i,2.41,2.15,.49);k.arch(i,1.89,2.23,.46,ivory)}
 k=kit(parts[6]);minaret(k,-1.92,1.45,.42);k.box(0,1.47,1.6,1.06,2.02,.16,0x513322)
 parts.forEach(batch);return parts
}
function hall(scene){
 const g=new T.Group();scene.add(g)
 const k=kit(g)
 k.box(0,-.09,-7,8,.18,27,0x463c30).material.roughness=.24
 k.box(0,5.47,-7,8,.2,27,0x27201f)
 k.box(0,2.64,-20,8,5.5,.2,night)
 for(let i=0;i<3;i++){
 const z=-i*6,c=[0x24414b,0x613d34,0x304c42][i]
 for(const sign of [-1,1]){
 k.box(3.95*sign,2.6,z-1.6,.12,5.5,8,c)
 k.box(3.8*sign,.44,z-1.6,.31,.89,8,0x372b25)
 k.box(3.75*sign,1,z-1.6,.36,.065,8,gold)
 k.box(.99*sign,.014,z-1.6,.05,.01,8,gold)
 }
 for(let j=0;j<3;j++){
 const x=j===0?-2.28:j===1?2.28:-2.28,d=z-j*2
 k.box(x,.46,d,1.42,.9,1.42,0x302722)
 k.box(x,.93,d,1.54,.065,1.54,gold)
 k.box(x,.97,d,1.49,.045,1.49,0x776551)
 k.box(x,2.96,d,1.56,.09,1.56,gold)
 for(const u of [-.74,.74])for(const v of [-.74,.74])k.cyl(x+u,1.98,d+v,.014,2,gold)
 const glass=k.box(x,1.98,d,1.49,1.96,1.49,0xd4ede7)
 glass.material.transparent=true;glass.material.opacity=.085;glass.material.depthWrite=false;glass.material.roughness=.06;glass.material.metalness=.6
 k.cyl(x,4.97,d,.12,.76,gold)
 k.cyl(x,4.55,d,.36,.25,0xffdb94,.12).material.emissive.set(0xffe6bc)
 const spot=new T.SpotLight(0xffdfa6,22,6,.47,.68)
 spot.position.set(x,4.48,d);spot.target.position.set(x,1,d);scene.add(spot,spot.target)
 }
 for(const x of [-1.82,1.82]){
 k.cyl(x,1.59,z-5.17,.155,3.2,ivory)
 k.cyl(x,3.11,z-5.17,.22,.21,gold,.3)
 }
 k.arch(0,3.16,z-5.17,1.82,gold)
 for(const x of [-2.92,2.92])k.box(x,2.68,z-5.17,2,5.4,.28,c)
 }
 batch(g)
}
function city(scene,num,tint){
 const g=new T.Group();scene.add(g)
 const k=kit(g),desert=[4,5,6].includes(num)
 k.box(0,-.18,-10,65,.35,65,0xa3917c)
 for(let j=0;j<60;j++)for(let i=0;i<9;i++)k.box((i-4)*.69+(j%2)*.34,0,6-j*.56,.68,.022,.55,[0xae9881,0xbaa995,0xc3b3a5][(i+j*j)%3])
 for(let j=0;j<10;j++)for(const side of [-1,1]){
 if((num===2||num===7)&&side===-1)continue
 const z=4-j*3.35,x=5.1*side,c=[ivory,tint,0xcfa780,0xf1dfba][(num+j+(side+1))%4],ht=2.7+.35*((j+num+side+2)%4)
 k.box(x,ht/2,z,4,ht,3.26,c)
 k.box(x,ht,z,4.45,.14,3.53,0x744938)
 if(!desert)k.cyl(x,ht+.5,z,2.85,1,0x944f37,.28,4).rotation.y=pi/4
 for(let i=-1;i<=1;i++){
 k.box(side*3.07,ht-.83,z+i*.86,.1,.91,.56,0x392d28)
 k.box(side*3.01,ht-.83,z+i*.86,.04,.68,.39,0x81a3ab)
 k.box(side*2.99,ht-.83,z+i*.86,.05,.78,.045,0x352624)
 }
 k.box(side*3.06,.87,z,.14,1.74,1.07,0x4e3123)
 for(let i=0;i<7;i++)k.box(side*2.59,2.02,z+(i-3)*.4,1.23,.07,.39,i%2?ivory:j%2?0x476967:0x9b483b).rotation.z=side*.28
 for(let i of [-1,1])k.cyl(side*2.02,.9,z+i*1.35,.037,1.86,0x604226)
 if(j%2===0){k.box(side*2.6,.36,z,1,.7,2,0x795742)
 for(let i=-2;i<=2;i++)k.dome(side*2.5,.73,z+i*.34,.2,[0xb58029,0x6a7529,0x853825][(i+2+num)%3])}
 }
 for(let j=0;j<3;j++){
 if([1,2,3,4,5,6,7,8].includes(num))continue
 const z=-3-j*7
 if((j+num)%3===1){
 for(const x of [-1.7,1.7])k.cyl(x,1.75,z,.16,3.5,ivory)
 k.arch(0,3.5,z,1.7,ivory)
 }else if((j+num)%3===2){
 k.cyl(-1.28,.6,z,.43,1.2,ivory);k.dome(-1.28,1.2,z,.49);k.cyl(-1.28,.17,z,.75,.32,0xcdb795)
 }else{
 k.cyl(1.4,1.32,z,.07,2.6,0x665036);k.dome(1.4,2.55,z,.69,0xb65c34)
 }
 }
 // Each street is a contemporary educational set, not a surveyed route.
 if(num===0){
  for(let i=0;i<5;i++)for(let j=0;j<4;j++)k.dome((i-2)*1.46,3.55,-22.6-j*1.35,.72)
  for(let i=0;i<5;i++){const z=1-i*5;k.cyl(-1.75,2,z,.085,4,0x645036);k.dome(-1.75,1.3,z,.39,0x284737).scale.y=7}
 }else if(num===1){
  for(let i=0;i<4;i++){const z=-i*5-2;for(let s of [-1,1])k.cyl(1.97*s,1.64,z,.155,3.32,ivory);k.arch(0,3.28,z,1.97,ivory)}
  for(const s of [-1,1]){minaret(k,s*4,-18,1);minaret(k,s*4,-21,1)}
 }else if(num===2||num===7){
  k.box(-8.55,.026,-8,13,.025,33,0x38778e).material.roughness=.15
  k.box(-2,.07,-8,.14,.12,32,ivory)
  for(let i=0;i<7;i++){
   k.cyl(-1.86,.34,2-i*4,.09,.69,0x673f27)
  }
  if(num===7){
   const x=.14,z=-6
   k.box(x,1.85,z,1.25,3.7,1.25,ivory)
   for(let j=0;j<4;j++)k.box(x,.13+j*1.29,z,1.58,.14,1.58,0xbf8651)
   k.cyl(x,4.35,z,.76,.98,ivory,.52,8);k.dome(x,4.82,z,.52)
   const face=k.cyl(x,3.13,z+.645,.39,.04,0xffeed3);face.rotation.x=pi/2
   k.box(x,3.22,z+.68,.043,.27,.03,night)
   k.box(x+.115,3.1,z+.68,.28,.036,.03,night).rotation.z=-.42
   k.cyl(x,5.38,z,.024,.33,gold)
  }
 }else if(num===3){
  for(let j=0;j<6;j++){
   const x=(-1)**j*1.52,z=-3*j;k.cyl(x,.85,z,.24,1.7,0x703e26,.18,8)
   k.cyl(x,2.03,z,.82,.77,0x45736a,.14,8);k.cyl(x,.33,z,.56,.52,0xac9673,.56,8)
  }
  for(let j=0;j<6;j++)k.cyl(-1.4+j*.56,1.68,-20,.13,3.36,ivory)
  k.box(0,3.4,-20,3.5,.18,2,0x784c35)
 }else if(num===4||num===5){
  for(let j=0;j<8;j++){
   const z=1-j*3
   if(num===4){
    k.arch(0,3.4,z,3.12,0x553321)
    for(let n=0;n<8;n++)k.box(0,4.9,z-(n*.35),6.32,.08,.28,n%2?0xa35b35:0x99512e)
   }else{
    const x=(j%2?1:-1)*1.66
    k.cyl(x,2,z,.12,4,0x975e3e,.068)
    for(let n=0;n<8;n++){
     const a=n*pi/4
     const leaf=k.dome(x+.55*Math.sin(a),3.7,z+.55*Math.cos(a),.16,0x566534);leaf.scale.z=5.1;leaf.rotation.y=a
    }
   }
  }
 }else if(num===6||num===8){
  for(let s of [-1,1]){
   k.box(s*2.35,2.2,-4,1.86,4.4,1.52,ivory)
   for(let j=0;j<4;j++)k.box(s*(1.64+j*.48),4.59,-4,.24,.39,1.5,ivory)
   k.cyl(s*2.84,2.42,-4,.65,4.84,ivory,.65,8)
  }
  k.arch(0,2.21,-3.18,1.43,0xac8954)
  k.box(0,4.08,-4,3.21,.69,1.45,ivory)
  if(num===6){k.dome(0,4.83,-23,2.2,gold);k.cyl(0,3,-23,2.34,3.7,0x2d6877,2.34,8)}
  else{for(let j=0;j<3;j++)k.box(0,3.31+j*.11,-13-j*2,4.3,.27,.4,0x9d6943)}
 }
 k.box(0,1.75,-25,7,3.5,5,ivory)
 k.dome(0,3.5,-25,2.5,num===6?gold:lead)
 minaret(k,-3,-23);if(num%2===1)minaret(k,3,-23)
 batch(g)
}
function normalize(obj,key,height){
 if(key==='selanik')obj.rotation.x=-pi/2
 const b=new T.Box3().setFromObject(obj,true),size=b.getSize(V()),scale=height/Math.max(...size.toArray()),center=b.getCenter(V())
 obj.scale.multiplyScalar(scale);obj.position.copy(center).multiplyScalar(-scale)
 const group=new T.Group();group.add(obj);group.userData.h=size.y*scale;return group
}
// Planar mapping after batching keeps the scale of plaster, wood and stone consistent across facades.
function citySurfaces(root,tint,refresh){
 const maps=new Map(),loader=new T.TextureLoader()
 function texture(name){
  if(!maps.has(name)){
   const tex=loader.load('horizons/bosphorus/'+name+'.webp',refresh)
   tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
   maps.set(name,tex)
  }
  return maps.get(name)
 }
 root.traverse(m=>{
  if(!m.isMesh)return
  const mat=m.material,c=mat.color.getHex()
  m.castShadow=true;m.receiveShadow=true
  if(c===0x81a3ab)mat.name='lit-glass'
  if([0x944f37,0x744938,0x465964].includes(c))mat.name='roof'
  if([0x284737,0x566534].includes(c))mat.name='trees'
  if([0xae9881,0xbaa995,0xc3b3a5].includes(c))mat.name='road'
  if(mat.name)mat.userData.base=mat.color.clone()
  let type
  if([0xae9881,0xbaa995,0xc3b3a5,0xa3917c].includes(c))type='block'
  if([ivory,0xcfa780,0xf1dfba,tint].includes(c))type='plaster'
  if([0x744938,0x392d28,0x352624,0x4e3123,0x795742,0x553321].includes(c))type='wood'
  if([0xac9673,0xac8954,0xcdb795].includes(c))type='stone'
  if(!type)return
  mat.map=texture(type);mat.color.multiplyScalar(type==='wood'?2:1.55)
  const {position:p,normal:n,uv}=m.geometry.attributes
  const tile=type==='block'?2.8:type==='wood'?1.5:2
  for(let i=0;i<p.count;i++){
   const flat=Math.abs(n.getY(i))>.65
   uv.setXY(i,(!flat&&Math.abs(n.getX(i))>.65?p.getZ(i):p.getX(i))/tile,(flat?p.getZ(i):p.getY(i))/tile)
  }
 })
}
// Animated elements are separate from the static architecture and its shadow pass.
function streetLife(root,num){
 const boats=[],walkers=[]
 if([2,7].includes(num))for(let i=0;i<7;i++){
  const boat=new T.Group(),k=kit(boat)
  boat.position.set(-4.5-i%2,0,2-i*4)
  k.cyl(0,.18,0,.54,.39,0x613e28,.71,10).scale.z=2.2
  k.cyl(0,1.95,0,.028,3.7,0x56391c)
  const sail=k.add(new T.CircleGeometry(1.37,3),0,2.4,.18,0xf2e5cc)
  sail.rotation.y=1.12;sail.material.side=T.DoubleSide;sail.scale.x=.64
  root.add(boat);boats.push(boat)
 }
 for(let i=0;i<3;i++){
  const person=new T.Group(),k=kit(person),cloth=[0x5b3931,0x2d5153,0x8c653c][(i+num)%3]
  k.cyl(0,.96,0,.226,.84,cloth,.17,12)
  k.cyl(0,.96,0,.208,.085,0xbe9561)
  k.cyl(0,1.49,0,.109,.26,0x935e42,.123,12)
  k.cyl(0,1.64,0,.137,.126,0xe6cf9e,.106,12)
  k.dome(0,1.69,0,.11,0xf1dfba).scale.y=.48
  const limbs=[]
  for(const s of [-1,1]){
   const leg=new T.Group(),arm=new T.Group()
   person.add(leg,arm);leg.position.set(.085*s,.64,0);arm.position.set(.19*s,1.31,0)
   const l=kit(leg),a=kit(arm)
   l.cyl(0,-.28,0,.067,.58,0x392a22,.09,9)
   l.box(0,-.574,.036,.13,.09,.21,0x281e16)
   a.cyl(0,-.245,0,.074,.5,cloth,.065,9)
   a.cyl(0,-.55,0,.049,.12,0x935e42)
   arm.rotation.z=s*.1;limbs.push([leg,arm,s])
  }
  // Soft contact under the moving figure.
  const pad=new T.Mesh(new T.CircleGeometry(.33,18),new T.MeshBasicMaterial({color:0x1e130a,transparent:true,opacity:.22,depthWrite:false}))
  pad.rotation.x=-pi/2;pad.position.y=.024;person.add(pad)
  root.add(person);walkers.push({person,limbs})
 }
 const positions=new Float32Array(1050*3)
 for(let i=0;i<positions.length;i+=3){
  positions[i]=Math.random()*12-6;positions[i+1]=Math.random()*9;positions[i+2]=Math.random()*31-24
 }
 const geometry=new T.BufferGeometry(),dots=new T.PointsMaterial({color:0xe9f3ff,transparent:true,depthWrite:false})
 geometry.setAttribute('position',new T.BufferAttribute(positions,3))
 const particles=new T.Points(geometry,dots);particles.frustumCulled=false;particles.visible=false;root.add(particles)
 let clock=0
 function tick(dt,weather){
  clock+=dt
  boats.forEach((g,i)=>{g.position.y=.046*Math.sin(clock*1.7+i);g.rotation.z=.049*Math.sin(clock*1.2+i)})
  walkers.forEach(({person,limbs},i)=>{
   const a=clock*(.79+i*.043)+[5,15,32][i],d=a%42
   const phase=a*6.7
   person.position.set(i===1?-.86:.89,.019+.021*Math.abs(Math.sin(phase)),d<21?2-d:d-40)
   person.rotation.y=d<21?pi:0
   for(const [leg,arm,s] of limbs){leg.rotation.x=s*.38*Math.sin(phase);arm.rotation.x=-s*.27*Math.sin(phase)}
  })
  particles.visible=weather===1||weather===2
  if(!particles.visible)return
  const snow=weather===2
  dots.size=snow?.041:.022;dots.opacity=snow?.85:.53
  for(let i=0;i<positions.length;i+=3){
   positions[i+1]-=dt*(snow?.83:7.6)*(1+(i%7)*.055)
   if(positions[i+1]<0)positions[i+1]+=9
   if(snow)positions[i]+=dt*.28*Math.sin(clock+i)
  }
  geometry.attributes.position.needsUpdate=true
 }
 tick(0,0)
 return tick
}
window.divanWorld=function(canvas,mode,still,signal){
 let renderer
 try{renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'})}catch{return null}
 const camera=new T.PerspectiveCamera(42,1,.03,100),scene=new T.Scene(),loader=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));renderer.toneMapping=T.ACESFilmicToneMapping
 renderer.toneMappingExposure=1.19
 const room=new RoomEnvironment(),pm=new T.PMREMGenerator(renderer),env=pm.fromScene(room,.05)
 scene.environment=env.texture;scene.environmentIntensity=.46;pm.dispose();room.dispose()
 const pivot=new T.Group();scene.add(pivot)
 const key=new T.DirectionalLight(0xffe1b5,2.3);key.position.set(-4,7,5)
 const skyLight=new T.HemisphereLight(0xffedd7,0xa28b7e,1.22)
 scene.add(key,skyLight)
 const model=mode==='hall',town=mode==='cities',build=mode==='build'
 if(model){hall(scene);scene.fog=new T.Fog(0x191615,6,27)}
 let daylight=0,weather=0,season=0,animateTown,elapsed=0,lightStep=-1,windows=[]
 if(town){
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false;key.castShadow=true
  key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.018;key.shadow.bias=-.0002
  Object.assign(key.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.5,far:65})
  key.shadow.camera.updateProjectionMatrix();key.target.position.set(0,0,-9);scene.add(key.target)
 }
 function climate(hour,conditions,quarter=season){
  daylight=hour;weather=conditions;season=quarter;windows=[];lightStep=-1
  if(hour===3)hour=0
  const soft=weather!==0
  scene.background=new T.Color([0x96bfd7,0xe39771,0x101b35][hour])
  if(soft)scene.background.lerp(new T.Color(hour===2?0x35425c:0xbac6cc),.62)
  scene.fog=new T.Fog(soft?scene.background:[0xe2d6c5,0xe39c7c,0x15233c][hour],weather===3?2:8,[44,29,25,17][weather])
  scene.environmentIntensity=[.41,.29,.12][hour]
  skyLight.color.setHex([0xffedd7,0xffd0ae,0x8db7ff][hour]);skyLight.intensity=[1.36,.98,.69][hour]
  key.color.setHex([0xffe6c6,0xffab64,0x9ac4ff][hour]);key.intensity=[2.6,3,.77][hour]*(soft?.39:1)
  key.position.set(-7,[21,7,17][hour],3)
  current.traverse(m=>{
   const mat=m.material
   if(mat?.name==='roof')mat.color.copy(mat.userData.base).lerp(new T.Color(0xe4edf0),season===3?.9:0)
   if(mat?.name==='trees')mat.color.setHex([0x355238,0x74a258,0x995025,0x88978a][season])
   if(mat?.name==='road'){
    mat.color.copy(mat.userData.base).multiplyScalar(1.55)
    if(season===3)mat.color.lerp(new T.Color(0xeff4f9),.67)
    mat.roughness=weather===1?.26:.85
   }
   if(mat?.name==='lit-glass'){
    windows.push(mat)
    m.material.emissive.setHex(0xffa041);m.material.emissiveIntensity=[0,.58,1.55][hour]
    m.material.color.setHex(hour===0?0x81a3ab:0x493325)
   }
  })
  if(daylight===3)cycle(0)
  animateTown(0,weather);renderer.shadowMap.needsUpdate=true;renderSoon()
 }
 function cycle(dt){
  elapsed=(elapsed+dt)%60
  const phase=elapsed*pi/30,elevation=Math.cos(phase),day=T.MathUtils.smoothstep(elevation,-.25,.25)
  const dusk=Math.exp(-elevation*elevation*24),cloud=weather!==0
  scene.background.setHex(0x101b35).lerp(new T.Color(cloud?0xb3bfc9:0x96bfd7),day).lerp(new T.Color(0xe49771),dusk*.82)
  scene.fog.color.copy(scene.background);scene.environmentIntensity=.12+.29*day
  skyLight.intensity=.69+.67*day;skyLight.color.setHex(0x8db7ff).lerp(new T.Color(0xffedd7),day)
  key.color.setHex(0x9ac4ff).lerp(new T.Color(0xffe6c6),day).lerp(new T.Color(0xffad6a),dusk)
  key.intensity=(.77+1.83*day)*(cloud?.39:1)
  for(const mat of windows){mat.emissiveIntensity=1.55*(1-day)}
  if(lightStep!==Math.floor(elapsed*3)){
   lightStep=Math.floor(elapsed*3);key.position.set(17*Math.sin(phase),5+16*Math.abs(elevation),3)
   renderer.shadowMap.needsUpdate=true
  }
 }
 const walk=scene.children.slice()
 const stages=build?building(pivot):[]
 if(build){pivot.position.set(0,-2.8,0);pivot.rotation.y=-.45}
 let disposed=false,frame=0,last=0,dirty=true,detail=false,index=-1,stop=0,cityNum=-1,version=0,drag,auto=!still,dist=0,az=0,tilt=.2
 let current=null,goal=V(),gaze=V(),look=V(),fov=1,cast=0
 const cache=new Map()
 function removeItem(item){if(item){item.removeFromParent();dispose(item)}}
 function renderSoon(){dirty=true;if(!frame&&!disposed&&!document.hidden)frame=requestAnimationFrame(draw)}
 function resize(){
  let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return
  camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);renderSoon()
 }
 const obs=new ResizeObserver(resize);obs.observe(canvas);resize()
 function frameAt(jump){
  if(build||detail){
   const radius=(build?10.3:3.58)*fov*Math.max(1,1/camera.aspect)
   goal.set(Math.sin(az)*radius*Math.cos(tilt),Math.sin(tilt)*radius,Math.cos(az)*radius*Math.cos(tilt));gaze.set(0,0,0)
  }else if(town){
   goal.set(0,1.64,2-stop*7+dist);gaze.set(4*Math.sin(az),1.9+tilt*2,goal.z-4*Math.cos(az))
  }else{
   const side=index%3===1?1:-1,z=-index*2
   goal.set(side*.41,1.72,z+1.48+dist);gaze.set(side*2.28+az,1.72+tilt,z)
  }
  if(jump||still){camera.position.copy(goal);look.copy(gaze)}
  renderSoon()
 }
 function draw(now){
  frame=0;if(disposed||document.hidden)return
  let dt=Math.min(.08,(now-last)/1000);last=now
  const factor=1-Math.exp(-dt*7)
  const moving=camera.position.distanceToSquared(goal)+look.distanceToSquared(gaze)>.000001
  if(moving){camera.position.lerp(goal,factor);look.lerp(gaze,factor)}
  const spin=auto&&!drag&&(detail||build)
  if(spin)pivot.rotation.y+=dt*.15
  const alive=town&&!still&&animateTown
  if(alive)animateTown(dt,weather)
  if(town&&daylight===3)cycle(dt)
  if(dirty||moving||spin||alive){camera.lookAt(look);renderer.render(scene,camera);dirty=false}
  if(moving||spin||alive||town&&daylight===3)renderSoon()
 }
 function fetchMesh(id,path){
  if(cache.has(id))return
  const ticket={};cache.set(id,ticket)
  loader.load('divan/models/'+path+'.glb',result=>{
   if(disposed||cache.get(id)!==ticket){dispose(result.scene);return}
   const group=normalize(result.scene,path,1.3);ticket.obj=group
   if(path==='eyup')group.rotation.y=.1
   if(detail&&id===index){pivot.add(group);group.position.set(0,0,0);group.scale.setScalar(1.4)}
   else{group.visible=!detail;scene.add(group);group.position.set(id%3===1?2.28:-2.28,1.02+group.userData.h/2,-id*2);group.rotation.y=id%3===1?-.7:.7}
   if(id===index)signal('ready')
   renderSoon()
  },undefined,()=>{if(cache.get(id)===ticket){cache.delete(id);if(id===index)signal('error')}})
 }
 function gallery(i,close,files){
  const first=index===-1
  detail=close;index=i;auto=!still;az=0;tilt=close?.24:.04;fov=1;dist=0;pivot.rotation.y=0
  for(const ob of walk)if(ob!==pivot&&ob!==key&&!ob.isHemisphereLight)ob.visible=!close
  scene.fog=close?null:new T.Fog(0x191615,6,27)
  for(const [id,t]of cache){
   if(Math.floor(i/3)!==Math.floor(id/3)){removeItem(t.obj);cache.delete(id);continue}
   const g=t.obj;if(!g)continue
   if(close&&id===i){pivot.add(g);g.position.set(0,0,0);g.scale.setScalar(1.4);g.rotation.y=0}
   else{scene.add(g);g.visible=!close;g.position.set(id%3===1?2.28:-2.28,1.02+g.userData.h/2,-id*2);g.scale.setScalar(1);g.rotation.y=id%3===1?-.7:.7}
   if(id===i)g.visible=true
  }
  signal(cache.get(i)?.obj?'ready':'loading')
  fetchMesh(i,files[i])
  if(!navigator.connection?.saveData&&!close)for(let k=i-i%3;k<i-i%3+3;k++)fetchMesh(k,files[k])
  frameAt(first||close)
 }
 function street(num,station,color,file){
  const changed=cityNum!==num
  if(changed){
   if(current)removeItem(current)
   current=new T.Group();scene.add(current);city(current,num,color);cityNum=num;version++
   citySurfaces(current,color,renderSoon)
   animateTown=streetLife(current,num);climate(daylight,weather)
   if(file){
    const stamp=version
    loader.load('divan/models/'+file+'.glb',r=>{
     if(disposed||stamp!==version){dispose(r.scene);return}
     const b=normalize(r.scene,file,4);b.position.set(0,b.userData.h/2,-18);b.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}})
     current.add(b);renderer.shadowMap.needsUpdate=true;renderSoon()
    },undefined,()=>{})
   }
  }
  stop=station;dist=az=tilt=0;frameAt(changed);signal('ready')
 }
 function step(i){
  stages.forEach((g,j)=>g.visible=j<=i);frameAt(index===-1);index=i;signal('ready')
 }
 function stroll(pos){
  if(detail||build)return
  if(town){
   goal.set(0,1.64,2-pos*7)
   gaze.set(4*Math.sin(az),1.9+tilt*2,goal.z-4*Math.cos(az))
  }else{
   const side=index%3===1?1:-1
   goal.set(0,1.69,1.7-pos*2)
   gaze.set(side*2.28,1.75,-index*2)
  }
  if(still){camera.position.copy(goal);look.copy(gaze)}
  renderSoon()
 }
 function pointer(e){
  if(!drag)return
  const x=e.clientX-drag[0],y=e.clientY-drag[1];drag=[e.clientX,e.clientY]
  if(detail||build){auto=false;pivot.rotation.y+=x*.011;tilt=Math.max(-1.3,Math.min(1.3,tilt+y*.009))}
  else{az=Math.max(town?-pi:-2,Math.min(town?pi:2,az-x*.009));tilt=Math.max(-1,Math.min(1,tilt+y*.009))}
  frameAt(true)
 }
 function zoom(mult){if(detail||build)fov=Math.max(.44,Math.min(1.75,fov*mult));else dist=Math.min(1.1,Math.max(-1.1,dist+Math.sign(mult-1)*.35));frameAt(false)}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=pointer;canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null}
 canvas.onwheel=e=>{e.preventDefault();zoom(e.deltaY>0?1.09:.91)}
 canvas.addEventListener('webglcontextlost',lost)
 function lost(){signal('error')}
 document.addEventListener('visibilitychange',renderSoon)
 return {gallery,street,climate,step,zoom,stroll,spin(){auto=!auto;renderSoon();return auto},dispose(){
 disposed=true;cancelAnimationFrame(frame);obs.disconnect();document.removeEventListener('visibilitychange',renderSoon);canvas.removeEventListener('webglcontextlost',lost)
 key.shadow.dispose();cache.clear();dispose(scene);env.dispose();renderer.dispose();renderer.forceContextLoss()
 }}
}
