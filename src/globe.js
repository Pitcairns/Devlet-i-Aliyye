// Orthographic ray intersection with a unit sphere. The scene and interactive points
// share the same world-to-view rotation. No WebGL or remote tiles are required.
const DEG=Math.PI/180
const {sin,cos,sqrt,atan2,asin,abs,min,max,hypot}=Math
const wrap=a=>((a+180)%360+360)%360-180
const clamp=(v,l,h)=>max(l,min(h,v))
const format=n=>('0'+n).slice(-2)
function locations(t){
 const city=(lat,lon,name,now,desc)=>({lat,lon,name,sub:now,desc})
 const cities=[
 city(41.01,28.97,'Kostantiniyye',t('İstanbul · Türkiye','Istanbul · Türkiye'),t('1453’ten sonra Osmanlı başkenti oldu. Osmanlı döneminde İstanbul ve Kostantiniyye adları uzun süre birlikte kullanıldı.','The city became the Ottoman capital in 1453. Both Istanbul and Kostantiniyye remained in use during the Ottoman period.')),
 city(40.18,29.06,t('Prusa','Prusa'),t('Bursa · Türkiye','Bursa · Türkiye'),t('1326’da Orhan Bey’in aldığı şehir, hanları ve ipek ticaretiyle gelişti.','Captured by Orhan in 1326, the city grew around caravanserais and the silk trade.')),
 city(41.68,26.56,'Hadrianopolis','Edirne · Türkiye',t('Rumeli’nin önde gelen yönetim merkezlerinden biri oldu. Selimiye Camii bu kentin siluetinde yükselir.','One of the main seats of power in Rumelia, the city is crowned by the Selimiye Mosque.')),
 city(40.64,22.94,'Selânik',t('Thessaloniki · Yunanistan','Thessaloniki · Greece'),t('Ege kıyısındaki liman kenti, Balkan içlerine uzanan kara yollarıyla Akdeniz ticaretini birbirine bağladı.','This Aegean port linked Mediterranean shipping to overland trade across the Balkans.')),
 city(47.50,19.04,'Budin',t('Budapeşte · Macaristan','Budapest · Hungary'),t('Tuna’nın batısındaki Budin 1541’de eyalet merkezi oldu. Bugün Budapeşte’nin Buda yakasında yer alır.','Buda, west of the Danube, became a provincial centre in 1541. It is now part of Budapest.')),
 city(43.86,18.42,'Saraybosna',t('Sarajevo · Bosna-Hersek','Sarajevo · Bosnia and Herzegovina'),t('15. yüzyılda İsa Bey’in vakıfları çevresinde gelişen şehrin merkezi, Başçarşı ve çevresidir.','The city grew around the endowments of İsa Bey in the 15th century. Its historic core centres on Baščaršija.')),
 city(33.51,36.29,t('Şam-ı Şerif','Şam-ı Şerif'),t('Şam · Suriye','Damascus · Syria'),t('Şam, Osmanlı döneminde Anadolu ve Balkanlar’dan gelen hacıların Hicaz yolunda toplandığı önemli bir duraktı.','During the Ottoman period pilgrims from Anatolia and the Balkans gathered here before travelling to the Hejaz.')),
 city(31.20,29.92,'İskenderiye',t('Alexandria · Mısır','Alexandria · Egypt'),t('Akdeniz’e açılan bu liman, Mısır’dan İstanbul’a giden ürünlerin dağıtımında önemliydi.','This Mediterranean port played a major role in the movement of goods from Egypt to Istanbul.')),
 city(45.03,35.38,'Kefe',t('Feodosiya · Kırım, Ukrayna','Feodosia · Crimea, Ukraine'),t('Karadeniz’in kuzeyindeki liman, 1475’te doğrudan Osmanlı idaresine girdi.','This port on the northern Black Sea came under direct Ottoman rule in 1475.')),
 city(41.00,39.72,'Trapezus','Trabzon · Türkiye',t('1461’de Osmanlı topraklarına katılan şehir, Karadeniz’den İran’a uzanan yolların başlıca limanlarındandı.','The city became Ottoman in 1461. It was a major link between Black Sea ports and overland routes to Iran.')),
 city(38.42,27.14,'Smyrna',t('İzmir · Türkiye','Izmir · Türkiye'),t('17. yüzyılda Avrupa ile Anadolu arasındaki ticaretin en canlı limanlarından biri hâline geldi.','In the 17th century this became a leading port of trade between Europe and Anatolia.')),
 city(31.78,35.23,'Kudüs-i Şerif',t('Kudüs · Jerusalem','Jerusalem'),t('Kanûnî döneminde şehrin surları yeniden inşa edildi. Hürrem Sultan’ın imareti burada kuruldu.','The walls were rebuilt under Süleyman. Hürrem Sultan established a public kitchen here.'))
 ]
 const ep=(lat,lon,name,sub,desc)=>({lat,lon,name,sub,desc})
 const prov=[
 ep(39.42,29.98,t('Anadolu','Anatolia'),t('Kütahya · 16. yy','Kütahya · 16th c.'),t('Anadolu beylerbeyliğinin merkezlerinden Kütahya, batı ve iç Anadolu’daki sancakların idaresinde önemliydi.','Kütahya was an administrative seat for districts across western and central Anatolia.')),
 ep(42.70,23.32,t('Rumeli','Rumelia'),t('Sofya · 16. yy','Sofia · 16th c.'),t('Rumeli beylerbeyi Balkanlar’daki sancakların idaresini üstlenirdi. Sofya uzun süre bu geniş eyaletin merkezlerinden biriydi.','The governor of Rumelia oversaw districts in the Balkans. Sofia served as one of its administrative centres for a long period.')),
 ep(37.87,32.49,'Karaman',t('Konya · 16. yy','Konya · 16th c.'),t('Orta Anadolu’daki Karaman eyaletinin yönetim merkezi Konya’ydı.','Konya served as the administrative seat of Karaman in central Anatolia.')),
 ep(44.78,17.19,t('Bosna','Bosnia'),t('Banaluka · 1580','Banja Luka · 1580'),t('Bosna’nın 1580’de kurulan beylerbeyliğinin ilk merkezi Banaluka oldu. Merkez daha sonra Saraybosna ve Travnik’e taşındı.','Banja Luka was the first seat of the province formed in 1580. Sarajevo and then Travnik served as later seats.')),
 ep(47.5,19.04,'Budin',t('Budin · 1541–1686','Buda · 1541–1686'),t('Tuna boyundaki eyaletin merkezi, bugünkü Budapeşte’nin batı yakasında yer alan Budin’di.','Buda, now the western part of Budapest, was the seat of this province along the Danube.')),
 ep(30.04,31.24,t('Mısır','Egypt'),t('Kahire · 1517','Cairo · 1517'),t('1517’de Osmanlı yönetimine giren Mısır, Kahire’den idare edildi. Nil’den beslenen tarım, eyalet gelirlerinin temeliydi.','Egypt came under Ottoman rule in 1517 and was governed from Cairo. Agriculture along the Nile generated much of its revenue.')),
 ep(36.2,37.16,t('Halep','Aleppo'),t('Halep · 16. yy','Aleppo · 16th c.'),t('16. yüzyıl ortasında ayrı bir eyaletin merkezi olan Halep, Anadolu, İran ve Akdeniz ticaretinin buluşma yeriydi.','A provincial centre by the middle of the 16th century, Aleppo linked Anatolia and Iran to the Mediterranean.')),
 ep(33.31,44.37,t('Bağdat','Baghdad'),t('Bağdat · 1534 ve 1638','Baghdad · 1534 and 1638'),t('1534’te Osmanlı eyaleti hâline geldi. Safevî idaresinin ardından 1638’de yeniden Osmanlı yönetimine geçti.','Organised as an Ottoman province in 1534, Baghdad came under Safavid rule and returned to Ottoman control in 1638.')),
 ep(36.75,3.06,t('Cezayir-i Garp','Algiers'),t('Cezayir · 16. yy','Algiers · 16th c.'),t('Kuzey Afrika’nın bu limanında Osmanlı hâkimiyeti içinde yerel yönetimlerin etkisi zamanla arttı.','Local authorities exercised growing autonomy under Ottoman sovereignty in this North African port.')),
 ep(32.89,13.19,t('Trablusgarp','Tripolitania'),t('Trablus · 1551','Tripoli · 1551'),t('Trablus’un 1551’de alınmasıyla Osmanlı idaresi Kuzey Afrika kıyılarında genişledi.','The capture of Tripoli in 1551 extended Ottoman rule along the North African coast.'))
 ]
 const path=(name,sub,desc,steps)=>({name,sub,desc,steps:steps.map(([lat,lon,name])=>({lat,lon,name})),lat:steps.reduce((s,n)=>s+n[0],0)/steps.length,lon:steps.reduce((s,n)=>s+n[1],0)/steps.length})
 const routes=[
 path(t('İpek kervanları','Silk caravans'),t('15–16. yüzyıllar','15th–16th centuries'),t('Tebriz’den gelen ham ipek, Anadolu’yu aşan kervanlarla Bursa’ya ulaşırdı. Buradaki hanlarda alınıp satılır, bir bölümü ipekli kumaşa dönüştürülürdü.','Caravans carried raw silk from Tabriz across Anatolia to Bursa. Here it changed hands in caravanserais or went to local weaving workshops.'),[[38.08,46.29,t('Tebriz','Tabriz')],[39.90,41.27,'Erzurum'],[39.75,37.02,'Sivas'],[40.31,36.55,'Tokat'],[40.18,29.06,'Bursa']]),
 path(t('Kahvenin yolu','The coffee route'),t('16–17. yüzyıllar','16th–17th centuries'),t('Yemen kahvesi Kızıldeniz üzerinden Mısır’a, oradan Akdeniz limanlarına taşınırdı.','Coffee from Yemen travelled up the Red Sea to Egypt, then on to ports around the Mediterranean.'),[[13.32,43.25,t('Moha','Mocha')],[21.5,39.17,t('Cidde','Jeddah')],[29.97,32.54,t('Süveyş','Suez')],[30.04,31.24,t('Kahire','Cairo')],[31.2,29.92,t('İskenderiye','Alexandria')],[41.01,28.97,t('İstanbul','Istanbul')]]),
 path(t('Hac kervanı','The pilgrimage caravan'),t('Osmanlı dönemi','Ottoman era'),t('Şam’da bir araya gelen hacılar, kuyuların ve konak yerlerinin belirlediği kara yoluyla Medine ve Mekke’ye giderdi.','Pilgrims assembled in Damascus. Wells and caravan stops shaped their overland journey to Medina and Mecca.'),[[33.51,36.29,t('Şam','Damascus')],[30.2,35.73,'Maʿan'],[28.38,36.56,t('Tebük','Tabuk')],[24.47,39.61,t('Medine','Medina')],[21.42,39.83,t('Mekke','Mecca')]]),
 path(t('Akdeniz ticareti','Mediterranean trade'),t('16–17. yüzyıllar','16th–17th centuries'),t('Venedik’ten Doğu Akdeniz’e giden tüccarlar Korfu ve Girit gibi adalara uğrardı. İskenderiye önemli bir baharat pazarıydı.','Traders from Venice called at islands such as Corfu and Crete. Alexandria was an important spice market.'),[[45.44,12.33,t('Venedik','Venice')],[39.62,19.92,t('Korfu','Corfu')],[35.34,25.13,t('Kandiye','Heraklion')],[31.2,29.92,t('İskenderiye','Alexandria')]]),
 path(t('Evliya Çelebi’nin gezileri','Evliya Çelebi’s travels'),t('17. yüzyıl','17th century'),t('Seyahatnâme’de anlattığı farklı yolculuklardan seçilmiş duraklar. Çizgi tek seferde izlenmiş bir güzergâhı göstermez.','Selected stops from different journeys recorded in the Book of Travels. The line joins places visited on separate trips.'),[[41.01,28.97,t('İstanbul','Istanbul')],[40.18,29.06,'Bursa'],[41,39.72,'Trabzon'],[48.2,16.37,t('Viyana','Vienna')],[21.42,39.83,t('Mekke','Mecca')],[30.04,31.24,t('Kahire','Cairo')]])
 ]
 return [routes,prov,cities]
}
window.mountGlobe=function mountGlobe(host,en=false,still=false){
 const t=(tr,eng)=>en?eng:tr,sets=locations(t)
 const names=[t('Yollar','Routes'),t('Eyaletler','Provinces'),t('Şehirler','Cities')]
 const button=(key,title,face)=>'<button data-planet="'+key+'" title="'+title+'" aria-label="'+title+'">'+face+'</button>'
 const node=document.createElement('section')
 node.className='dv-planet'
 node.innerHTML=`<div class="eg-segments">${names.map((a,i)=>'<button data-map="'+i+'">'+a+'</button>').join('')}</div>
 <div class="eg-layout"><div class="eg-chart">
 <div class="eg-screen" tabindex="0" role="group" aria-label="${t('Dünya küresi. Yön tuşlarıyla döndürün. Artı ve eksi ile yakınlığı değiştirin.','Earth. Use arrow keys to rotate, plus and minus to zoom.')}">
 <canvas class="eg-base" aria-hidden="true"></canvas><canvas class="eg-labels" aria-hidden="true"></canvas>
 <span class="eg-coords"></span><span class="eg-scale"></span><span class="eg-status">${t('Dünya yükleniyor…','Loading Earth…')}</span></div>
 <div class="eg-rail">${button('less',t('Uzaklaştır','Zoom out'),'−')}${button('more',t('Yakınlaştır','Zoom in'),'+')}${button('fit',t('Seçime odaklan','Focus on selection'),'◎')}${button('home',t('Küreyi göster','Show globe'),'⊕')}${button('spin',t('Küreyi döndür','Rotate globe'),'↻')}</div>
 </div>
 <div class="eg-article">
 <div class="eg-picker">${button('prev',t('Önceki','Previous'),'‹')}<select aria-label="${t('Yol, eyalet veya şehir seçin','Select a route, province or city')}"></select>${button('next',t('Sonraki','Next'),'›')}</div>
 <div class="eg-note" aria-live="polite"></div><div class="eg-steps"></div>
 <button data-planet="focus"></button></div></div>
 <div class="eg-hint">${t('Döndürmek için sürükleyin. Noktalara dokunun veya iki parmakla yakınlaştırın.','Drag to rotate. Tap a point or pinch to zoom.')}</div>
 <div class="eg-caption">${t('2004 uydu görüntüsünde tarihî merkezler gösterilir. Çizgiler seçili durakları birleştirir. Eyalet noktaları yönetim merkezleridir.','Historical locations on satellite imagery from 2004. Lines connect selected stops. Province markers indicate administrative seats.')} <a href="horizons/earth/credits.txt" target="_blank" rel="noopener">NASA GIBS · Blue Marble</a> · <a href="https://islamansiklopedisi.org.tr/eyalet" target="_blank" rel="noopener">TDV</a></div>`
 host.replaceChildren(node)
 const q=s=>node.querySelector(s),btn=id=>q('[data-planet="'+id+'"]')
 const screen=q('.eg-screen'),map=q('.eg-base'),overlay=q('.eg-labels'),ink=overlay.getContext('2d'),g=map.getContext('2d'),select=q('select'),status=q('.eg-status')
 const markers=new Map()
 let lat=31,lon=35,zoom=1,spin=false,goal=null,layer=0,index=0,stopIndex=-1,phase=.08,closed=false,texture
 let w=0,h=0,rx=0,ry=0,radius=0,cw=0,ch=0,pixels,scale=1,display=[],moving=false,changed=true,frame=0,last=0,labelsAt=0,slowUntil=0
 const mobile=()=>w<560||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4
 function orbit(){
  const phi=lat*DEG
  return {c:cos(phi),s:sin(phi),b:lon*DEG}
 }
 function project(o,a,b){
  const u=a*DEG,l=b*DEG-o.b,f=cos(u),k=cos(l)*f
  return [rx+radius*f*sin(l),ry-radius*(sin(u)*o.c-k*o.s),k*o.c+sin(u)*o.s]
 }
 function resize(){
  if(closed)return
  w=screen.clientWidth;h=screen.clientHeight
  if(!w||!h)return
  scale=min(window.devicePixelRatio||1,2)
  rx=w/2;ry=h/2
  overlay.width=Math.round(w*scale);overlay.height=Math.round(h*scale)
  ink.setTransform(scale,0,0,scale,0,0)
  dirty()
 }
 // For each visible pixel solve z from the sphere, then apply the inverse view
 // rotation to recover latitude and longitude for the equirectangular image.
 function paint(low){
  if(!texture||!w||!h)return
  const factor=min(scale,sqrt((low?(mobile()?38000:65000):(mobile()?220000:475000))/(w*h)))
  const mw=Math.round(w*factor),mh=Math.round(h*factor)
  if(mw!==cw||mh!==ch){map.width=cw=mw;map.height=ch=mh;pixels=g.createImageData(cw,ch)}
  const out=pixels.data,{data:tex,width:tw,height:th}=texture,o=orbit(),D=tw/(2*Math.PI),rad=radius*factor
  const x0=max(0,Math.floor(mw/2-rad)),x1=min(mw,Math.ceil(mw/2+rad))
  const y0=max(0,Math.floor(mh/2-rad)),y1=min(mh,Math.ceil(mh/2+rad))
  out.fill(0)
  for(let j=y0;j<y1;j++){
   const y=(mh/2-j-.5)/rad,rr=1-y*y
   for(let i=x0;i<x1;i++){
    const x=(i+.5-mw/2)/rad,k=rr-x*x
    if(k<0)continue
    const z=sqrt(k),u=atan2(x,z*o.c-y*o.s)+o.b,v=asin(clamp(y*o.c+z*o.s,-1,1))
    const col=(tw*1.5+u*D|0)%tw,row=min(th-1,max(0,th/2-v*D|0))
    const src=(row*tw+col)*4,b=(j*mw+i)*4
    const day=min(1,max(.0,.62*z-.53*x+.45*y+.40))
    const shade=.21+day*.92,edge=1-z,haze=edge*edge*edge
    const sea=tex[src+2]-tex[src]>20&&tex[src+1]<135
    const reflect=sea?max(0,.925*z-.32*x+.205*y)**66*47:0
    out[b]=tex[src]*shade+6+haze*72+reflect*.66
    out[b+1]=tex[src+1]*shade+11+haze*124+reflect*.85
    out[b+2]=tex[src+2]*shade+16+haze*171+reflect
    out[b+3]=min(255,255*k*rad*.5)
   }
  }
  g.putImageData(pixels,0,0)
 }
 function routePosition(steps,a){
  const x=clamp(a,0,.9999999)*(steps.length-1),i=Math.floor(x),f=x-i,A=steps[i],B=steps[i+1]
  const toXYZ=({lat,lon})=>[cos(lat*DEG)*cos(lon*DEG),cos(lat*DEG)*sin(lon*DEG),sin(lat*DEG)]
  const end=toXYZ(B),[u,v,z]=toXYZ(A).map((n,j)=>n+(end[j]-n)*f)
  return [atan2(z,hypot(u,v))/DEG,atan2(v,u)/DEG]
 }
 function annotate(){
  if(!w||!h)return
  const o=orbit(),list=layer===0?sets[0][index].steps:sets[layer],focused=layer===0?stopIndex:index
  ink.clearRect(0,0,w,h)
  const circle=(x,y,r,color)=>{ink.fillStyle=color;ink.beginPath();ink.arc(x,y,r,0,Math.PI*2);ink.fill()}
  if(layer===0){
   ink.lineWidth=2;ink.strokeStyle='#ffcb73';ink.shadowColor='#080c11';ink.shadowBlur=6;ink.beginPath()
   let prev=false
   for(let i=0;i<=120;i++){
    const [x,y,z]=project(o,...routePosition(list,i/120))
    if(z>0){if(!prev)ink.moveTo(x,y);else ink.lineTo(x,y)}
    prev=z>0
   }
   ink.stroke();ink.shadowBlur=0
  }
  display=list.map((p,i)=>({i,xy:project(o,p.lat,p.lon),p})).filter(({xy:[x,y,z]})=>z>.02&&x>2&&x<w-2&&y>2&&y<h-2)
   .sort((a,b)=>(b.i===focused)-(a.i===focused))
  const boxes=[]
  ink.font='600 12px manrope, sans-serif';ink.textAlign='center';ink.textBaseline='middle'
  for(const entry of display){
   const {i,p,xy:[x,y]}=entry
   const active=i===focused,first=i===0||i===list.length-1
   const size=ink.measureText(p.name).width+14
   const positions=[[x,y-24],[x,y+24],[x+size/2+12,y],[x-size/2-12,y]]
   if(active)positions.push([x,y-56],[x,y+56],[x,y-83],[x,y+83])
   for(const [a,b] of positions){
    if(a-size/2<5||a+size/2>w-5||b<33||b>h-15||boxes.some(([j,k,l])=>abs(k-b)<28&&abs(a-j)<size/2+l/2+4)||display.some(e=>abs(a-e.xy[0])<size/2+6&&abs(b-e.xy[1])<17))continue
    if(!active&&zoom<1.6&&layer===0&&!first)break
    if(abs(y-b)>30){
     ink.beginPath();ink.moveTo(x,y);ink.lineTo(a,b);ink.strokeStyle='#ffde9a';ink.lineWidth=1;ink.stroke()
    }
    entry.box=[a,b,size];boxes.push(entry.box)
    ink.fillStyle=active?'#f2cd88':'#091320e6';ink.fillRect(a-size/2,b-11,size,22)
    ink.fillStyle=active?'#241807':'#fff3d4';ink.fillText(p.name,a,b);break
   }
  }
  for(const {i,xy:[x,y]} of [...display].reverse()){
   const active=i===focused
   if(active)circle(x,y,13,'#ffb44877')
   circle(x,y,active?8:5.5,'#141920');circle(x,y,active?5.8:3.8,active?'#fff5b9':'#ffce7f')
  }
  if(!layer){
   const [x,y,z]=project(o,...routePosition(list,phase))
   if(z>0){circle(x,y,7,'#ffbe5666');circle(x,y,3,'#fffce7')}
  }
 }
 function update(time){
  frame=0;if(closed||!w||!h)return
  const delta=min(90,time-last)
  const live=spin||goal||markers.size>0
  if(live&&delta<31){request();return}
  last=time
  if(spin){lon=wrap(lon+delta*.007);changed=true}
  else if(goal){
   const f=1-Math.exp(-max(delta,1)/155)
   lon=wrap(lon+wrap(goal.lon-lon)*f);lat+=(goal.lat-lat)*f;zoom+=(goal.zoom-zoom)*f;changed=true
   if(abs(goal.lat-lat)+abs(wrap(goal.lon-lon))+abs(goal.zoom-zoom)<.09){
    ;({lon,lat,zoom}=goal);goal=null
   }
  }
  radius=.462*min(w,h)*zoom
  const animating=spin||!!goal||markers.size>0||time<slowUntil
  const flow=!still&&!layer&&!!texture&&!spin
  if(animating!==moving){moving=animating;changed=true}
  if(changed){
   paint(moving)
   q('.eg-coords').textContent=abs(lat).toFixed(1)+'°'+(lat>=0?t('K','N'):t('G','S'))+'　'+abs(lon).toFixed(1)+'°'+(lon>=0?t('D','E'):t('B','W'))
   q('.eg-scale').textContent=zoom.toFixed(1)+'×'
   btn('less').disabled=zoom<=.8;btn('more').disabled=zoom>=8
  }
  if(changed||flow&&time-labelsAt>45){if(flow)phase=(phase+min(100,time-labelsAt)/8200)%1;labelsAt=time;annotate()}
  changed=false
  if(animating||flow)request()
 }
 function request(){if(!frame&&!closed)frame=requestAnimationFrame(update)}
 function dirty(){changed=true;request()}
 function auto(on){
  spin=on;goal=null;btn('spin').setAttribute('aria-pressed',String(on))
  btn('spin').textContent=on?'Ⅱ':'↻'
  btn('spin').title=on?t('Durdur','Pause'):t('Döndür','Spin')
  btn('spin').setAttribute('aria-label',btn('spin').title);dirty()
 }
 function fly(a,b,s){
  auto(false)
  const dest={lat:clamp(a,-89.9,89.9),lon:wrap(b),zoom:clamp(s,.8,8)}
  if(still){lat=dest.lat;lon=dest.lon;zoom=dest.zoom}else goal=dest
  dirty()
 }
 function focus(){
  const item=sets[layer][index]
  let size=layer===2?5:3.35
  if(!layer){
   const extent=max(...item.steps.map(p=>hypot((p.lon-item.lon)*.85,p.lat-item.lat)))
   size=clamp(42/max(extent,1),1.25,4.7)
  }
  fly(item.lat,item.lon,size)
 }
 function pickStop(i){
  stopIndex=i
  const point=sets[0][index].steps[i]
  node.querySelectorAll('.eg-steps button').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
  fly(point.lat,point.lon,max(zoom,4.5))
 }
 function open(n,initial=false){
  const data=sets[layer]
  index=(n+data.length)%data.length;stopIndex=-1;select.value=index
  const a=data[index]
  q('.eg-note').innerHTML='<div>'+a.sub+'</div><h3>'+a.name+'</h3><p>'+a.desc+'</p>'
  q('.eg-steps').innerHTML=layer?'':a.steps.map((p,i)=>'<button data-step="'+i+'">'+p.name+'</button>').join('<span>›</span>')
  q('.eg-steps').querySelectorAll('button').forEach((el,i)=>el.onclick=()=>pickStop(i))
  btn('focus').textContent=(layer?t('Merkeze git','Go to centre'):t('Rotaya yaklaş','View route'))+' ↗'
  if(!initial)focus();else dirty()
 }
 function change(n,initial=false){
  layer=n
  node.querySelectorAll('[data-map]').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===n)))
  select.innerHTML=sets[n].map((p,i)=>'<option value="'+i+'">'+format(i+1)+' · '+p.name+'</option>').join('')
  open(0,initial)
 }
 node.querySelectorAll('[data-map]').forEach((el,i)=>el.onclick=()=>change(i))
 select.onchange=()=>open(Number(select.value))
 btn('next').onclick=()=>open(index+1);btn('prev').onclick=()=>open(index-1)
 btn('spin').onclick=()=>auto(!spin)
 btn('home').onclick=()=>fly(31,35,1)
 btn('focus').onclick=btn('fit').onclick=focus
 function magnify(k){auto(false);zoom=clamp(k*zoom,.8,8);slowUntil=performance.now()+120;dirty()}
 btn('less').onclick=()=>magnify(.72);btn('more').onclick=()=>magnify(1/.72)
 screen.onwheel=e=>{if(e.ctrlKey||!e.deltaY)return;e.preventDefault();magnify(Math.exp(clamp(-e.deltaY*.0025,-.35,.35)))}
 screen.onkeydown=e=>{
  const step=14/zoom
  const cmd={ArrowUp:()=>lat+=step,ArrowDown:()=>lat-=step,ArrowLeft:()=>lon-=step,ArrowRight:()=>lon+=step,Home:()=>btn('home').click(),'+':()=>magnify(1.33),'=':()=>magnify(1.33),'-':()=>magnify(.75),Enter:focus}
  if(!Object.hasOwn(cmd,e.key))return
  e.preventDefault();auto(false);cmd[e.key]();lon=wrap(lon);lat=clamp(lat,-89.9,89.9);dirty()
 }
 const gap=()=>{const [a,b]=markers.values();return a&&b?hypot(a.clientX-b.clientX,a.clientY-b.clientY):0}
 let clicked=false
 screen.onpointerdown=e=>{
  auto(false);screen.setPointerCapture?.(e.pointerId)
  markers.set(e.pointerId,e);clicked=markers.size===1
 }
 screen.onpointermove=e=>{
  const prev=markers.get(e.pointerId)
  if(!prev)return
  const dx=e.clientX-prev.clientX,dy=e.clientY-prev.clientY,old=gap()
  if(clicked&&abs(dx)+abs(dy)<5)return
  clicked=false;markers.set(e.pointerId,e)
  if(old>0)magnify(gap()/old)
  else{
   lon=wrap(lon-dx/(max(1,radius)*DEG*max(.35,cos(lat*DEG))))
   lat=clamp(lat+dy/(max(1,radius)*DEG),-89.9,89.9);dirty()
  }
 }
 screen.onpointerup=e=>{
  markers.delete(e.pointerId);dirty();if(!clicked)return
  const box=screen.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top
  const where=p=>p.box&&abs(x-p.box[0])<p.box[2]/2&&abs(y-p.box[1])<11?0:hypot(x-p.xy[0],y-p.xy[1])
  const p=display.filter(p=>where(p)<18).sort((a,b)=>where(a)-where(b))[0]
  if(p){if(!layer)pickStop(p.i);else open(p.i)}
 }
 screen.onpointercancel=screen.onlostpointercapture=e=>{markers.delete(e.pointerId);clicked=false;dirty()}
 const image=new Image()
 image.onload=()=>{
  if(closed)return
  const tmp=document.createElement('canvas'),s=tmp.getContext('2d')
  tmp.width=mobile()?2560:4096;tmp.height=tmp.width/2
  s.drawImage(image,0,0,tmp.width,tmp.height)
  texture=s.getImageData(0,0,tmp.width,tmp.height)
  tmp.width=tmp.height=1
  status.hidden=true;dirty()
 }
 image.onerror=()=>{if(!closed)status.textContent=t('Harita yüklenemedi','Imagery unavailable')}
 const obs=new ResizeObserver(resize);obs.observe(screen)
 change(0,true);resize();image.src='horizons/earth/blue.jpg'
 return ()=>{closed=true;cancelAnimationFrame(frame);obs.disconnect();image.onload=image.onerror=null;texture=pixels=null;node.remove()}
}
