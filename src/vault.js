import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {MeshoptDecoder} from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import credits from './metadata.json'
const objects=[
 ['mezar','İstanbul’da bir mezar taşı','An Istanbul gravestone','İstanbul','Kitabenin satırlarını ve üstteki kemeri ışığa doğru çevir. Cengiz Erdoğan bu taşı fotoğraflardan üç boyutlu olarak kaydetti.','Turn the inscription towards the light to see the arch. Cengiz Erdoğan recorded the stone with photogrammetry.'],
 ['sikke','III. Mustafa devri sikkesi','Coin of Mustafa III’s era','1757–1774','Gümüş sikkenin iki yüzüne bak. Tasarımcının dönemden esinlenen düşük poligonlu modeli, tek bir sikkenin ölçülü kopyası değildir.','Inspect both faces of this low-poly silver coin inspired by the reign of Mustafa III. Its dimensions are illustrative.'],
 ['watch','Üç kasalı cep saati','Triple-case pocket watch','Londra · 1798','Marwick, Markham ve Recordon firmasının Osmanlı pazarı için yaptığı saati çevirerek mineli arka kapağı gör. Mekanizma modellenmedi.','Turn the watch to see the enamel back. Marwick, Markham and Recordon made it for the Ottoman market. Only the exterior is shown.'],
 ['hat','IV. Mehmed’in tuğrası','Tuğra of Mehmed IV','1648–1687','Bu hat örneği bir fermanın üstünden kesilmiş. Tuğra, padişahın alametiydi. Mühür ise yüzeyi kâğıda basılarak iz bırakan ayrı bir araçtı.','This calligraphic emblem was cut from a decree. A tuğra marked the ruler’s authority. A seal was a separate physical tool for making impressions.'],
 ['tile','İznik duvar çinisi','İznik wall tile','1600–1699','Köşelerdeki çeyrek motiflerin yan yana gelen karolarla nasıl tamamlandığını izle. Arka yüz ve kalınlık temsili.','Notice how the corner motifs continue across adjacent tiles. Back and thickness are illustrative.'],
 ['bowl','Kütahya kâsesi','Kütahya bowl','1700–1799','Ağız kenarındaki ince desen şeridini gövdeye yayılan çiçeklerle karşılaştır. Fotoğraftaki bezeme çevre boyunca tekrarlandı.','Compare the narrow rim with the large flowers. The photographed decoration repeats around the body.'],
 ['firin','İznik çini fırını','An İznik tile kiln','İznik · Bursa','Atölyede sırlı parçalar fırına birbirine değmeyecek şekilde dizilir. Bu çağdaş atölye modeli çininin yapım sürecini anlatır.','Glazed pieces are spaced apart during firing. This contemporary workshop model illustrates tile production.'],
 ['lamp','İznik kandili','İznik mosque lamp','1585–1595','Seramik gövde ışık geçirmiyor. Müzenin kaydına göre kandil, aydınlatmadan çok süsleme amacıyla kullanılmış olabilir.','The opaque body blocks light. The museum suggests a primarily decorative purpose.'],
 ['candle','Mavi beyaz şamdan','Blue and white candlestick','İznik · 1550 dolayları / c. 1550','Usta, metal şamdanın geniş eteğini ve ince boynunu seramikle yorumlamış. Mavi bezeme saydam sırın altında.','The potter borrowed a metalwork form with a flared base and narrow neck. Blue decoration lies beneath a clear glaze.'],
 ['seat','Saray sediri','A court divan','İstanbul / Bursa · 1600–1630','Sedirin biçimi kurgusal. Döşemede kullanılan güneş motifli kadife erken 17. yüzyıldan. Kumaşın belirli bir saray eşyasına ait olduğu bilinmiyor.','An imagined divan upholstered with an early seventeenth-century Ottoman sunburst velvet. Its association with any specific palace furnishing is unknown.'],
 ['rose','Gül koklayan Fatih','Mehmed II with a rose','Topkapı · 1400–1499','Sinan Bey’e atfedilen portrede gül ile mendil arasında kalan ince kürk çizgilerine bak. Minyatür, koruyucu bir çerçevede sunuluyor.','Study the fine fur between the rose and the kerchief. This portrait attributed to Sinan Bey appears in an illustrative frame.'],
 ['stamp','Gümüş mühür','Silver stamp seal','1700–1799','Arka taraftaki tutamağı görmek için çevir. Müze kaydında bir padişaha atıf bulunmuyor. Mühür yüzü gerçek eserin fotoğrafından alındı.','Turn to see the handle. The museum does not attribute this stamp to a sultan. The face uses a photograph of the original.'],
 ['hurrem','Hürrem Sultan’ın mühür izi','Seal impression of Hürrem Sultan','1500–1599','Mühür baskısının kamu malı görüntüsü. Kâğıt üzerindeki iz, mührün kendisi hakkında hangi bilgileri verir?','A public domain image of the impression. What does the mark on paper reveal about the original seal?'],
 ['royal','Mühr-i hümâyun yorumu','An imagined imperial seal','III. Selim · 1789–1807','Padişahın sadrazama emanet ettiği mühür, yönetim yetkisini simgelerdi. Bu varsayımsal tasarımda III. Selim’in tuğrası 1819 tarihli bir gravürden alındı. Model, tarihî bir kalıbın kopyası değildir.','The imperial seal entrusted to the grand vizier signified authority. This speculative design uses Selim III’s tuğra from an 1819 engraving, without claiming to reproduce his stamp.'],
 ['jewel','Mercanlı bilezik','Coral bracelet','1800–1899','Altın, mercan ve firuze işçiliğini incele. Bileziğin fotoğraftaki merkez motifi halkalar boyunca tekrarlandı.','Explore gold, coral and turquoise. The central motif in the photograph repeats along the band.']
]
const imagePath=k=>k==='rose'?'horizons/lives/rose.webp':'vault/'+k+'.webp'
const pi=Math.PI
function dispose(root){
 const bag=new Set()
 root.traverse(o=>{
  if(o.geometry)bag.add(o.geometry)
  for(const a of [o.material].flat().filter(Boolean)){bag.add(a);for(const v of Object.values(a))if(v?.isTexture)bag.add(v)}
 })
 bag.forEach(v=>v.dispose())
}
async function piece(id){
 if(['mezar','sikke','firin'].includes(id)){
  const g=(await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('vault/'+id+'.glb')).scene
  if(id==='mezar')g.rotation.z=-1.1
  if(id==='firin')g.traverse(m=>{if(m.isMesh&&!m.material.map)m.material.color.setHex(0x67543a)})
  if(id==='sikke')g.traverse(m=>{if(m.isMesh){m.material.metalness=.56;m.material.roughness=.44;m.material.color.setHex(0xc9c9c9)}})
  return g
 }
 const g=new T.Group()
 const mat=(color,metalness=0,roughness=.47,map=null)=>new T.MeshStandardMaterial({color,metalness,roughness,map})
 const gold=mat(0xe4ac51,.83,.26),wood=mat(0x592c19),bone=mat(0xede0c5),silver=mat(0xbab5a5,.78,.31)
 const texture=async file=>{const m=await new T.TextureLoader().loadAsync(imagePath(file));m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;return m}
 function add(geo,m,x=0,y=0,z=0,parent=g){
  const o=new T.Mesh(geo,m);o.position.set(x,y,z);parent.add(o);return o
 }
 const box=(w,h,d,x,y,z,m)=>add(new T.BoxGeometry(w,h,d),m,x,y,z)
 const ring=(r,s,x,y,z,m=gold,parent=g)=>add(new T.TorusGeometry(r,s,12,72),m,x,y,z,parent)
 const disk=(r,d,z,m,parent=g)=>{const o=add(new T.CylinderGeometry(r,r,d,80),m,0,0,z,parent);o.rotation.x=pi/2;return o}
 const face=async(file,r,z,back=false,parent=g)=>{
  const o=add(new T.CircleGeometry(r,96),mat(0xffffff,.07,.45,await texture(file)),0,0,z,parent)
  if(back)o.rotation.y=pi
  return o
 }
 if(['tile','hat','rose','hurrem'].includes(id)){
  const img=await texture(id),w=1.8,h=w*img.image.height/img.image.width
  box(w,h,.09,0,0,0,id==='tile'?bone:wood)
  add(new T.PlaneGeometry(w,h),mat(0xffffff,0,id==='tile'?.26:.82,img),0,0,.047)
  if(id!=='tile')for(const s of [-1,1]){
   box(.065,h+.12,.12,s*(w/2+.03),0,0,gold);box(w,.065,.12,0,s*(h/2+.03),0,gold)
   box(.012,h,.016,s*(w/2-.014),0,.05,gold);box(w,.012,.016,0,s*(h/2-.014),.05,gold)
  }
 }else if(['bowl','candle','lamp'].includes(id)){
  const points={
   lamp:[[.57,0],[.68,.04],[.65,.09],[.86,.24],[.98,.43],[1,.65],[.95,.87],[.73,1.19],[.48,1.44],[.41,1.54],[.45,1.6],[.39,1.66],[.47,2],[.6,2.38],[.73,2.54],[.88,2.62]],
   bowl:[[.42,0],[.46,.04],[.46,.14],[.67,.17],[.8,.29],[.9,.55],[.98,.99],[1,1.31],[1.02,1.37]],
   candle:[[1,0],[1,.05],[.88,.16],[.83,.21],[.65,.53],[.52,.88],[.48,1.11],[.57,1.18],[.57,1.23],[.24,1.25],[.14,1.5],[.17,1.55],[.17,1.62],[.14,1.65],[.15,1.82],[.23,1.94],[.26,1.99]]
  }[id]
  const [radius,high]=points.at(-1),map=await texture(id+'wrap')
  map.wrapS=T.MirroredRepeatWrapping;map.repeat.x=4;map.offset.x=.5
  const side=(rows,m)=>{
   const geo=new T.LatheGeometry(rows.map(p=>new T.Vector2(...p)),96)
   const {uv,position}=geo.attributes
   for(let i=0;i<uv.count;i++)uv.setY(i,position.getY(i)/high)
   return add(geo,m)
  }
  side(points,mat(0xffffff,0,.28,map))
  side([[0,0],...points.slice(0,1)],bone)
  side([[radius,high],...points.slice(1).reverse().map(([r,y])=>[r-.055,Math.max(.09,y)]),[0,.09]],bone)
  ring(radius-.023,.029,0,high,0,mat(0x25445d)).rotation.x=pi/2
  if(id==='lamp')for(let i=0;i<3;i++){
   const a=(i+.75)*2*pi/3
   const o=ring(.24,.048,.73*Math.cos(a),1.25,.73*Math.sin(a),mat(0x17657a))
   o.rotation.y=-a
  }
 }else if(id==='watch'){
  disk(1,.32,0,gold);await face('front',.963,.162);await face('back',.963,-.162,true)
  for(const s of [-1,1])ring(.973,.042,0,0,s*.153)
  ring(.22,.036,0,1.22,0);box(.14,.14,.18,0,1,0,gold)
  for(let i=0;i<60;i++)add(new T.SphereGeometry(.018,10,6),gold,1.007*Math.cos(i*pi/30),1.007*Math.sin(i*pi/30),.04)
 }else if(id==='stamp'||id==='royal'){
  const royal=id==='royal',metal=royal?gold:silver
  disk(.87,.14,0,metal)
  ring(.84,.034,0,0,.07,metal)
  if(royal){
   const map=await texture('royal')
   add(new T.PlaneGeometry(1.29,.91),mat(0xffffff,.1,.4,map),0,0,.074)
   ring(.76,.017,0,0,-.071)
  }else await face('engraved',.818,.072)
  const grip=add(new T.LatheGeometry([[0,0],[.48,0],[.31,.1],[.14,.42],[.12,.8],[.21,.93],[.18,1.08],[0,1.12]].map(p=>new T.Vector2(...p)),48),metal,0,0,-.066)
  grip.rotation.x=-pi/2
  ring(.16,.047,0,0,-1.25,metal)
 }else if(id==='jewel'){
  const stone=mat(0xbd492b,.22,.21),img=await texture('brooch')
  for(let i=0;i<12;i++){
   const link=new T.Group(),a=i*pi/6
   link.rotation.y=a;link.position.set(Math.sin(a),0,Math.cos(a));link.scale.y=1.2;g.add(link)
   disk(.247,.06,0,gold,link);ring(.243,.019,0,0,.029,gold,link)
   add(new T.CircleGeometry(.234,48),mat(0xffffff,.09,.43,img),0,0,.031,link)
   add(new T.SphereGeometry(.057,16,12),stone,0,0,.041,link)
   ring(.07,.016,.255,0,0,gold,link)
  }
  g.rotation.x=.64
 }else if(id==='seat'){
  const brocade=mat(0xffffff,0,.97,await texture('seat'))
  box(2.8,.23,1.1,0,.34,0,wood);box(2.72,.23,1.04,0,.56,0,brocade)
  box(2.76,.94,.13,0,1,-.48,wood);box(2.57,.79,.18,0,1,-.42,brocade)
  for(const s of [-1,1]){
   for(const z of [-.47,.47]){
    box(.11,1.05,.11,s*1.32,.52,z,wood)
    add(new T.SphereGeometry(.08,20,16),gold,s*1.32,1.07,z)
   }
   const cushion=add(new T.CylinderGeometry(.194,.194,.92,32),brocade,s*1.08,.88,.08);cushion.rotation.x=pi/2
   ring(.18,.014,s*1.08,.88,.54);box(.09,.08,1.04,s*1.32,.96,0,gold)
   box(2.73,.024,.024,0,.34+s*.075,.551,gold)
  }
  for(let j=-7;j<=7;j++)box(.068,.068,.025,j*.165,.34,.554,gold).rotation.z=pi/4
 }
 return g
}
window.mountVault=(h,en,paused)=>{
 const t=(a,b)=>en?b:a
 const select=q=>h.querySelector(q)
 h.innerHTML=`<div class="gp">
 <div class="gp-flex"><button class="gp-link" data-go="hall">‹ ${t('Sanal müze','Museum halls')}</button><button class="gp-link" data-go="gamehub">${t('Tarih oyunları','History games')} ↗</button></div>
 <div class="gp-shelf"><section>
 <div class="gp-window"><img alt=""><canvas hidden></canvas><span role="status"></span></div>
 <div class="gp-controls"><button data-v="prev" aria-label="${t('Önceki','Previous')}">←</button><button data-v="out" aria-label="${t('Uzaklaş','Zoom out')}">−</button><button data-v="in" aria-label="${t('Yaklaş','Zoom in')}">+</button><button data-v="spin">${t('Döndür','Spin')}</button><button data-v="reset">${t('Sıfırla','Reset')}</button><button data-v="next" aria-label="${t('Sonraki','Next')}">→</button></div>
 <small class="gp-hint"></small></section>
 <aside></aside></div>
 <div class="gp-strip">${objects.map(([k,a,b],i)=>`<button data-piece="${i}"><img loading="lazy" src="${imagePath(k)}" alt="">${t(a,b)}</button>`).join('')}</div>
 <a href="vault/sources.txt" target="_blank" rel="noopener">${t('Eserler, lisanslar ve uyarlamalar','Object sources and adaptations')} ↗</a></div>`
 const stage=select('.gp-window'),img=select('.gp-window img'),canvas=select('canvas'),message=select('.gp-window span')
 const control=name=>select('[data-v="'+name+'"]')
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.01,60),pivot=new T.Group()
 let renderer,environment,stop=false,serial=0,index=0,spin=false,scale=1,held,frame=0,last=0,ready=false
 const viewed=new Set()
 scene.add(pivot,new T.HemisphereLight(0xfff8ea,0xa59884,1.24))
 const sun=new T.DirectionalLight(0xfff0d7,2.1)
 sun.position.set(3,5,4);scene.add(sun)
 const edge=new T.DirectionalLight(0xd0e7ff,1.4);edge.position.set(-4,1,-1);scene.add(edge)
 try{
  if(!window.WebGL2RenderingContext)throw Error()
  renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2))
  const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
  environment=pm.fromScene(room,.05)
  scene.environment=environment.texture;scene.environmentIntensity=.8
  pm.dispose();room.dispose()
 }catch{renderer?.dispose();renderer=null}
 function draw(){
  if(!renderer||!ready||stop)return
  camera.position.z=3.95/Math.min(1,camera.aspect)/scale
  renderer.render(scene,camera)
 }
 function resize(){
  if(!renderer||stop)return
  const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight)
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw()
 }
 const obs=new ResizeObserver(resize);obs.observe(stage)
 function step(now){
  if(!spin||stop)return
  if(!held)pivot.rotation.y+=Math.min(.06,(now-last)/1000)*.32
  last=now;draw();frame=requestAnimationFrame(step)
 }
 function turn(on){
  spin=on;cancelAnimationFrame(frame)
  control('spin').setAttribute('aria-pressed',String(on))
  control('spin').textContent=on?t('Durdur','Stop'):t('Döndür','Spin')
  if(on){last=performance.now();frame=requestAnimationFrame(step)}
 }
 function reset(){
  turn(false);scale=1
  const k=objects[index][0]
  pivot.rotation.set(['seat','bowl','firin'].includes(k)?.37:.075,k==='seat'?-.34:.15,0,'YXZ');draw()
 }
 function zoom(mult){scale=T.MathUtils.clamp(scale*mult,.65,2.7);draw()}
 canvas.onpointerdown=e=>{held=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);turn(false)}
 canvas.onpointermove=e=>{
  if(!held)return
  pivot.rotation.y+=(e.clientX-held[0])*.012
  pivot.rotation.x=T.MathUtils.clamp(pivot.rotation.x+(e.clientY-held[1])*.012,-pi/2,pi/2)
  held=[e.clientX,e.clientY];draw()
 }
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=()=>held=null
 canvas.onwheel=e=>{e.preventDefault();zoom(e.deltaY<0?1.09:1/1.09)}
 canvas.tabIndex=0
 canvas.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault();turn(false)
  const d=e.key==='ArrowRight'||e.key==='ArrowDown'?.19:-.19
  if(['ArrowRight','ArrowLeft'].includes(e.key))pivot.rotation.y+=d
  else pivot.rotation.x+=d
  draw()
 }
 function controls(show){
  for(const n of ['in','out','spin','reset'])control(n).disabled=!show
  select('.gp-hint').textContent=show?t('Sürükle veya ok tuşlarıyla döndür. Tekerlekle yaklaş.','Drag or use arrow keys to rotate. Scroll to zoom.'):t('Önizleme · Kaynak görselini büyük açabilirsin.','Preview · Open the full image below.')
 }
 async function show(i){
  const n=++serial
  index=(i+objects.length)%objects.length
  const [id,a,b,period,info,eng]=objects[index],[author,url,license]=credits[id]
  const kind=index===0?t('Fotogrametri','Photogrammetry'):['sikke','firin'].includes(id)?t('Açık lisanslı model','Open 3D model'):['hat','rose','hurrem'].includes(id)?t('Çerçeveli görsel','Framed image'):['royal','seat'].includes(id)?t('Temsili tasarım','Imagined design'):t('Fotoğraftan 3B yorum','Photo-based study')
  h.querySelectorAll('[data-piece]').forEach((el,j)=>{
   el.setAttribute('aria-pressed',String(j===index))
   if(j===index){
    const row=el.parentElement
    if(el.offsetLeft-row.offsetLeft<row.scrollLeft||el.offsetLeft-row.offsetLeft+el.offsetWidth>row.scrollLeft+row.clientWidth)row.scrollLeft=el.offsetLeft-row.offsetLeft-row.clientWidth/2+el.offsetWidth/2
   }
  })
  viewed.add(id)
  select('aside').innerHTML=`<div class="kicker">${index+1} / ${objects.length} · ${kind}</div><h3>${t(a,b)}</h3><b>${period}</b><p>${t(info,eng)}</p>
  <small>${author} · ${license}</small><div class="gp-flex"><a href="${url}" target="_blank" rel="noopener">${t('Kaynak','Source')} ↗</a><a href="${imagePath(id)}" target="_blank" rel="noopener">${t('Görseli aç','Full image')} ↗</a></div>
  <small>${t('İncelenen eser','Objects explored')} · ${viewed.size}/${objects.length}</small>${viewed.size>=3?divanGames.award('vault'):''}`
  ready=false;reset();controls(false);canvas.hidden=true;img.hidden=false
  img.src=imagePath(id);img.alt=t(a,b);canvas.setAttribute('aria-label',t(a,b))
  pivot.children.forEach(dispose);pivot.clear()
  if(!renderer){message.textContent=t('WebGL 2 kullanılamıyor','WebGL 2 unavailable');return}
  message.textContent=t('3B eser yükleniyor…','Loading 3D…')
  try{
   const model=await piece(id)
   if(stop||serial!==n){dispose(model);return}
   const bounds=new T.Box3().setFromObject(model,true),size=bounds.getSize(new T.Vector3())
   model.position.sub(bounds.getCenter(new T.Vector3()))
   pivot.scale.setScalar(2/Math.max(size.x,size.y,size.z))
   pivot.add(model)
   ready=true;resize();message.textContent='';img.hidden=true;canvas.hidden=false;controls(true)
   if(!paused&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&index===0)turn(true)
  }catch{if(!stop&&serial===n){ready=false;message.textContent=t('3B görünüm açılamadı','3D unavailable')}}
 }
 control('in').onclick=()=>zoom(1.2);control('out').onclick=()=>zoom(1/1.2)
 control('prev').onclick=()=>show(index-1);control('next').onclick=()=>show(index+1)
 control('spin').onclick=()=>turn(!spin);control('reset').onclick=reset
 h.querySelectorAll('[data-piece]').forEach((el,i)=>el.onclick=()=>show(i))
 show(0)
 return ()=>{stop=true;cancelAnimationFrame(frame);obs.disconnect();dispose(scene);environment?.dispose();renderer?.dispose();renderer?.forceContextLoss()}
}
