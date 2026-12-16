import * as T from 'three'

// Plate carrée sampling, with the longitude axis scaled for central Anatolia.
const width=961,height=449,X=17.68,Z=8.34
const points=[
 ['İstanbul',28.97,41.01,'istanbul'],['İzmir',27.14,38.42,7],['Bursa',29.06,40.19,0],
 ['Ankara',32.86,39.93,8],['Konya',32.49,37.87],['Samsun',36.33,41.29],
 ['Erciyes',35.45,38.53],['Trabzon',39.72,41],['Erzurum',41.27,39.9],
 ['Ağrı Dağı',44.3,39.7],['Van',43.38,38.49],['Diyarbakır',40.23,37.91],
 ['Antalya',30.7,36.89],['Edirne',26.56,41.68,1],['Söğüt',30.18,40.02]
]
const uv=([,lon,lat])=>[(lon-25)/20.5, (42.8-lat)/7.5]
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b))
window.mountTerrain=function(host,en){
 const t=(a,b)=>en?b:a
 host.innerHTML=`<section class="relief"><div class="relief-bar">
 <select aria-label="${t('Yer seç','Select place')}"><option value="-1">${t('Anadolu ve çevresi','Anatolia and surroundings')}</option>${points.map(([name],i)=>`<option value="${i}">${name}</option>`).join('')}</select>
 <label>${t('Yükselti','Height')} <input type="range" min="1" max="36" value="18"><output>18×</output></label>
 <button class="flat">${t('Üstten bak','Top view')}</button><button class="restore">${t('Sıfırla','Reset')}</button></div>
 <div class="relief-frame"><canvas tabindex="0" aria-label="${t('Döndürmek için sürükleyin, bir noktanın yaklaşık yüksekliğini görmek için dokunun.','Drag to orbit, tap to sample elevation.')}"></canvas><div class="pins"></div>
 <div class="relief-zoom"><button aria-label="${t('Yaklaş','Zoom in')}">+</button><button aria-label="${t('Uzaklaş','Zoom out')}">−</button></div>
 <div class="map-key"><i></i>0　 1.000　 2.000　 3.000　 4.000 m</div></div>
 <div class="relief-read"><output aria-live="polite">${t('Arazi yükleniyor…','Loading terrain…')}</output><button hidden></button></div>
 <p>${t('Haritayı sürükleyerek döndürün. Bir noktaya dokunarak yüksekliğini okuyun. Yatay örnek aralığı yaklaşık 1,9 km. Dikey ölçek dağları belirginleştirmek için büyütüldü. Değerler seçilen alanın yaklaşık yüksekliğidir ve dağın zirve kotundan farklı olabilir.','Drag to orbit and tap to read the terrain. Horizontal samples are about 1.9 km apart. Vertical scale is exaggerated for readability. Values represent approximate terrain samples and may differ from summit elevations.')}</p>
 <div class="walk-links"><button data-go="map">${t('Tarihî sınırlar','Historical borders')} →</button><button data-go="globe">${t('Dünya küresi','Globe')} →</button></div>
 <small>Mapzen · USGS · NOAA · Copernicus EU-DEM · Natural Earth　<a href="worlds/credits.txt" target="_blank" rel="noopener">${t('Veriler ve lisanslar','Data and licences')} ↗</a></small></section>`
 const q=s=>host.querySelector(s),cv=q('canvas'),frame=q('.relief-frame'),sel=q('select'),slider=q('input'),read=q('.relief-read output'),visit=q('.relief-read button')
 const controller=new AbortController(),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,100),ray=new T.Raycaster()
 let disposed=false,renderer,mesh,tex,samples,w,h,drag,selected=-1,zoom=1,angle=0,tilt=.72,scale=.00018,focus=[.5,.5],custom,ctx,raf
 const poster=new Image()
 if(window.WebGL2RenderingContext)try{renderer=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch{}
 if(renderer)renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1))
 else{ctx=cv.getContext('2d');slider.disabled=q('.flat').disabled=true}
 const markers=points.map(([name],i)=>{
  const button=document.createElement('button');button.textContent=name;button.onclick=()=>choose(i)
  button.hidden=true;q('.pins').append(button);return button
 })
 const pin=document.createElement('i');pin.hidden=true;q('.pins').append(pin)
 const alt=(u,v)=>samples[Math.round(v*(height-1))*width+Math.round(u*(width-1))]
 const v3=([u,v])=>new T.Vector3((u-.5)*X,alt(u,v)*scale,(v-.5)*Z)
 function describe(){
  if(!samples)return
  visit.hidden=true
  if(!custom&&selected<0){read.textContent=renderer?t('Bir şehir veya dağ seçin','Select a city or mountain'):t('2B kabartma · Bir nokta seçin','2D relief · Select a point');return}
  const place=points[selected],p=custom||uv(place),z=alt(...p)
  read.textContent=(place?place[0]+'　':'')+(42.8-p[1]*7.5).toFixed(2)+'° N · '+(25+p[0]*20.5).toFixed(2)+'° E　'+(z?'≈ '+z+' m':t('Deniz seviyesi','Sea level'))
  const dest=place?.[3]
  if(dest!=null){
   visit.hidden=false;visit.textContent=t('3B gezi','3D tour')+' →'
   visit.onclick=()=>typeof dest==='string'?window.openPage(dest):window.visitTown(dest)
  }
 }
 function choose(i){
  selected=i;sel.value=i;custom=null;focus=i>=0?uv(points[i]):[.5,.5];zoom=i>=0?2.45:1
  describe();draw()
 }
 function redraw(){if(!disposed&&!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})}
 const dims=()=>{const ww=Math.min(w*.96,h*2.04)*zoom;return [w/2-focus[0]*ww,h/2-focus[1]*ww*Z/X,ww,ww*Z/X]}
 function draw(){
  if(disposed||!samples||!w||!h)return
  if(renderer){
   if(!mesh)return
   const target=v3(focus),span=Math.max(9.5,X*h/w*1.04)/zoom
   const unit=span/2,a=w/h
   Object.assign(camera,{left:-unit*a,right:unit*a,top:unit,bottom:-unit})
   camera.position.set(Math.sin(angle)*Math.sin(tilt),Math.cos(tilt),Math.cos(angle)*Math.sin(tilt)).multiplyScalar(36).add(target)
   camera.lookAt(target);camera.updateProjectionMatrix();renderer.render(scene,camera)
  }else if(ctx&&poster.naturalWidth){
   ctx.clearRect(0,0,w,h);ctx.drawImage(poster,...dims())
  }
  const occupied=[]
  function mark(el,p,main){
   let x,y
   if(renderer){const pt=v3(p).project(camera);x=(pt.x+1)*w/2;y=(1-pt.y)*h/2}
   else{const [a,b,c,d]=dims();x=a+c*p[0];y=b+d*p[1]}
   el.hidden=x<0||x>w||y<0||y>h||(!main&&occupied.some(([a,b])=>Math.abs(a-x)<79&&Math.abs(b-y)<32))
   el.classList.toggle('picked',main)
   if(el.hidden)return
   el.style.left=x+'px';el.style.top=y+'px'
   occupied.push([x,y])
  }
  if(custom)mark(pin,custom,true);else{pin.hidden=true;pin.classList.remove('picked')}
  if(selected>=0)mark(markers[selected],uv(points[selected]),true)
  markers.forEach((b,i)=>{if(selected!==i)mark(b,uv(points[i]),false)})
 }
 function resize(){
  w=frame.clientWidth;h=frame.clientHeight
  if(renderer)renderer.setSize(w,h,false);else{cv.width=w;cv.height=h}
  draw()
 }
 function deform(){
  if(!mesh)return
  const p=mesh.geometry.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,samples[Math.floor(i/481)*2*width+i%481*2]*scale)
  p.needsUpdate=true;mesh.geometry.computeBoundingSphere();mesh.geometry.computeBoundingBox()
  draw()
 }
 const obs=new ResizeObserver(resize);obs.observe(frame);resize()
 poster.onload=()=>{if(tex)tex.needsUpdate=true;redraw()};poster.src='worlds/anatolia.webp'
 Promise.resolve().then(()=>fetch('worlds/anatolia.bin',{signal:controller.signal})).then(r=>r.arrayBuffer()).then(raw=>{
  if(disposed)return
  samples=new Uint16Array(raw)
  if(samples.length!==width*height)throw Error('DEM')
  if(renderer){
   tex=new T.Texture(poster);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;tex.needsUpdate=!!poster.naturalWidth
   const geo=new T.PlaneGeometry(X,Z,480,224);geo.rotateX(-Math.PI/2)
   mesh=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));scene.add(mesh);deform()
  }
  describe();draw()
 }).catch(()=>{if(!disposed){samples=null;read.textContent=t('Yükselti verisi açılamadı.','Terrain data unavailable.');frame.style.background='center / contain no-repeat url(worlds/anatolia.webp)'}})
 sel.onchange=()=>choose(+sel.value)
 slider.oninput=()=>{scale=+slider.value/100000;q('.relief-bar output').textContent=slider.value+'×';deform()}
 q('.restore').onclick=()=>{angle=0;tilt=.72;slider.value=18;slider.oninput();choose(-1)}
 q('.flat').onclick=()=>{angle=0;tilt=tilt<.02?.72:.001;draw()}
 function magnify(r){zoom=clamp(zoom*r,1,6);draw()}
 q('.relief-zoom button').onclick=()=>magnify(1.34);q('.relief-zoom button:last-child').onclick=()=>magnify(1/1.34)
 cv.onwheel=e=>{e.preventDefault();magnify(Math.exp(-clamp(e.deltaY,-150,150)*.002))}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,angle,tilt,...focus]}
 cv.onpointermove=e=>{
  if(!drag)return
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1]
  if(renderer&&!e.shiftKey){angle=drag[2]-dx*.007;tilt=clamp(drag[3]-dy*.008,.001,1.42)}
  else focus=[clamp(drag[4]-dx/dims()[2],0,1),clamp(drag[5]-dy/dims()[3],0,1)]
  redraw()
 }
 cv.onpointercancel=()=>drag=null
 cv.onpointerup=e=>{
  const click=drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5;drag=null
  if(!click||!samples)return
  const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
  let point
  if(renderer){
   ray.setFromCamera(new T.Vector2(2*x/w-1,1-2*y/h),camera)
   const hit=ray.intersectObject(mesh)[0]
   if(hit)point=[hit.uv.x,1-hit.uv.y]
  }else{const [a,b,c,d]=dims();point=[(x-a)/c,(y-b)/d]}
  if(!point||point.some(x=>x<0||x>1))return
  custom=focus=point;selected=-1;sel.value=-1;describe();draw()
 }
 cv.onkeydown=e=>{
  if(!e.key.startsWith('Arrow'))return
  e.preventDefault();angle+=(Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'))*.12
  tilt=clamp(tilt+(Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp'))*.1,.001,1.42);draw()
 }
 return ()=>{disposed=true;controller.abort();obs.disconnect();cancelAnimationFrame(raf);poster.onload=null;mesh?.geometry.dispose();mesh?.material.dispose();tex?.dispose();renderer?.dispose();renderer?.forceContextLoss()}
}
