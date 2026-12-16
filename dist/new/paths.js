const extensions={ataturk:openAtaturk,daily:dailyRoom,...divanGames.pages,vault:window.mountVault,worlds:worldsPage,compare:cityComparison,terrain:window.mountTerrain,hall:walkWorld,cities:walkWorld,build:walkWorld,books:readingRoom,voyage:routeBook,purse:pursePage,makam:makamRoom,music:musicPage,istanbul:window.mountIstanbul,globe:window.mountGlobe,album:myFamily,debates:questionsOfHistory,repair:conservation,study:academy,court:privateCourt,guide:guidePage,profile:profilePage,world:worldPage,stats:statistics,today:almanac,life:lifePage,council:councilPage,script:window.mountScript,palace:window.mountPalace,monuments:window.mountMonuments}
const library=[...collection,
 ['ataturk','Mustafa Kemal Atatürk','Mustafa Kemal Atatürk','1881 – 1938'],
 ['daily','Saray ve gündelik yaşam','Court and daily life','7 bölüm','7 chapters'],
 ['gamehub','Tarih oyunları','History games','Görevler ve rütbeler','Missions and ranks'],
 ...divanGames.catalog.map(a=>a.slice(0,5)),
 ['worlds','3B Dünyalar','3D Worlds','Gezinti','Tours'],
 ['compare','Dünden bugüne şehirler','Cities then and now','10 şehir','10 cities'],
 ['terrain','Anadolu kabartması','Anatolia relief','3B · Yükselti','3D · Elevation'],
 ['hall','Sanal müze','Museum halls','9 model','9 models'],
 ['cities','Osmanlı şehirleri','Ottoman cities','9 şehir','9 cities'],
 ['build','Bir caminin inşası','Building a mosque','7 aşama','7 stages'],
 ['books','Tarih kütüphanesi','History library','4 cilt','4 volumes'],
 ['voyage','Evliya Çelebi’nin yolları','Travels of Evliya Çelebi','2 rota','2 routes'],
 ['purse','Osmanlı ekonomisi','Ottoman economy','1489 – 1837'],
 ['makam','Saray musikisi','Court music','4 saz','4 instruments'],
 ['music','Müzik arşivi','Music archive','Mehter Marşları','Mehter Marches'],
 ['istanbul','Yaşayan İstanbul','Living Istanbul','1452 – 2026'],
 ['globe','Dünya küresi','The globe','3D'],
 ['court','Sarayda özel hayat','Private lives','36 padişah','36 sultans'],
 ['album','Aile albümüm','My family album','Soy ağacı','Family tree'],
 ['debates','Tarihin soruları','Historical debates','7 tartışma','7 debates'],
 ['repair','Restorasyon atölyesi','Restoration studio','İznik','İznik'],
 ['study','Eğitim merkezi','Study centre','TYT · AYT · KPSS'],
 ['palace','Sarayda bir gün','Inside Topkapı','3D · VR'],
 ['monuments','Mimari galeri','Architecture','6 yapı','6 buildings'],
 ['republic','Cumhuriyet’in ilk yılları','The early Republic','1923 – 1938'],
 ['world','Aynı yıl dünyada','That year in the world','1299 – 1938'],
 ['guide','Tarih rehberi','History guide','Sesli soru','Voice search'],
 ['life','Gündelik hayat','Everyday life','16. yüzyıl','16th century'],
 ['council','Şehri yönet','Govern a city','Simülasyon','Simulation'],
 ['script','Osmanlıca atölyesi','Ottoman Turkish','Yazı ve okuma','Reading & writing'],
 ['stats','Rakamlarla tarih','History in numbers','6 başlık','6 themes'],
 ['today','Tarihte bugün','On this day',new Date().toLocaleDateString(EN?'en-GB':'tr-TR',{day:'numeric',month:'long',timeZone:'Europe/Istanbul'})],
 ['profile','Çalışma defterim','My notebook','Profil','Profile']
]
const directoryGroups=[
 ['Yeni','New','hall cities books cinema purse voyage makam build music'],
 ['Oyunlar','Games','gamehub vizier trade town lab duel'],
 ['Tarih','History','chrono republic independence world today map stats debates'],
 ['Kişiler','People','ataturk tree rulers court people masters album'],
 ['Gezinti','Tours','vault worlds terrain compare istanbul globe palace monuments city museum'],
 ['Kültür','Culture','daily script repair life records culture'],
 ['Öğren','Study','study guide council quiz profile']]
const itemFor=k=>library.find(row=>row[0]===k)
const safeText=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
function validPlace(k){
 if(typeof k!=='string')return false
 if(itemFor(k))return true
 const m=/^(king|person|event|step|act)(\d+)$/.exec(k)
 return !!m && Number(m[2])<({king:36,person:12,step:shown.length,act:events.length,event:events.length})[m[1]]
}
function placeName(k){
 if(!validPlace(k))return ''
 return itemFor(k)?.[EN?2:1]||(/king/.test(k)?dynasty[+k.slice(4)].name:/person/.test(k)?people[+k.slice(6)][0]:events[+k.match(/\d+/)[0]].name)
}
function directory(h){
 const tile=k=>{let [key,t,e,a,b]=itemFor(k);return `<button data-go="${key}" class="link-${key}"><span>${tr(t,e)}</span><small>${tr(a,b||a)}</small><svg><use href="#next"/></svg></button>`}
 const tabs=[tr('Tümü','All'),...directoryGroups.map(a=>a[EN?1:0])]
 h.innerHTML=`<div class="spotlight">${['hall','cities','books'].map(tile).join('')}</div>
 <button data-go="ataturk" class="mk-entry"><span>1881　—　1938</span><strong>Mustafa Kemal Atatürk</strong><small>${tr('Hayatı, düşünceleri ve eserleri','Life, ideas and writings')} ↗</small></button>
 <div class="daily-entry"><button data-go="daily"><small>${tr('Saraydan çarşıya','From court to market')}</small>${placeName('daily')} ↗</button><button data-go="records"><small>${documentsData.length} ${tr('kayıt','records')}</small>${placeName('records')} ↗</button></div><div class="quickways"><button data-go="gamehub">${placeName("gamehub")}</button><button data-go="vault">${placeName("vault")}</button><button data-go="worlds">${placeName('worlds')}</button><button data-go="script">${placeName('script')}</button><button data-go="study">${placeName('study')}</button><button data-go="court">${placeName('court')}</button><button data-go="guide">${placeName('guide')}</button></div><div class="trail-tabs">${tabs.map((x,i)=>`<button data-filter="${i}">${x}</button>`).join('')}</div>
 <div id="trails"></div>
 <div class="preferences"><button data-go="sources">${tr('Kaynaklar','Sources')}</button><button data-go="motion">${paused?tr('Hareketi başlat','Enable motion'):tr('Hareketi durdur','Reduce motion')}</button><a href="?lang=${EN?'tr':'en'}">${tr('English','Türkçe')}</a></div>`
 function set(i){
 h.querySelectorAll('[data-filter]').forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
 $('#trails').innerHTML=directoryGroups.map(([t,e,keys],j)=>{
 if(i&&i!==j+1)return ''
 return `<div class="trail-title">${tr(t,e)}</div><div class="directory">${keys.split(' ').map(tile).join('')}</div>`
 }).join('');h.scrollTop=0
 }
 h.querySelectorAll('[data-filter]').forEach((el,i)=>el.onclick=()=>set(i))
 set(0)
 h.parentElement.querySelector('.toolbar').insertAdjacentHTML('beforeend',`<button data-go="profile" id="notebook">${tr('Defterim','Notebook')} ↗</button>`)
 return true
}
function horizonCredits(){
 return '<h3>'+tr('Görseller ve modeller','Imagery and models')+'</h3><p>'+tr('Şehir sokakları ve cami inşası temsili anlatımlardır. Sanal müzedeki dokuz model CC BY 4.0 lisanslıdır. Blender’da düzenlenip web için sıkıştırıldı. Eserlerin altında hazırlayan kişiye ve asıl modele ulaşabilirsiniz. Küredeki eyaletler merkezleriyle, yollar duraklarıyla gösterilir. Aile haritası Natural Earth verilerini kullanır.','Streets and construction stages are illustrative. Nine CC BY 4.0 models were prepared with Blender and compressed for the web. See each object for the creator and original source. The globe shows provincial centres and route stops. The family map uses Natural Earth data.')+'</p><p>'+[
 ['vault/sources.txt',tr('Hazine dairesi · Eser künyeleri','Treasury · Credits')],['divan/sources.txt',tr('Yeni bölümlerin kaynakları','New section credits')],['divan/models/credits.json',tr('Sanal müze · Model künyeleri','Museum halls · Model credits')],['horizons/palace/credits.txt','Topkapı · The Met & Poly Haven'],['horizons/earth/credits.txt','NASA Blue Marble'],['horizons/bosphorus/credits.txt',tr('Haliç','Golden Horn')],['https://polyhaven.com/a/studio_small_08','Studio Small 08'],['https://polyhaven.com/a/sandstone_blocks_05','Sandstone Blocks 05'],['https://polyhaven.com/a/wood_table_001','Wood Table 001'],['https://polyhaven.com/a/marble_01','Marble 01'],['https://www.naturalearthdata.com/','Natural Earth']
 ].map(([url,label])=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+'</a>').join(' · ')+'</p>'
}
const nowButton=$('#today')
nowButton.textContent=placeName('today')
const profileState={medals:[],name:'',share:false,last:'',seen:[],stars:[],scores:[0,0,0]}
let connected=false,pending,serial=Promise.resolve(),version=0
try{
 Object.assign(profileState,JSON.parse(localStorage.getItem('divan-notebook')||'{}'))
 const prev=JSON.parse(localStorage.getItem('divan-quiz')||'{}')
 profileState.scores=[0,1,2].map(i=>Math.max(profileState.scores[i]||0,prev[i]||0))
}catch{}
function persist(sync=true){
 try{localStorage.setItem('divan-notebook',JSON.stringify(profileState));localStorage.setItem('divan-quiz',JSON.stringify({...profileState.scores}))}catch{}
 if(sync&&profileState.name&&connected){
 clearTimeout(pending);pending=setTimeout(upload,450)
 }
}
function upload(){
 const body=JSON.stringify(profileState)
 serial=serial.then(async()=>{
 try{const r=await fetch('/api/profile',{method:'PUT',body,headers:{'Content-Type':'application/json'},keepalive:true})
 return r.ok}catch{return false}
 })
 return serial
}
async function loadNotebook(){
 if(typeof fetch!=='function')return
 const before=version
 try{const r=await fetch('/api/profile',{cache:'no-store'});if(!r.ok)return
 const p=await r.json();connected=true
 if(p&&before===version){
 p.medals=[...new Set([...(p.medals||[]),...profileState.medals])]
 p.seen=[...new Set([...p.seen,...profileState.seen])]
 if(profileState.last&&dialog.open)p.last=profileState.last
 p.scores=p.scores.map((n,i)=>Math.max(n,profileState.scores[i]))
 Object.assign(profileState,p)
 persist(false)
 }
 if(dialog.open&&$('.f-gamehub')){cleanup();cleanup=divanGames.pages.gamehub($('.f-gamehub .feature-body'))}
 if($('.f-profile')&&document.activeElement?.tagName!=='INPUT')profilePage($('.f-profile .feature-body'))
 }catch{}
}
loadNotebook()
function saveScores(results){
 profileState.scores=profileState.scores.map((n,i)=>Math.max(n,results[i]||0));persist()
}
function trackPlace(key){
 const mark=$('#savePlace')
 mark.hidden=true
 if(['menu','sources','profile','motion'].includes(key))return
 const k=mode==='king'?'king'+rulerNo:mode==='event'?'event'+eventNo:mode==='person'?'person'+personNo:key
 if(!validPlace(k))return
 const p=profileState
 p.last=k
 if(!p.seen.includes(k))p.seen.push(k)
 function star(){
 const on=p.stars.includes(k)
 mark.setAttribute('aria-pressed',on)
 mark.title=on?tr('Favorilerden çıkar','Remove favourite'):tr('Favorilere ekle','Add favourite')
 mark.setAttribute('aria-label',mark.title)
 mark.textContent=on?'★':'☆'
 }
 mark.hidden=false;star()
 mark.onclick=()=>{version++;p.stars=p.stars.includes(k)?p.stars.filter(a=>a!==k):[k,...p.stars];star();persist()}
 persist()
}
function profilePage(h){
 const p=profileState,scores=p.scores.reduce((a,b)=>a+b),count=p.seen.filter(a=>a.startsWith('event')).length
 const award=scores>=40||count>=10, nickname=safeText(p.name)
 h.innerHTML=`<div class="journal"><section>
 <div class="kicker">${tr('Okuma geçmişi','Reading history')}</div><h3>${nickname||tr('Gezgin','Visitor')}</h3>
 ${row('gamehub',placeName('gamehub'),divanGames.level().label)}
 <div class="trail-line"><span>${tr('Okunan olaylar','Events read')}</span><b>${count} / ${events.length}</b></div>
 <progress max="${events.length}" value="${count}"></progress>
 <div class="trail-line"><span>${tr('Sınav puanı','Quiz score')}</span><b>${scores} / 180</b></div><progress max="180" value="${scores}"></progress>
 ${validPlace(p.last)?row(p.last,placeName(p.last),tr('Devam et','Resume')):''}
 <h4>${tr('Favorilerim','Favourites')}</h4>${p.stars.filter(validPlace).map(k=>row(k,placeName(k),'★')).join('')||`<p>${tr('Bir bölümdeki ☆ simgesine dokunarak buraya ekleyin.','Tap ☆ in a section to save it here.')}</p>`}
 <button id="certificate" class="gold" ${award?'':'disabled'}>${tr('Katılım belgesi','Certificate')} ↓</button><small>${tr('10 olay okuyun veya sınavlarda 40 puan kazanın.','Read 10 events or earn 40 quiz points.')}</small></section>
 <section><h4>${tr('Üyelik ve profil','Membership and profile')}</h4>
 <p>${connected?tr('Takma adınızı kaydedince defteriniz bu sitedeki oturumunuza bağlanır.','Save a nickname to link your notebook to your sign-in on this site.'):tr('Defter bu cihazda saklanıyor.','Notebook saved on this device.')}</p>
 <form id="member"><label>${tr('Takma ad','Nickname')}<input required minlength="2" maxlength="28" value="${nickname}"></label>
 <label><input type="checkbox" ${p.share?'checked':''}> ${tr('Takma adımı ve puanımı site sıralamasında göster','Show my nickname and score on this site’s leaderboard')}</label>
 <button class="gold">${tr('Profili kaydet','Save profile')}</button><small role="status"></small></form>
 <h4>${tr('Liderlik tablosu','Leaderboard')}</h4><div id="ranks"></div>${row('quiz',placeName('quiz'),'→')}</section></div>`
 const rank=h.querySelector('#ranks')
 async function ranks(){
 let rows=[]
 try{if(connected){const r=await fetch('/api/rank',{cache:'no-store'});if(r.ok)rows=await r.json()}}catch{}
 rank.innerHTML=rows.length?rows.map((r,i)=>`<div class="trail-line"><span>${seq(i)}　${safeText(r.nickname)}</span><b>${r.points}</b></div>`).join(''):`<small>${tr('Henüz katılımcı yok.','No participants yet.')}</small>`
 }
 ranks()
 const form=$('#member')
 form.onsubmit=async e=>{
 e.preventDefault();const name=form.elements[0].value.trim(),status=form.querySelector('small')
 if(!/^[\p{L}\p{M}0-9 ._-]{2,28}$/u.test(name)){status.textContent=tr('2–28 harf veya rakam kullanın.','Use 2–28 letters or digits.');return}
 version++;p.name=name;p.share=form.elements[1].checked;persist(false)
 h.querySelector('h3').textContent=name
 const ok=connected&&await upload()
 status.textContent=ok?tr('Profiliniz kaydedildi.','Profile saved.'):tr('Yalnız bu cihazda kaydedildi.','Saved on this device only.')
 ranks()
 }
 $('#certificate').onclick=()=>{
 const paper=`<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="920"><rect width="100%" height="100%" fill="#112637"/><rect x="52" y="52" width="1296" height="816" fill="none" stroke="#dcbb7b" stroke-width="3"/><g text-anchor="middle" fill="#edcf98" font-family="Georgia,serif"><text x="700" y="180" font-size="54">Devlet-i Aliyye</text><text x="700" y="340" font-size="75">${tr('Katılım Belgesi','Certificate of Participation')}</text><text x="700" y="490" font-size="59" fill="white">${safeText(p.name)||tr('Gezgin','Visitor')}</text><text x="700" y="620" font-size="32">${count} ${tr('olay okundu','events read')} · ${scores} / 180 ${tr('puan','points')}</text><text x="700" y="750" font-size="28">${new Date().toLocaleDateString(EN?'en-GB':'tr-TR')}</text></g></svg>`
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([paper],{type:'image/svg+xml'}));a.download='Devlet-i-Aliyye.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }
}

if(!paused&&scrollY<2){
 const intro=document.createElement('div')
 intro.className='intro-ink';intro.setAttribute('aria-hidden','true')
 intro.innerHTML='<img src="tugra.svg" alt=""><span>Devlet-i Aliyye</span><small>1299　—　1938</small>'
 atlas.append(intro);setTimeout(()=>intro.remove(),1700)
}

const deepLink=new URLSearchParams(location.search).get('bolum')
if(deepLink==='menu'||itemFor(deepLink)){
 document.querySelector('.intro-ink')?.remove()
 openPage(deepLink)
}

// Keep the rest of the site usable if a collection asset fails to load.
function openAtaturk(h,en){
 try{
  if(typeof ataturkRoom==='function')return ataturkRoom(h,en)
 }catch(err){console.error('Atatürk',err)}
 h.onkeydown=null
 h.innerHTML=`<section class="mk"><div class="mk-pad">
  <div class="mk-date">1881 – 1938</div>
  <h3>Mustafa Kemal Atatürk</h3>
  <figure class="mk-inset"><img src="ata/0-2.webp" alt="Mustafa Kemal Atatürk"><figcaption class="mk-caption">Nationaal Archief · 1925–1938</figcaption></figure>
  <p>${tr('Selânik’te doğan Mustafa Kemal, 19 Mayıs 1919’da Samsun’a çıktı. Millî Mücadele’ye önderlik etti ve 29 Ekim 1923’te Türkiye Cumhuriyeti’nin ilk cumhurbaşkanı seçildi.','Born in Salonika, Mustafa Kemal arrived in Samsun on 19 May 1919. He led the National Struggle and was elected the first president of the Republic of Türkiye on 29 October 1923.')}</p>
  <p role="status">${tr('Bölümün tamamı yüklenemedi.','The full collection could not load.')}</p>
  <div class="mk-actions"><button class="mk-primary" data-retry>${tr('Yeniden yükle','Reload collection')}</button>
  <button data-go="person0">${tr('Kısa biyografiyi oku','Read the short biography')}</button></div>
 </div></section>`
 h.querySelector('[data-retry]').onclick=()=>{
  const address=new URL(location.href)
  address.searchParams.set('bolum','ataturk')
  address.searchParams.set('yenile',Date.now())
  location.replace(address.href)
 }
 return ()=>{}
}
