import * as T from 'three'
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js'
const V=(...xyz)=>new T.Vector3(...xyz)
const low=()=>navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4||matchMedia('(max-width:680px)').matches
function drawMaterial(col,id,maps){
 const textured=typeof col!=='number',ceramic=[0,1,2,7].includes(id),coin=id===5
 const metal=col===0xe6a944||col===0x9f682d||coin
 const jewel=(id===3||id===9)&&[0x0b7456,0x962631].includes(col)
 const props={color:textured?0xffffff:col,side:T.DoubleSide,roughness:.65,metalness:.03}
 if(textured){
 const map=new T.DataTexture(new Uint8Array(col.buffer),1024,1024)
 map.flipY=true;map.anisotropy=4;map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=true
 map.minFilter=T.LinearMipMapLinearFilter;map.magFilter=T.LinearFilter;map.needsUpdate=true
 Object.assign(props,{map,bumpMap:map,bumpScale:coin?.012:ceramic?.0017:.00042})
 }
 if(metal)Object.assign(props,{roughness:coin?.3:.24,metalness:.88})
 if(ceramic)Object.assign(props,{roughness:.32,clearcoat:.65,clearcoatRoughness:.16})
 if(jewel)Object.assign(props,{roughness:.09,metalness:.28,clearcoat:1,ior:1.6})
 if(col===0x612f23)Object.assign(props,{color:0xffffff,map:maps.wood,bumpMap:maps.wood,bumpScale:.004,roughness:.46})
 if(col===0xe7d8b8)Object.assign(props,{color:0xfff8eb,map:maps.stone,bumpMap:maps.stone,bumpScale:.006,roughness:.91})
 if(col===0xe5ca9e)Object.assign(props,{map:maps.marble,bumpMap:maps.marble,bumpScale:.002})
 if(id===3&&!metal&&!jewel)Object.assign(props,{sheen:.45,sheenColor:new T.Color(0xf4cb88),sheenRoughness:.6,bumpMap:maps.fiber,bumpScale:.001})
 if(col===0x6a8083)Object.assign(props,{roughness:.5,metalness:.6})
 if(id===6&&col===0xffbb39)Object.assign(props,{emissive:0xff9b26,emissiveIntensity:1.1})
 return new T.MeshPhysicalMaterial(props)
}
export function display(el,fallback,invalidate){
 const msg=document.getElementById('arNote'),ar=document.getElementById('placeAR'),stage=el.parentElement
 let activeStream=null,dead=false,session=null,hit=null,sceneAR=null,space=null,waiting=false,xrCapable=false
 const vid=stage.querySelector('video')
 const resetVideo=()=>{
 activeStream?.getTracks().forEach(t=>t.stop());activeStream=null;vid.srcObject=null;stage.classList.remove('viewfinder')
 ar.textContent=xrCapable?'AR':tr('Kamera','Camera');ar.setAttribute('aria-pressed','false');msg.textContent=''
 }
 async function cameraView(){
 if(activeStream){resetVideo();return}
 if(!navigator.mediaDevices?.getUserMedia){msg.textContent=tr('Bu tarayıcı kamera erişimini desteklemiyor.','Camera access is unsupported.');return}
 try{
 const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false})
 if(dead){stream.getTracks().forEach(t=>t.stop());return}
 activeStream=stream;vid.srcObject=stream;await vid.play()
 stage.classList.add('viewfinder');ar.setAttribute('aria-pressed','true');ar.textContent=tr('Kapat','Stop')
 msg.textContent=tr('Kamera önizlemesi · Zemine sabitlenmez','Camera preview · Not surface tracked')
 }catch{resetVideo();msg.textContent=tr('Kamera açılamadı. İzinleri kontrol edin.','Camera unavailable. Check permissions.')}
 }
 ar.onclick=cameraView;resetVideo()
 let gl=null
 if(window.WebGL2RenderingContext){try{gl=el.getContext('webgl2',{alpha:true,antialias:!low(),xrCompatible:true})}catch{}}
 if(!gl){const draw=fallback(el);draw.destroy=()=>{dead=true;resetVideo()};return draw}
 const renderer=new T.WebGLRenderer({canvas:el,context:gl,alpha:true,antialias:!low()})
 renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 const world=new T.Scene(),camera=new T.PerspectiveCamera(29,1,.025,80)
 camera.position.set(0,0,5.1);camera.lookAt(0,0,0)
 const arm=new T.Group();world.add(arm)
 const key=new T.DirectionalLight(0xffe6c6,2.1)
 key.position.set(-2.2,3.8,3.4);key.castShadow=true;key.shadow.mapSize.setScalar(low()?512:1024)
 Object.assign(key.shadow.camera,{left:-1.55,right:1.55,top:1.55,bottom:-1.55,near:.1,far:14})
 key.shadow.normalBias=.002;key.shadow.bias=-.0002;key.shadow.camera.updateProjectionMatrix()
 const rim=new T.DirectionalLight(0xbcdcff,1.8);rim.position.set(3,2,-3)
 const hemi=new T.HemisphereLight(0xffefe0,0x997555,1.05)
 world.add(key,rim,hemi)
 const maps={},loader=new T.TextureLoader()
 for(const [k,s] of Object.entries({wood:'wood_table_001',stone:'sandstone_blocks_05',marble:'marble_01'})){
 maps[k]=loader.load('horizons/'+s+'.webp',invalidate);maps[k].colorSpace=T.SRGBColorSpace
 }
 const fiber=new Uint8Array(256*256)
 for(let i=0;i<fiber.length;i++)fiber[i]=110+Math.random()*65+30*Math.cos(.8*i)*Math.cos(.8*(i>>8))
 maps.fiber=new T.DataTexture(fiber,256,256,T.RedFormat)
 maps.fiber.needsUpdate=true;maps.fiber.wrapS=maps.fiber.wrapT=T.RepeatWrapping;maps.fiber.repeat.set(3,1)
 new RGBELoader().load('horizons/studio.hdr',hdr=>{
 if(dead){hdr.dispose();return}
 hdr.mapping=T.EquirectangularReflectionMapping;world.environment=hdr;world.environmentIntensity=.62;invalidate()
 },undefined,()=>{hemi.intensity=2.1;invalidate()})
 let previous=null,materials=new Map(),W=0,H=0,dpr=low()?1.2:1.8,glow
 function detach(){
 if(!previous)return
 arm.remove(previous.root);previous.root.traverse(n=>n.geo?.dispose())
 materials.forEach((v,k)=>{if(typeof k!=='number')v.map.dispose();v.dispose()})
 materials.clear();previous=null;glow=null
 }
 function attach(scene){
 detach();previous=scene
 const nodes=[]
 scene.root.traverse(n=>{if(n.geo)nodes.push(n)})
 for(let n of nodes){
 const k=n.col
 if(!materials.has(k))materials.set(k,drawMaterial(k,scene.id,maps))
 const mesh=new T.Mesh(n.geo,materials.get(k))
 if(scene.id===6&&k===0xffbb39)glow=mesh
 mesh.castShadow=mesh.receiveShadow=true;n.add(mesh)
 }
 arm.add(scene.root)
 }
 function draw(scene,angle,tilt,zoom,time){
 if(session||dead)return
 if(previous!==scene)attach(scene)
 const w=el.clientWidth,h=el.clientHeight
 if(!w||!h)return
 if(w!==W||h!==H){
 W=w;H=h;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,dpr,1200/Math.max(w,h)))
 renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
 }
 arm.scale.setScalar(Math.min(1,w/h)*zoom)
 scene.moves.forEach(f=>f(time));scene.root.rotation.set(tilt,angle,0)
 if(glow)glow.material.emissiveIntensity=1.2+.22*Math.sin(time*5)
 renderer.render(world,camera)
 }
 const marker=new T.Mesh(new T.RingGeometry(.105,.113,44).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xffce88}))
 marker.visible=false;world.add(marker)
 function endXR(){
 hit?.cancel();hit=null;space=null;session=null;sceneAR=null
 renderer.setAnimationLoop(null);arm.visible=true;arm.position.set(0,0,0);marker.visible=false
 renderer.shadowMap.enabled=true;W=0;invalidate()
 }
 async function startXR(){
 if(waiting||session||!previous)return
 waiting=true
 try{
 const s=await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['hit-test'],optionalFeatures:['local-floor']})
 if(dead){await s.end();return}
 session=s;s.addEventListener('end',endXR,{once:true})
 renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local');await renderer.xr.setSession(s)
 space=await s.requestReferenceSpace('viewer');hit=await s.requestHitTestSource({space})
 arm.visible=false;arm.scale.setScalar(.16);renderer.shadowMap.enabled=false;previous.root.rotation.set(0,0,0)
 const offset=-new T.Box3().setFromObject(arm).min.y
 s.addEventListener('select',()=>{if(marker.visible){arm.position.copy(marker.position);arm.position.y+=offset;arm.visible=true;sceneAR=true;marker.visible=false}})
 renderer.setAnimationLoop((now,frame)=>{
 if(!frame||!hit)return
 if(!sceneAR){
 const pose=frame.getHitTestResults(hit)[0]?.getPose(renderer.xr.getReferenceSpace())
 marker.visible=!!pose
 if(pose)marker.position.set(...['x','y','z'].map(k=>pose.transform.position[k]))
 }
 renderer.render(world,camera)
 })
 }catch{
 if(session)await session.end().catch(()=>{})
 msg.textContent=tr('AR açılamadı. Kamera önizlemesi için tekrar dokunun.','AR unavailable. Tap again for a camera preview.')
 xrCapable=false;ar.onclick=cameraView;ar.textContent=tr('Kamera','Camera')
 }finally{waiting=false}
 }
 if(navigator.xr)navigator.xr.isSessionSupported('immersive-ar').then(supported=>{
 if(!supported||dead||activeStream)return
 xrCapable=true;ar.textContent='AR';ar.onclick=startXR
 msg.textContent=tr('AR · Zemini tarayıp halkaya dokunun','AR · Scan the floor and tap the ring')
 }).catch(()=>{})
 draw.destroy=()=>{dead=true;resetVideo();session?.end().catch(()=>{});renderer.setAnimationLoop(null);detach()
 world.environment?.dispose();Object.values(maps).forEach(m=>m.dispose());marker.geometry.dispose();marker.material.dispose();key.shadow.dispose();renderer.dispose();renderer.forceContextLoss()}
 return draw
}
