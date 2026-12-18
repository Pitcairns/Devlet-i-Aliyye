if(EN)applyEnglish()
const periods=[
 [1299,1452,'Beylik ve Rumeli'],
 [1453,1566,'İmparatorluğun genişlemesi'],
 [1567,1698,'Saray ve sınırlar'],
 [1699,1788,'Diplomasi ve yenilikler'],
 [1789,1875,'Reformlar ve Tanzimat'],
 [1876,1917,'Meşrutiyet ve dünya savaşı'],
 [1918,1923,'Millî Mücadele ve Cumhuriyet']
]
periods.push([1923,1938,tr('Cumhuriyet’in ilk yılları','The early Republic')])
if(EN)['Principality and Rumelia','Imperial expansion','Court and frontiers','Diplomacy and innovation','Reform and Tanzimat','Constitutional rule and world war','National Struggle and Republic'].forEach((label,i)=>periods[i][2]=label)
const events=dynasty.slice(0,35).flatMap((king,r)=>king.items.map(([year,date,name,text])=>({r,year,date,name,text,members:[]})))
 .concat(struggle.map(([iso,name,members,text,original])=>({
   year:Number(iso.slice(0,4)),date:new Date(iso+'T12:00:00Z').toLocaleDateString(EN?'en-GB':'tr-TR',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}),
   name,members,text,r:original===undefined?null:35,iso
 })))
 .sort((a,b)=>a.year-b.year||(a.year===1622?b.r-a.r:0))
const startRepublic=events.length
events.push(...republicEra.map(([iso,t,p,enT,enP,source])=>({
 iso,year:+iso.slice(0,4),date:new Date(iso+'T12:00:00Z').toLocaleDateString(EN?'en-GB':'tr-TR',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}),
 name:tr(t,enT),text:tr(p,enP),source,modern:true,r:null,members:[]
})))
events.forEach((e,i)=>{e.id=i;e.period=e.modern?7:periods.findIndex(([a,b])=>e.year>=a&&e.year<=b)})
copies[1].querySelector('p').textContent=tr('Beylikten Cumhuriyet’e sekiz dönemi ve '+events.length+' olayı keşfedin.','Explore eight periods and '+events.length+' events, from the principality to the Republic.')
document.querySelector('meta[name=description]').content=tr('1299’dan 1938’e Osmanlı ve Cumhuriyet tarihini haritalar, belgeler ve 3D müzeyle keşfedin.','Explore Ottoman and Turkish history from 1299 to 1938 with interactive maps, documents and a 3D museum.')

let rulerNo=0,eventNo=0,era=-1,phrase='',shown=events,mode='',scrollMark=0,fromProfile='',personNo=0
const fold=s=>s.toLocaleLowerCase('tr').replace(/[٠-٩۰-۹]/g,d=>String(d.charCodeAt(0)&15)).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/mehmet/g,'mehmed').replace(/murat/g,'murad').replace(/ahmet/g,'ahmed').replace(/mahmut/g,'mahmud').replace(/bayezit/g,'bayezid')
const seq=n=>String(n+1).padStart(2,'0')
function picture(n){
 const x=(n%3)*50,y=Math.floor(n%9/3)*50
 return '<div class="likeness" aria-hidden="true" style="background-image:url(house'+Math.floor(n/9)+'.webp);background-position:'+x+'% '+y+'%"></div>'
}
function switches(prefix,n,total,label,caption){
 let side=(v,next)=>{
 const nearby=prefix==='king'?dynasty[(v+total)%total].name:prefix==='person'?people[(v+total)%total][0]:''
 return '<button data-go="'+prefix+((v+total)%total)+'" class="'+(next?'next':'prev')+'" aria-label="'+(EN?(next?'Next ':'Previous ')+({king:'sultan',person:'person',step:'event'})[prefix]:(next?'Sonraki ':'Önceki ')+label)+'" '+(total<2?'disabled':'')+'><svg><use href="#next"/></svg><span>'+(next?'Sonraki':'Önceki')+(nearby?'<b>'+nearby+'</b>':'')+'</span></button>'
 }
 return '<div class="switches">'+side(n-1,false)+'<span>'+caption+'</span>'+side(n+1,true)+'</div>'
}
function kingPage(n){
 rulerNo=n
 const k=dynasty[n]
 const choices=dynasty.map((item,j)=>'<option value="'+j+'" '+(j===n?'selected':'')+'>'+seq(j)+' · '+item.name+'</option>').join('')
 const acts=events.filter(e=>e.r===n).map(e=>'<li><button data-go="act'+e.id+'"><span class="when">'+e.date+'</span><span>'+e.name+'</span><svg><use href="#next"/></svg></button><p>'+e.text+'</p></li>').join('')
 return `<div class="archive sovereign">
 <div class="toolbar"><select id="kingSelect" aria-label="Padişah seç">${choices}</select><button data-go="tree">${tr('Soy ağacı','Family tree')}</button><button class="king-date" data-go="chrono">Tarih şeridi</button></div>
 <div class="reading" tabindex="0" role="region" aria-label="Padişah profili">
 <div class="biography">
 <figure>${picture(n)}<figcaption>Temsili portre</figcaption></figure>
 <div class="identity"><div class="kicker">${EN?'Ottoman sultan '+(n+1):(n+1)+'. Osmanlı padişahı'}</div><h2 id="heading">${k.name}</h2><div class="years">${k.years}</div></div>
 <div class="deeds"><p>${k.intro}</p><button class="read-court" data-go="court">${tr('Özel hayatı ve saraydan izler','Private life and the court')} ↗</button><h3>İcraatlar ve dönem olayları</h3>
 <ul>${acts}</ul><a href="${k.url}" target="_blank" rel="noopener">Biyografiyi Vikipedi’de oku</a></div>
 </div></div>
 ${switches('king',n,36,'padişah',seq(n)+' / 36')}</div>`
}
function catalogue(){
 const options=periods.map(([a,b,label],i)=>'<option value="'+i+'" '+(era===i?'selected':'')+'>'+a+'–'+b+' · '+label+'</option>').join('')
 return `<div class="archive chronology"><div class="toolbar"><h2 id="heading">Tarih şeridi</h2><button id="bioJump" data-go="rulers">Padişahlar</button></div>
 <div class="find"><select id="eraFilter" aria-label="Dönem seç"><option value="-1">${tr('Tüm dönemler','All periods')} · 1299–1938</option>${options}</select>
 <input type="search" id="query" autocomplete="off" placeholder="Olay, yıl veya kişi ara" aria-label="Olay, yıl veya kişi ara"></div>
 <div class="results"><span id="amount" role="status"></span><button id="reset">Filtreleri temizle</button></div>
 <div class="reading" tabindex="0" role="region" aria-label="Olay listesi" id="eventList"></div></div>`
}
// Search both the underlying records and the words shown in the selected language.
function searchText(values){
 const words=values.filter(x=>x!=null)
 const localized=exploreLocale.active?words.map(exploreLocale.text):[]
 return fold(words.concat(localized).join(' '))
}
function filterList(){
 const terms=fold(phrase).split(/\s+/).filter(Boolean)
 shown=events.filter(e=>{
  const name=dynasty[e.r]?.name||'',p=periods[era]
  if(p&&e.period!==era)return false
  const hay=searchText([name,e.date,e.name,e.text,patronAliases[e.r]||'',...e.members.map(m=>people[m][0]),e.modern?'Cumhuriyet Republic Atatürk reform':e.iso?'Millî Mücadele Kurtuluş Savaşı':''])
  return terms.every(t=>hay.includes(t))
 })
 const strip=$('#eventList')
 const jump=$('#bioJump')
 jump.dataset.go=era===6?'people':'rulers'
 jump.textContent=era===6?'Kişiler':'Padişahlar'
 $('#amount').textContent=exploreLocale.active?exploreLocale.local('Events')+' · '+shown.length.toLocaleString(chosenLanguage):shown.length+(EN?(shown.length===1?' event':' events'):' olay')
 $('#reset').hidden=era<0&&!phrase
 let last
 strip.innerHTML=shown.map(e=>{
  const p=periods[e.period]
  let header=last!==p?'<h3>'+p[2]+' <small>'+p[0]+'–'+p[1]+'</small></h3>':''
  last=p
  const subtitle=e.modern?periods[7][2]:e.iso?(e.members.slice(0,2).map(i=>people[i][0]).join(' · ')||'Millî Mücadele'):dynasty[e.r].name
  return header+'<button class="moment" data-go="event'+e.id+'"><span class="when">'+e.date+'</span><span><strong>'+e.name+'</strong><small>'+subtitle+'</small></span><svg><use href="#next"/></svg></button>'
 }).join('')||'<p class="empty">Bu aramayla eşleşen olay bulunamadı. Başka bir yıl ya da isim deneyin.</p>'
 if(EN)localize(view)
 strip.scrollTop=scrollMark
}
const patronAliases={0:'I. Osman Osman Bey',1:'Orhan Bey',2:'Hüdavendigâr',3:'I. Bayezid',4:'Çelebi Mehmet',6:'Fatih Sultan Mehmet',8:'I. Selim',9:'I. Süleyman Muhibbi',15:'II. Osman',18:'Avcı',34:'Reşat',35:'Vahdettin'}
function eventPage(id){
 eventNo=id
 const e=events[id],k=dynasty[e.r],p=periods[e.period]
 const extra=chapters.find(c=>Number(c[0])===e.year&&(e.year!==1922||e.iso==='1922-11-01'))
 if(!shown.includes(e)){shown=events;era=-1;phrase='';scrollMark=0}
 const j=shown.indexOf(e)
 const before=events[id-1],after=events[id+1]
 const context=[before,after].filter(Boolean).map(near=>'<div><time>'+near.date+'</time> '+near.name+'</div>').join('')
 const back=fromProfile?'<button data-go="'+fromProfile+'">Profile dön</button>':''
 return `<div class="archive chronicle">
 <div class="toolbar"><button data-go="chrono">Tarih şeridi</button>${back}</div>
 <article class="reading" tabindex="0" aria-label="Olay ayrıntısı">
 <div class="kicker">${p[2]}</div><div class="stamp">${e.date}</div><h2 id="heading">${e.name}</h2>
 ${extra?'<p>'+extra[3]+'</p><p>'+extra[4]+'</p>':'<p>'+e.text+'</p>'}
 ${e.members.map(m=>personRow(m)).join('')}
 ${k?'<button class="monarch" data-go="king'+e.r+'">'+picture(e.r)+'<span><small>'+(e.iso?'Dönemin padişahı':'İlgili padişah')+'</small>'+k.name+'</span><svg><use href="#next"/></svg></button>':''}
 ${e.modern?'<a target="_blank" rel="noopener" href="'+e.source+'">'+tr('İlgili kaynak','Related reading')+' ↗</a>':e.iso?'<button class="allPeople" data-go="people">Millî Mücadele’nin isimleri</button>':''}
 <div class="nearby"><h3>Yakın tarihte</h3>${context}</div>
 </article>${switches('step',j,shown.length,'olay',(j+1)+' / '+shown.length)}</div>`
}
function navigateHistory(k){
 const prev=mode,old=mode==='king'?rulerNo:mode==='person'?personNo:eventNo
 // Only carry a filtered list into a detail opened from that list.
 if((!prev&&k==='chrono')||(prev!=='chrono'&&/^event\d+$/.test(k))){
  era=-1;phrase='';scrollMark=0;shown=events
 }
 if(k==='republic'){era=7;scrollMark=0;phrase='';k='chrono'}
 if(k==='independence'){era=6;scrollMark=0;phrase='';k='chrono'}
 if(prev==='chrono'&&k!=='chrono'&&$('#eventList'))scrollMark=$('#eventList').scrollTop
 if(k==='chrono')mode='chrono'
 else if(k==='people'||/^person\d+$/.test(k))mode='person'
 else if(k==='rulers'||k.startsWith('king'))mode='king'
 else if(/^(act|event|step)\d+$/.test(k))mode='event'
 else {mode='';return false}
 if(mode==='chrono'){
  view.innerHTML=catalogue()
  $('#query').value=phrase
  $('#query').oninput=e=>{phrase=e.target.value;scrollMark=0;filterList()}
  $('#eraFilter').onchange=e=>{era=Number(e.target.value);scrollMark=0;filterList()}
  $('#reset').onclick=()=>{era=-1;phrase='';scrollMark=0;$('#eraFilter').value='-1';$('#query').value='';filterList();$('#query').focus()}
 }else if(mode==='person'){
  view.innerHTML=personPage(k==='people'?personNo:Number(k.slice(6)))
  $('#personSelect').onchange=e=>openPage('person'+e.target.value)
 }else if(mode==='king'){
  view.innerHTML=kingPage(k==='rulers'?rulerNo:Number(k.slice(4)))
  $('#kingSelect').onchange=e=>openPage('king'+e.target.value)
 }else{
  const num=Number(k.match(/\d+/)[0])
  fromProfile=k.startsWith('step')?fromProfile:k.startsWith('act')?(prev==='person'?'person'+personNo:'king'+rulerNo):''
  if(k.startsWith('act')){phrase='';scrollMark=0;era=prev==='person'?6:-1;shown=prev==='person'?events.filter(e=>e.period===6):events}
  view.innerHTML=eventPage(k.startsWith('step')?shown[num].id:num)
 }
 view.querySelector('.toolbar').insertAdjacentHTML('afterbegin','<button class="hub-return" data-go="menu" aria-label="'+tr('Keşfet','Explore')+'"><span class="squares"></span></button>')
 if(mode!=='chrono')localize(view)
 if(!dialog.open)dialog.showModal()
 if(mode==='chrono'){
  filterList()
  const refresh=()=>{if(phrase)filterList()}
  document.addEventListener('divan-language-ready',refresh)
  cleanup=()=>document.removeEventListener('divan-language-ready',refresh)
  if(prev==='event'){
   const el=$('[data-go="event'+eventNo+'"]')
   if(el){el.setAttribute('aria-current','date');el.scrollIntoView?.({block:'center',behavior:'instant'})}
  }
 }
 const reading=$('.reading')
 reading.focus({preventScroll:true})
 if(mode!=='chrono'&&prev===mode&&!paused&&reading.animate){
  const dir=(mode==='king'?rulerNo:mode==='person'?personNo:eventNo)>old?1:-1
  reading.animate([{opacity:.3,transform:'perspective(950px) rotateY('+dir*7+'deg) translateX('+dir*26+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:330,easing:'ease-out'})
 }
 return true
}
function flip(direction){
 if(!dialog.open||!['event','king','person'].includes(mode))return
 view.querySelector('.switches .'+direction)?.click()
}
dialog.addEventListener('keydown',e=>{
 if(e.target.matches('input,select')||e.ctrlKey||e.altKey||e.metaKey)return
 if(['ArrowRight','ArrowLeft'].includes(e.key)&&mode&&mode!=='chrono'){e.preventDefault();flip(e.key==='ArrowRight'?'next':'prev')}
})
let swipe
dialog.addEventListener('touchstart',e=>{swipe=e.touches.length===1&&e.target.closest('.reading')?e.touches[0]:null},{passive:true})
dialog.addEventListener('touchend',e=>{
 if(!swipe)return
 const x=e.changedTouches[0].clientX-swipe.clientX,y=e.changedTouches[0].clientY-swipe.clientY
 if(Math.abs(x)>62&&Math.abs(x)>Math.abs(y)*1.6)flip(x<0?'next':'prev')
 swipe=null
},{passive:true})

function personRow(i){
 const [name,,role]=people[i]
 return `<button class="monarch" data-go="person${i}"><img class="miniBio" src="people/${i}.webp" alt=""><span><small>${role}</small>${name}</span><svg><use href="#next"/></svg></button>`
}
function personPage(i){
 personNo=i
 const [name,life,role,first,second]=people[i]
 const choices=people.map(([title],n)=>'<option value="'+n+'" '+(n===i?'selected':'')+'>'+seq(n)+' · '+title+'</option>').join('')
 const linked=events.filter(e=>e.members.includes(i)).map(e=>`<li><button data-go="act${e.id}"><span class="when">${e.date}</span><span>${e.name}</span><svg><use href="#next"/></svg></button></li>`).join('')
 return `<div class="archive sovereign">
 <div class="toolbar"><select id="personSelect" aria-label="Millî Mücadele’den bir kişi seç">${choices}</select><button data-go="independence">1918–1923</button></div>
 <div class="reading" tabindex="0" role="region" aria-label="Millî Mücadele profili">
 <div class="biography national">
 <figure><img src="people/${i}.webp" alt="${name}"><figcaption><a href="${photoCredits[i][0]}" target="_blank" rel="noopener">Fotoğraf kaynağı</a></figcaption></figure>
 <div class="identity"><div class="kicker">Millî Mücadele</div><h2 id="heading">${name}</h2><div class="years">${life} · ${role}</div></div>
 <div class="deeds"><p>${first}</p><p>${second}</p>${i===0?'<button class="mk-person" data-go="ataturk">'+tr('Atatürk özel bölümünü aç','Explore the Atatürk collection')+' ↗</button>':''}<h3>İlgili olaylar</h3><ul>${linked}</ul>
 <a href="${photoCredits[i][1]}" target="_blank" rel="noopener">Biyografiyi Vikipedi’de oku</a></div>
 </div></div>
 ${switches('person',i,people.length,'kişi',seq(i)+' / '+people.length)}</div>`
}
