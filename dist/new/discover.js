// Keep a visitor's place while navigating within the open exhibition.
let discoverReturn
function directory(h){
 const {choose:tr,text:translate,active:translated}=exploreLocale
 const labelFor=k=>safeText(translate(placeName(k)))
 const root=h.parentElement, toolbar=root.querySelector('.toolbar')
 const state=dialog.open && discoverReturn || {}
 const icon=path=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>`
 const arrow=icon('M3 12h17m-6-6 6 6-6 6')
 const star=icon('M12 2.5 15 9l7 .8-5.2 4.8 1.4 7L12 18l-6.2 3.6 1.4-7L2 9.8 9 9Z')
 const allLabel=tr('Tümü','All'),saved=tr('Favorilerim','Favourites')
 const kind=[allLabel,tr('Bölümler','Sections'),tr('Kişiler','People'),tr('Olaylar','Events'),tr('Belgeler','Documents')]
 const spotlight=[
  ['experience','payitaht.webp','Bir yıl seç, bir şehre gir veya tarihin gidişini incele.',edition.lead,'Deneyimleri aç',edition.cta],
  ['istanbul','horizons/street.webp','Haliç’i 1453 öncesi ve sonrasıyla seyret.','See the Golden Horn before and after 1453.','Şehre gir','Enter the city'],
  ['hall','divan/models/foyer.webp','Salonlarda dolaş, eserleri yakından incele.','Walk the galleries and examine the objects up close.','Müzeyi gez','Visit the museum'],
  ['script','new/ink.webp','Harflerden başlayarak ilk kelimelerini oku.','Learn the letters and read your first words.','Atölyeye gir','Start reading'],
  ['cities','new/bursa.webp','Bursa’dan Kahire’ye dokuz şehrin sokaklarını gez.','Visit nine cities, from Bursa to Cairo.','Yola çık','Set out'],
  ['repair','tile.webp','Bir İznik çinisinin parçalarını bir araya getir.','Piece together the fragments of an İznik tile.','Atölyeye gir','Enter the studio']
 ]
 const picks=['rulers','ataturk','independence']
 const categories=[allLabel,saved,...directoryGroups.map(a=>tr(a[0],a[1]))]
 const hint=tr('Bölüm, kişi, olay veya yıl ara','Search sections, people, events or years')
 const surprise=tr('Rastgele keşfet','Surprise me')
 toolbar.insertAdjacentHTML('beforeend',`
  <div class="explore-search" role="search">
   ${icon('M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6')}
   <input type="text" enterkeyhint="search" autocomplete="off" spellcheck="false" aria-label="${hint}" placeholder="${tr('Bölüm, kişi, olay veya yıl ara','Search by name, topic or year')}" aria-controls="trails" aria-keyshortcuts="/">
   <kbd>/</kbd><button hidden aria-label="${tr('Aramayı temizle','Clear search')}">${icon('M6 6l12 12M6 18 18 6')}</button>
  </div>
  <button class="explore-random" aria-label="${surprise}" title="${surprise}">${icon('M3 6h2c6 0 7 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3-1 5-3.5M14 9c1.6-2 2.5-3 4-3h3m-3-3 3 3-3 3')}<span>${surprise}</span></button>
  <button data-go="profile" id="notebook" title="${tr('Defterim','Notebook')}" aria-label="${tr('Defterim','Notebook')}">${icon('M4 20V6c0-2 1-3 3-3h12v15H7a2 2 0 0 0 0 4h12M9 3v15')}<span>${tr('Defterim','Notebook')}</span></button>`)
 const languageLink=new URL(location.href.split(/[?#]/)[0])
 languageLink.searchParams.set('bolum','menu')
 languageLink.searchParams.set('lang',EN?'tr':'en')
 const last=profileState.last
 h.innerHTML=`
  <section class="explore-show" aria-label="${tr('Öne çıkanlar','Highlights')}">
   <button class="explore-scene"></button>
   <div class="explore-reel">
    <button data-slide="-1" aria-label="${tr('Önceki öneri','Previous highlight')}">${icon('M15 5l-7 7 7 7')}</button>
    <output aria-live="off"></output>
    <button data-slide="1" aria-label="${tr('Sonraki öneri','Next highlight')}">${icon('M9 5l7 7-7 7')}</button>
    <button class="explore-play"></button>
   </div>
  </section>
  <nav class="explore-nav" aria-label="${tr('Kategoriler','Categories')}"></nav>
  <div class="explore-status" role="status"></div>
  <div id="trails"></div>
  <div class="preferences"><button data-go="sources">${tr('Kaynaklar','Sources')}</button><button data-go="motion">${paused?tr('Hareketi başlat','Enable motion'):tr('Hareketi durdur','Reduce motion')}</button><a href="${safeText(languageLink.href)}">${tr('English','Türkçe')}</a></div>`
 const find=q=>root.querySelector(q)
 const input=find('input'), clear=find('.explore-search button')
 const nav=find('nav'),results=find('#trails'),status=find('.explore-status')
 const show=find('.explore-show'),scene=find('.explore-scene'),play=find('.explore-play')
 const reduce=paused||reduced
 const hover=matchMedia('(hover: hover)').matches
 root.classList.toggle('explore-still',reduce)
 let slide=state.slide||0,playing=state.playing??!reduce,timer,touch
 function schedule(){
  clearTimeout(timer)
  if(root.isConnected&&dialog.open&&playing&&!show.hidden&&h.scrollTop<show.offsetHeight&&!document.hidden&&!(hover&&show.matches(':hover'))&&!scene.matches(':focus')&&document.activeElement!==input)
   timer=setTimeout(()=>move(1),8500)
 }
 function move(step){
  slide=(slide+step+spotlight.length)%spotlight.length
  const [key,img,t,e,cta,enCta]=spotlight[slide]
  const previous=scene.querySelector('img:last-of-type')
  scene.dataset.go=key
  scene.innerHTML=`<img src="${img}" alt="" draggable="false"><span class="explore-title">${labelFor(key)}</span><span class="explore-caption">${tr(t,e)}</span><span class="explore-action">${tr(cta,enCta)} ${arrow}</span>`
  if(previous&&!reduce&&previous.animate){
   scene.prepend(previous)
   previous.animate([{opacity:1},{opacity:0}],{duration:480,fill:'forwards'}).onfinish=()=>previous.remove()
   scene.querySelector('img:last-of-type').animate([{opacity:0,transform:'translateX('+step*3+'%)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.16,1,.3,1)'})
  }
  find('output').innerHTML=`${seq(slide)} <span>/ ${seq(spotlight.length-1)}</span>`
  schedule()
 }
 function toggle(auto){
  playing=auto
  scene.setAttribute('aria-live',playing?'off':'polite')
  play.innerHTML=playing?icon('M8 5v14m8-14v14'):icon('M6 4v16l13-8Z')
  play.setAttribute('aria-label',playing?tr('Otomatik geçişi durdur','Pause rotation'):tr('Otomatik geçişi başlat','Start rotation'))
  schedule()
 }
 function advance(step){toggle(false);move(step)}
 play.onclick=()=>toggle(!playing)
 show.querySelectorAll('[data-slide]').forEach(b=>b.onclick=()=>advance(+b.dataset.slide))
 show.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null}
 show.ontouchend=e=>{
  if(!touch)return
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
  if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)advance(dx<0?1:-1)
  touch=null
 }
 show.onmouseenter=show.onmouseleave=show.onfocusin=schedule
 show.onfocusout=()=>queueMicrotask(()=>{if(root.isConnected)schedule()})
 input.onfocus=schedule
 input.onblur=show.onfocusout
 document.addEventListener('visibilitychange',schedule)
 h.onscroll=schedule
 find('.explore-random').onclick=()=>{
  const keys=library.map(a=>a[0]).filter(k=>k!=='profile'&&k!==last)
  const fresh=keys.filter(k=>!profileState.seen.includes(k))
  const pool=fresh.length?fresh:keys
  openPage(pool[Math.floor(Math.random()*pool.length)])
 }

 const aliases={experience:edition.search,
  ataturk:'atatürk ataturk gazi paşa nutuk',independence:'milli mücadele kurtuluş savaşı',
  hall:'3d 3b müze',museum:'3d 3b müze',vault:'müze eserler',worlds:'3d',
  rulers:'padişahlar sultanlar hanedan',palace:'topkapı sarayı',gamehub:'oyunlar',
  chrono:'tarih şeridi zaman çizelgesi',istanbul:'istanbul haliç 1453 3d 3b',
  music:'müzik mehter',script:'osmanlıca',records:'belge arşiv gazete ferman',books:'kitap seyahatname nutuk'
 }
 const normalize=s=>fold(s).replace(/[’']/g,'').replace(/[^\p{L}\d]+/gu,' ').trim()
 const entries=[]
 function add(type,key,name,info,terms=''){
  const title=translate(name)
  const detail=key==='today'&&translated?new Date().toLocaleDateString(chosenLanguage,{day:'numeric',month:'long',timeZone:'Europe/Istanbul'}):translate(info)
  entries.push({type,key,name:title,info:detail,title:normalize(title),text:normalize([name,title,info,detail,terms].join(' '))})
 }
 const items=new Map()
 function indexEntries(){
  entries.length=0
  library.forEach(([k,t,e,a,b])=>{
   const group=directoryGroups.find(row=>row[2].split(' ').includes(k))
   const categoryName=group?tr(group[0],group[1]):''
   add(1,k,tr(t,e),tr(a,b||a),[t,e,aliases[k],categoryName].join(' '))
  })
  dynasty.forEach((king,i)=>add(2,'king'+i,king.name,king.years,[patronAliases[i],i===6?'الفاتح':''].join(' ')))
  people.forEach(([name,years,role],i)=>add(2,'person'+i,name,years,role))
  events.forEach(e=>add(3,'event'+e.id,e.name,translated&&e.iso?new Date(e.iso+'T12:00:00Z').toLocaleDateString(chosenLanguage,{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}):e.date,String(e.year)))
  documentsData.forEach((doc,i)=>add(4,i,tr(doc.title,doc.enTitle),String(doc.year),[doc.title,doc.enTitle,doc.kind,doc.enKind].join(' ')))
  for(const a of entries)if(a.type!==4)items.set(a.key,a)
 }
 indexEntries()
 function link({key,type,name,info},showType=false){
  const prefix=showType?kind[type]+' · ':''
  return `<button ${type===4?'data-doc':'data-go'}="${key}"><span>${safeText(name)}</span><small>${safeText(prefix+info)}</small>${arrow}</button>`
 }
 function list(keys){
  return `<div class="explore-list">${keys.map(k=>link(items.get(k))).join('')}</div>`
 }
 function empty(message){
  return `<div class="explore-empty"><p>${message}</p><button data-browse>${tr('Tüm bölümleri gör','Browse all sections')} ${arrow}</button></div>`
 }
 function browse(){
  if(category===1){
   const keys=profileState.stars.filter(k=>items.has(k))
   return keys.length?list(keys):empty(tr('Bir bölümü favorilerine eklemek için sağ üstteki yıldıza dokun.','Tap the star at the top right of a section to save it here.'))
  }
  let out=''
  if(!category){
   if(items.has(last))out+=`<button class="explore-last" data-go="${last}">${icon('M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2')}<small>${tr('Son ziyaret','Last visit')}</small><span>${labelFor(last)}</span>${arrow}</button>`
   out+=`<div class="explore-covers">${picks.map(k=>`<button data-go="${k}"><span>${labelFor(k)}</span><small>${items.get(k).info}</small>${arrow}</button>`).join('')}</div>`
  }
  directoryGroups.forEach(([t,e,keys],i)=>{
   if(category&&category!==i+2)return
   const group=keys.split(' ').filter(k=>category||!picks.includes(k))
   out+=`<section class="explore-group"><h3>${tr(t,e)}</h3>${list(group)}</section>`
  })
  return out
 }
 let category=state.category||0,scope=state.scope||0,navMode
 function render(){
  const raw=input.value.trim(),query=normalize(raw),searching=!!raw
  const active=searching?scope:category
  if(navMode!==searching){
   navMode=searching
   nav.innerHTML=(searching?kind:categories).map((text,i)=>`<button data-filter="${i}">${!searching&&i===1?star:''}${text}</button>`).join('')
  }
  ;[...nav.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===active))
  clear.hidden=!input.value
  find('kbd').hidden=!clear.hidden
  show.hidden=searching||!!category
  status.hidden=!searching
  if(searching){
   const tokens=query.split(' ')
   function rank(a){
    if(a.title===query||a.key==='ataturk'&&query==='ataturk')return 0
    if(a.title.startsWith(query))return 1
    if(a.title.includes(query))return 2
    return a.type===3&&a.info.includes(query)?3:4
   }
   const hits=query?entries.filter(a=>(!scope||a.type===scope)&&tokens.every(token=>a.text.includes(token))).sort((a,b)=>rank(a)-rank(b)):[]
   status.textContent=translated?translate('Results')+' · '+hits.length.toLocaleString(chosenLanguage):tr(hits.length+' sonuç',hits.length+' result'+(hits.length===1?'':'s'))
   results.innerHTML=hits.length?`<div class="explore-list">${hits.map(a=>link(a,true)).join('')}</div>`:
    empty(tr('Başka bir sözcük veya yıl dene. Örneğin “Fatih”, “1453” ya da “Lozan”.','Try another name or year, such as “Fatih”, “1453” or “Lausanne”.'))
  }else results.innerHTML=browse()
  h.scrollTop=0
  const tab=nav.children[active]
  const box=tab.getBoundingClientRect(),edge=nav.getBoundingClientRect()
  if(box.left<edge.left||box.right>edge.right)nav.scrollLeft+=box.left-edge.left+(box.width-edge.width)/2
  schedule()
 }
 nav.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(navMode)scope=+b.dataset.filter
  else category=+b.dataset.filter
  render()
 }
 function resetSearch(){
  input.value=''
  scope=0
  render()
  input.focus({preventScroll:true})
 }
 results.onclick=e=>{
  const doc=e.target.closest('[data-doc]')
  if(doc)visitRecord(+doc.dataset.doc)
  if(e.target.closest('[data-browse]')){category=0;resetSearch()}
 }
 clear.onclick=resetSearch
 input.oninput=()=>{if(!input.value.trim())scope=0;render()}
 function shortcut(e){
  if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return
  if(e.key==='/'&&e.target!==input){e.preventDefault();input.focus();input.select()}
  if(e.key==='Escape'&&input.value){e.preventDefault();resetSearch()}
  if(e.key==='Enter'&&e.target===input&&navMode){e.preventDefault();results.querySelector('[data-go],[data-doc]')?.click()}
  if(show.contains(e.target)&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
 }
 dialog.addEventListener('keydown',shortcut)
 function refreshIndex(){
  const top=h.scrollTop
  indexEntries()
  render()
  h.scrollTop=top
 }
 document.addEventListener('divan-language-ready',refreshIndex)
 input.value=state.query||''
 move(0)
 toggle(playing)
 render()
 h.scrollTop=state.top||0
 cleanup=()=>{
  discoverReturn={query:input.value,category,scope,slide,playing,top:h.scrollTop}
  document.removeEventListener('divan-language-ready',refreshIndex)
  h.onscroll=null
  clearTimeout(timer)
  dialog.removeEventListener('keydown',shortcut)
  document.removeEventListener('visibilitychange',schedule)
 }
 return true
}
dialog.addEventListener('close',()=>{if(!dialog.open)discoverReturn=null})
