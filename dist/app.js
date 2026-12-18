// Pages serves the atlas without the optional account and match server.
const staticAtlas=location.hostname.endsWith('.github.io')||location.protocol==='file:'
const $=q=>document.querySelector(q), dialog=$('dialog'), view=$('#view'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const chapters=[
['1299','Kuruluş','Bir uç beyliğinin doğuşu','Osman Gazi’nin beyliği, 13. yüzyılın sonlarında Bizans sınırındaki Söğüt ve çevresinde gelişti. Bugün kuruluş yılı olarak anılan 1299, sonradan benimsenen simgesel bir tarihtir. İlk yılları anlatan kaynaklar sınırlı olduğu için tarihçiler farklı dönüm noktaları üzerinde durur.','1302’deki Bafeus (Koyunhisar) zaferi Osman Gazi’nin bölgedeki itibarını artırdı. Oğlu Orhan Bey’in 1326’da Bursa’yı almasıyla hanedan, ipek ticaretinin de canlandırdığı kalıcı bir yönetim merkezine kavuştu.'],
['1453','İstanbul’un Fethi','Haliç kıyısında yeni bir başkent','29 Mayıs 1453’te II. Mehmed’in ordusu Konstantinopolis’e girdi. Bizans İmparatorluğu sona erdi. Osmanlı sarayı, Edirne’den Boğaz’ın iki yakasındaki ticaret yollarını birbirine bağlayan İstanbul’a taşındı.','Fatih, farklı bölgelerden zanaatkârları ve tüccarları kente yerleştirdi. Bedesten çevresinde büyüyen çarşı, bugün Kapalıçarşı olarak tanıdığımız ticaret merkezinin çekirdeğini oluşturdu.'],
['1520','Kanûnî Devri','Süleyman’ın kırk altı yılı','I. Süleyman 1520’de tahta çıktığında Osmanlı yönetimi, babası I. Selim döneminde Suriye ve Mısır’a kadar uzanmıştı. Belgrad’ın alınması ve 1526’daki Mohaç zaferiyle Orta Avrupa’daki dengeler değişti.','İstanbul’da imparatorluğun gücünü en görünür kılan yapılardan biri Süleymaniye oldu. Mimar Sinan’ın tasarladığı külliyede caminin yanı sıra medreseler, hastane ve yemek dağıtılan bir imaret de vardı.'],
['1683','Viyana Kuşatması','Viyana’dan Karlofça’ya','1683’te Merzifonlu Kara Mustafa Paşa’nın yönettiği ikinci Viyana kuşatması, eylül ayında kente yardım için gelen kuvvetlerin üstün gelmesiyle sona erdi. Ardından Osmanlı Devleti birden fazla cephede uzun bir savaşa girdi.','1699 Karlofça Antlaşması ile Macaristan’ın büyük bölümü Habsburg yönetimine geçti. Yeni sınırların belirlenmesi için tarafların birlikte çalıştığı komisyonlar kuruldu. Harita ve diplomasi, sınır boylarında yeni bir önem kazandı.'],
['1839','Tanzimat','Gülhane’de okunan ferman','3 Kasım 1839’da Mustafa Reşid Paşa, Sultan Abdülmecid’in fermanını Gülhane’de okudu. Metin, halkın can, mal ve namus güvenliğinin sağlanacağını, vergi ve askerlik işlerinin kurallara bağlanacağını ilan ediyordu.','Tanzimat boyunca taşra idaresi, mahkemeler ve eğitim kurumları yeniden düzenlendi. 1856 Islahat Fermanı gayrimüslim tebaanın hakları üzerinde özellikle durdu. Hukuki eşitliğin günlük hayata nasıl yansıyacağı ise tartışılmaya devam etti.'],
['1922','Saltanatın Sonu','Saltanatın kaldırılması','Birinci Dünya Savaşı sonrasında İstanbul işgal altındaydı. 23 Nisan 1920’de Ankara’da Büyük Millet Meclisi açıldı. Millî Mücadele’nin ardından barış görüşmelerinde ülkeyi hangi hükümetin temsil edeceği sorusu gündeme geldi.','1 Kasım 1922’de Meclis saltanatı kaldırdı. Son Osmanlı padişahı VI. Mehmed 17 Kasım’da İstanbul’dan ayrıldı. Türkiye Cumhuriyeti 29 Ekim 1923’te ilan edildi. Saltanattan ayrılan halifelik ise 3 Mart 1924’te kaldırıldı.']]
const arts=[
['İznik çinileri','','16. yüzyıl İznik atölyeleri kuvars ağırlıklı beyaz bir hamur kullandı. Ustalar lale, karanfil ve kıvrık yaprakları kobalt mavisi, turkuaz ve kabarık mercan kırmızısıyla boyadı. Şeffaf sırın altında korunan bu desenler hem duvarları hem sofraları süsledi. İstanbul’daki Rüstem Paşa Camii, bu çeşitliliğin bir arada görülebileceği yapılardandır.'],
['Sinan’ın kubbeleri','','Mimar Sinan, Edirne’deki Selimiye Camii’nde büyük kubbeyi sekiz taşıyıcıya oturttu. Pencerelerden süzülen ışık, iç mekânı tek bir bütün olarak algılamayı kolaylaştırır. Dışarıda ise kubbeyi çevreleyen dört ince minare, yapıyı kentin uzak noktalarından görünür kılar.'],
['Hat ve tuğra','','Padişahın işareti olan tuğra, ferman ve beratların başında yer alırdı. Hükümdarın ve babasının adlarını içeren yazı, yukarı uzanan üç tuğ ve sola açılan iki kavisle ayırt edilir. Sitenin başlığında Kanûnî Sultan Süleyman’ın tuğrasını görebilirsiniz.'],
['Minyatürde kentler','','Matrakçı Nasuh, Kanûnî’nin Irakeyn Seferi sırasında geçilen yerleri Beyân-ı Menâzil adlı eserinde resmetti. Kentleri kuşbakışı gösterirken binaları cepheden çizmesi, tek bir sayfada hem yolları hem de yapıların karakterini görmemizi sağlar.'],
['Mûsiki ve meşk','','Osmanlı müziğinde meşk, hocanın eseri bölüm bölüm icra ettiği, öğrencinin dinleyip tekrar ederek öğrendiği bir aktarım yoluydu. Bu sayede ezginin yanı sıra vurgular, süslemeler ve usul de kuşaktan kuşağa taşındı.']]
let cleanup=()=>{}
const title=(a,b)=>'<div class="kicker">'+a+'</div><h2 id="heading">'+b+'</h2>'
const row=(k,t,s='')=>'<button class="row" data-go="'+k+'">'+t+'<span>'+s+'</span></button>'
const list=data=>data.map(([t,y,p])=>'<details><summary>'+t+'<span>'+y+'</span></summary><p>'+p+'</p></details>').join('')
function openPage(k){
 if(!validPlace(k)&&!['motion','menu','sources'].includes(k))return
 displayPage(k)
 if(dialog.open)trackPlace(k)
}
function displayPage(k){
cleanup();cleanup=()=>{}
syncMarch(k)
if(navigateHistory(k))return
if(openFeature(k))return
else if(k==='motion'){paused=!paused;motion();dialog.close();return}
else if(k==='culture')view.innerHTML=title('Osmanlı mirası','Kültür ve Sanat')+list(arts)+row('vault',placeName('vault'),'3D')+row('hall',tr('Sanal müze','Museum halls'),'9')+row('museum','3D Müze','13 eser')
else if(k==='sources')view.innerHTML=EN?englishSources():title('Okuma rehberi','Kaynaklar')+'<p>Tarih şeridi 1299’dan 1938’e uzanan sekiz dönemi kapsar. Dönem başlıkları gezinmeyi kolaylaştırmak için seçilmiştir. İlk hükümdarların saltanat tarihleri kaynaklara göre değişebilir. Profiller ilk tahta çıkış sırasına göre dizilmiştir. Her profildeki olaylar, o dönemde farklı kişilerin yürüttüğü işleri de içerir. Ayrıntılı okumalar için Türkiye Diyanet Vakfı İslâm Ansiklopedisi’ndeki ilgili maddelere başvurabilirsiniz.</p><p>'+[['osmanlilar','Osmanlılar'],['osman-i','Osman Gazi'],['mehmed-ii','II. Mehmed'],['suleyman-i','I. Süleyman'],['tanzimat','Tanzimat'],['cini','Çini']].map(([u,t])=>'<a target="_blank" rel="noopener" href="https://islamansiklopedisi.org.tr/'+u+'">'+t+'</a>').join(' · ')+'</p><p>Genel tarih için Halil İnalcık, <i>Osmanlı İmparatorluğu Klasik Çağ (1300–1600)</i> ve Donald Quataert, <i>Osmanlı İmparatorluğu 1700–1922</i>.</p><p>Millî Mücadele için Mustafa Kemal Atatürk’ün <i>Nutuk</i> adlı eserine, <a href="https://ataturkansiklopedisi.gov.tr/" target="_blank" rel="noopener">Atatürk Ansiklopedisi</a>’ne ve TBMM Zabıt Ceridesi’nin 23 Ağustos ve 29 Ekim 1923 oturumlarına bakabilirsiniz. Kişiler, tanınmalarını kolaylaştırmak için sonradan aldıkları soyadlarıyla anılmıştır. Wikimedia Commons fotoğraflarının bazısı 1923 sonrasına aittir. Görsel künyelerine her profilden ulaşabilirsiniz.</p><p>Padişah portreleri ve sahne resimleri yapay zekâ ile üretilmiş temsili görsellerdir. İlk koleksiyondaki 13 eser, dönem özelliklerinden esinlenen temsili modellerdir. Sikkede Kanûnî’nin tuğrası örnek olarak kullanıldı. Saray maketi ikinci avluya odaklanır. Klasik anlatım Piper DFKI Türkçe modeliyle üretilmiştir. <a href="https://github.com/marytts/dfki-ot-data/" target="_blank" rel="noopener">DFKI veri seti</a> · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener">CC BY-NC-SA 4.0</a>. İngilizce kayıtlar Piper ve <a href="https://keithito.com/LJ-Speech-Dataset/" target="_blank" rel="noopener">LJ Speech</a> ile hazırlanmıştır. Ortam müziği bu site için dijital olarak bestelenmiştir. Müzik arşivinde Üstâd Kemânkeş’in “Mehter Marşları” listesi YouTube üzerinden oynatılır. İstanbul maketi ve tarihî sınırlar yaklaşık gösterimlerdir.</p><a href="https://commons.wikimedia.org/wiki/File:Tughra_of_Suleiman_I_the_Magnificent.svg" target="_blank" rel="noopener">Tuğra görseli · Wikimedia Commons</a>'
else if(k==='museum'){
 cleanup=museum(paused)
 $('.stage').insertAdjacentHTML('beforeend','<button class="hub-return round" data-go="menu" aria-label="'+tr('Keşfet','Explore')+'"><span class="squares"></span></button>')
}
if(k==='sources')view.innerHTML+=marchCredit()+horizonCredits()
if(k==='culture')view.innerHTML+=row('music',tr('Mehter Marşları','Mehter Marches'),'YouTube')+row('script',tr('Osmanlıca atölyesi','Ottoman Turkish'),'↗')+row('repair',tr('Restorasyon atölyesi','Restoration studio'),'↗')+row('masters',tr('İz bırakanlar','Notable figures'),'8')
if(k==='culture'||k==='sources') view.insertAdjacentHTML('afterbegin','<button class="return" data-go="menu">← '+tr('Keşfet','Explore')+'</button>')
localize(view)
if(!dialog.open)dialog.showModal()
dialog.scrollTop=0;$('.exit').focus({preventScroll:true})
if(!paused)view.animate([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:270})
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-go]');if(b)openPage(b.dataset.go)})
$('.exit').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>{if(dialog.open)return;$('#savePlace').hidden=true;mode="";cleanup();cleanup=()=>{};syncMarch()}
let paused=reduced
let sound,master,playing=false,note=0
let soundtrack=null
const scores=[
[293.66,349.23,392,440,523.25,440,392,329.63,293.66,220,261.63,293.66],
[246.94,261.63,311.13,329.63,370,392,370,329.63,311.13,261.63,220,246.94],
[329.63,370,392,493.88,440,392,370,440,392,329.63,293.66,329.63],
[220,261.63,293.66,329.63,293.66,261.63,220,196,220,246.94,261.63,220],
[261.63,293.66,311.13,392,349.23,311.13,293.66,233.08,261.63,196,233.08,261.63],
[293.66,370,440,587.33,493.88,440,392,440,370,329.63,277.18,293.66]]
function play(){
 const now=sound.currentTime,seq=scores[soundtrack??[0,1,2,2,4,0,3,5][Math.max(0,page)]]
 for(let freq of [seq[0]/4,seq[0]/2,seq[note%12],seq[note%12]*2.003]){
 let osc=sound.createOscillator(),gain=sound.createGain()
 osc.frequency.value=freq;osc.connect(gain);gain.connect(master)
 gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(freq<200?.07:freq>530?.012:.068,now+.24);gain.gain.exponentialRampToValueAtTime(.0001,now+4.4);osc.start(now);osc.stop(now+4.5)
 }note++
}
let timer
function toggleAmbience(){
 if(!sound){sound=new AudioContext;master=sound.createGain();master.connect(sound.destination)}
 sound.resume();playing=!playing;master.gain.setTargetAtTime(playing?.65:0,sound.currentTime,.12)
 if(playing){play();timer=setInterval(play,1400)}else clearInterval(timer)
 updateSoundButton()
}

// Scroll-synchronised chapters, with native wheel, touch and keyboard scrolling.
const atlas=$('#atlas'),nav=$('.chapternav'),scenes=[...document.querySelectorAll('.scene')],copies=[...document.querySelectorAll('.copy')],stops=[...document.querySelectorAll('.stops div')]
const labels=EN?['Introduction','Timeline','Sultans','Arts & Culture','National Struggle','Atatürk','Living Istanbul','3D Museum']:['Giriş','Kronoloji','Padişahlar','Kültür ve Sanat','Millî Mücadele','Atatürk','Yaşayan İstanbul','3D Müze']
nav.innerHTML=labels.map((label,i)=>'<button data-skip="'+i+'"><span>'+label+'</span></button>').join('')
const sceneLinks=nav.querySelectorAll('[data-skip]')
$('#chapterCount').textContent=String(labels.length).padStart(2,'0')
let page=-1,position=0,target=0,refresh=true,vase,prevTime=0
const clamp=(f,max=1)=>Math.min(max,Math.max(0,f))
function measure(){
 target=clamp(scrollY/(stops[0].offsetHeight||innerHeight),labels.length-1)
 refresh=true
}
function jump(n){
 if(dialog.open)return
 const dest=(n+labels.length)%labels.length
 window.scrollTo({top:stops[dest].offsetTop,behavior:paused?'instant':'smooth'})
}
document.addEventListener('click',e=>{
 let link=e.target.closest('[data-skip]')
 if(link)jump(Number(link.dataset.skip))
})
$('.pager .prev').onclick=()=>jump(page-1)
$('.pager .next').onclick=$('#scroll').onclick=()=>jump(page+1)
addEventListener('keydown',e=>{
 if(dialog.open||e.defaultPrevented||e.target.closest?.('input,select,textarea,[contenteditable]')||e.altKey||e.ctrlKey||e.metaKey)return
 let delta={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowLeft:-1,ArrowUp:-1,PageUp:-1}[e.key]
 if(delta){e.preventDefault();jump(clamp(page+delta,labels.length-1))}
})
function show(n){
 if(n===page)return
 page=n
 atlas.classList.toggle('light',n===1)
 copies.forEach((c,i)=>{
 c.inert=n!==i;c.classList.toggle('current',i===n)
 sceneLinks[i].setAttribute('aria-current',i===n?'true':'false')
 })
 $('#num').textContent=String(n+1).padStart(2,'0')
 $('#scroll span').textContent=n===labels.length-1?tr('Başa dön','Back to start'):tr('Kaydır','Scroll')
}
function compose(){
 show(Math.round(position))
 $('.meter i').style.width=(100*(1+position)/labels.length)+'%'
 scenes.forEach((s,i)=>{
 const distance=position-i,visible=distance>-1&&distance<1
 s.style.visibility=visible?'visible':'hidden'
 if(!visible)return
 s.style.transform=paused||s.classList.contains('founder')?'none':'perspective(1350px) translateZ('+(-Math.abs(distance)*120)+'px) rotateY('+(distance*8)+'deg) scale('+(1+Math.abs(distance)*.24)+')'
 let f=clamp(1+distance)
 s.style.clipPath=f===1?'none':'circle('+((1-Math.cos(f*Math.PI))*56)+'vmax at 69% 48%)'
 })
}
function motion(){atlas.classList.toggle('still',paused);refresh=true}
let mx=0,my=0,dx=0,dy=0
addEventListener('pointermove',e=>{dx=e.clientX/innerWidth-.5;dy=e.clientY/innerHeight-.5})
const rider=$('#rider'),sun=$('#sun'),brush=sun.getContext('2d')
let field=null
// Only draw gold flecks where the painting shows clear sky.
function measureSky(){
 let w=sun.clientWidth,h=sun.clientHeight
 if(!rider.naturalWidth||!w||!h)return
 let scale=Math.min(devicePixelRatio||1,2)
 sun.width=w*scale;sun.height=h*scale
 brush.setTransform(scale,0,0,scale,0,0)
 const r=rider.getBoundingClientRect(),css=getComputedStyle(rider)
 let iw=r.width,ih=r.height,x=r.left,y=r.top,portrait=rider.naturalHeight>rider.naturalWidth
 if(css.objectFit==='cover'){
 const cover=Math.max(iw/rider.naturalWidth,ih/rider.naturalHeight)
 iw=rider.naturalWidth*cover;ih=rider.naturalHeight*cover
 const [px,py]=css.objectPosition.split(' ').map(parseFloat)
 x+=(r.width-iw)*px/100;y+=(r.height-ih)*py/100
 }
 let sample=document.createElement('canvas')
 sample.width=Math.ceil(w/2);sample.height=Math.ceil(h/2)
 const g=sample.getContext('2d')
 g.fillStyle='#094c9c';g.fillRect(0,0,w,h)
 g.drawImage(rider,x/2,y/2,iw/2,ih/2)
 field={w,h,cx:x+iw*(portrait?.69:.772),cy:y+ih*(portrait?.495:.157),rad:Math.min(w,h)*(portrait?.55:.46),stride:sample.width,blue:g.getImageData(0,0,sample.width,sample.height).data}
 refresh=true
}
function shine(time){
 if(!field)return
 const {w,h,cx,cy,rad,stride,blue}=field
 brush.clearRect(0,0,w,h)
 const mobile=w<=h
 for(let j=0;j<12;j++){
 let p=(j+(time*.000105)%1)/12
 let radius=rad*(.2+.8*p),count=Math.round(2*Math.PI*radius/(mobile?4.7:6))
 let alpha=(1-p)**1.35*Math.min(1,p*15)
 brush.fillStyle='rgba(255,215,132,'+alpha*.93+')'
 brush.beginPath()
 for(let n=0;n<count;n++){
 let a=n*Math.PI*2/count+time*.000019*(j%2?1:-1)
 let xx=cx+radius*Math.cos(a)+mx*12,yy=cy+radius*Math.sin(a)+my*10
 if(xx<0||xx>=w||yy<0||yy>=h)continue
 let k=((yy>>1)*stride+(xx>>1))*4
 if(blue[k+2]-blue[k]<72||blue[k+2]-blue[k+1]<24)continue
 let size=(.78+(1-p)*.82)*(mobile?.84:1)
 brush.moveTo(xx+size,yy);brush.arc(xx,yy,size,0,Math.PI*2)
 }
 brush.fill()
 }
}
function tick(t){
 requestAnimationFrame(tick)
 if(dialog.open||document.hidden)return
 const dt=Math.min(80,t-prevTime)
 if(dt<30&&!refresh)return
 prevTime=t
 const gap=target-position
 if(refresh||gap!==0){
 position=paused||Math.abs(gap)<.001?target:position+gap*(1-Math.exp(-dt/69))
 compose()
 }
 if(!paused){mx+=(dx-mx)*.08;my+=(dy-my)*.08
 if(Math.abs(dx-mx)+Math.abs(dy-my)>.0005) $('.story').style.transform='perspective(1300px) rotateY('+mx*1.35+'deg) rotateX('+(-my*1.35)+'deg) translate3d('+mx*12+'px,'+my*9+'px,0)'
 }else $('.story').style.transform='none'
 if(position<1&&(!paused||refresh))shine(paused?0:t)
 if(position>labels.length-2&&(!paused||refresh)){
 vase??=window.vasePreview($('#preview'))
 vase((paused?0:t*.00032)+position*2.7+mx*.5,.15+my*.22)
 }
 refresh=false
}
motion();measure();position=target;compose()
addEventListener('scroll',measure,{passive:true})
addEventListener('resize',()=>{measure();measureSky()})
rider.addEventListener('load',measureSky)
if(rider.complete)measureSky()
requestAnimationFrame(tick)
