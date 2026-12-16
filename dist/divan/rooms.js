function walkWorld(h,en,still){
 const mode=h.parentElement.classList.contains('f-hall')?'hall':h.parentElement.classList.contains('f-build')?'build':'cities'
 const museum=mode==='hall',cities=mode==='cities',build=mode==='build'
 const t=tr,table=museum?galleryItems:cities?towns:buildSteps
 let i=cities?requestedTown:0,station=0,detail=false,timer,world,pausedSpin=still
 if(cities)requestedTown=0
 const voice=new Audio()
 const options=(rows,selected)=>rows.map((n,j)=>`<option value="${j}" ${j===selected?'selected':''}>${n}</option>`).join('')
 const groupNames=[t('I · Kent ve ticaret','I · Trade and towns'),t('II · Klasik dönem','II · Classical age'),t('III · Geç dönem','III · Late period')]
 h.innerHTML=`<div class="walk-layout">
 <div class="walk-viewport">
 <img class="walk-poster" alt=""><canvas aria-label="${t('3B görüntü, çevirmek için sürükleyin','3D scene, drag to turn')}"></canvas>
 ${cities?`<div class="compare" hidden><img alt=""><button class="back-to-town">‹ ${t('Sokağa dön','Back to street')}</button>
 <div><small></small><button class="plate-link">${t('Arşivi aç','View record')} ↗</button></div></div>`:''}
 <div class="walk-head"><span></span><button class="walk-expand" aria-label="${t('Görünümü genişlet','Expand view')}">⛶</button></div>
 <div class="walk-foot"><button class="closer" aria-label="${t('Yakınlaştır','Zoom in')}">＋</button><button class="turn"></button><button class="further" aria-label="${t('Uzaklaştır','Zoom out')}">−</button></div>
 <small class="walk-state" role="status"></small></div>
 <article class="walk-info">
 <select aria-label="${t('Seçim','Selection')}">${options(table.map(x=>museum?x[en?2:1]:x[en?1:0]),0)}</select>
 ${build?'':`<label class="walk-position">${t('Yürü','Walk')}<input type="range" min="0" max="${museum?8:2}" step=".01" value="0"></label>`}
 ${cities?`<div class="climate" hidden>
 <select aria-label="${t('Günün saati','Time of day')}">${options(t(['Gündüz','Gün batımı','Gece','Gün döngüsü'],['Day','Sunset','Night','Day cycle']),0)}</select>
 <select aria-label="${t('Mevsim','Season')}">${options(t(['Yaz','İlkbahar','Sonbahar','Kış'],['Summer','Spring','Autumn','Winter']),0)}</select>
 <select aria-label="${t('Hava','Weather')}">${options(t(['Açık','Yağmur','Kar','Sis'],['Clear','Rain','Snow','Fog']),0)}</select>
 </div><div class="photo-row"><button class="see-plate"></button><button class="vis-pair">${t("Bugünle karşılaştır","Compare views")} ↗</button></div>`:''}
 <div class="walk-steps"></div><div class="walk-copy" aria-live="polite"></div>
 <div class="walk-nav"><button class="last">‹ ${t('Geri','Back')}</button><span></span><button class="forward">${t('İleri','Next')} ›</button></div>
 <div class="walk-links"></div></article></div>`
 const q=s=>h.querySelector(s),poster=q('.walk-poster'),cv=q('canvas'),status=q('.walk-state'),select=q('select'),turn=q('.turn')
 const url=k=>'divan/models/'+k
 function signal(s){
 const fail=s==='error',ready=s==='ready'
 q('.walk-viewport').classList.toggle('static-scene',fail)
 status.textContent=fail?t('3B açılamadı · Önizleme','3D unavailable · Preview'):ready?'':t('Eser yükleniyor…','Loading…')
 if(cities)q('.climate').hidden=!ready
 poster.hidden=ready
 cv.style.opacity=ready?'1':'0'
 }
 if(window.WebGL2RenderingContext){try{world=window.divanWorld(cv,mode,still,signal)}catch{signal('error')}}
 if(cities){
  const overlay=q('.compare'),button=q('.see-plate')
  q(".vis-pair").onclick=()=>compareTown(i)
  button.onclick=()=>{
   overlay.hidden=false
   q('.back-to-town').focus({preventScroll:true})
   if(innerWidth<810)q('.walk-viewport').scrollIntoView?.({block:'nearest'})
  }
  q('.back-to-town').onclick=()=>{overlay.hidden=true;button.focus({preventScroll:true})}
  q('.plate-link').onclick=()=>visitRecord(cityPlates[i])
  const [day,season,weather]=q('.climate').children
  q('.climate').onchange=e=>{
   if(e.target===season)weather.value=[0,3,1,2][+season.value]
   world?.climate(+day.value,+weather.value,+season.value)
  }
 }
 const subtitle=()=>museum?groupNames[Math.floor(i/3)]:cities?t('Temsili sokak','Illustrative street'):t('Kubbeli cami · Kesit','Domed mosque · Study')
 function spinLabel(){turn.textContent=build||detail?(pausedSpin?t('Döndür','Rotate'):t('Durdur','Stop')):t('Sürükle ↔','Drag ↔');turn.disabled=!(build||detail)}
 function narration(){if(q('.hear'))q('.hear').textContent=voice.paused?t('▷ Sesli rehber','▷ Audio guide'):t('Ⅱ Duraklat','Ⅱ Pause')}
 voice.onplay=voice.onended=voice.onpause=narration
 function controls(){
  if(!world){signal('error');if(q('.zoom-object'))q('.zoom-object').hidden=true;return}
  if(museum)world.gallery(i,detail,galleryItems.map(x=>x[0]))
  if(cities)world.street(i,station,towns[i][3],towns[i][2])
  if(build)world.step(i)
 }
 function update(){
 const x=table[i],f=museum?x[0]:cities?x[2]:'selimiye'
 poster.src=url((cities?'street'+i:build?'phase'+i:f)+'.webp')
 poster.style.objectFit=!cities?'contain':'cover'
 q('.walk-head span').textContent=subtitle()
 if(cities){
  const doc=documentsData[cityPlates[i]],name=en?doc.enTitle:doc.title
  q('.compare img').src=doc.img;q('.compare img').alt=name
  q('.compare small').textContent=name+' · '+doc.year
  q('.see-plate').textContent=t('Tarihî görünüm','Historic view')+' · '+doc.year+' ↗'
 }
 const endId=cities?station:i,len=cities?3:table.length
 select.value=i
 if(!build){
 q('.walk-position').hidden=detail||!world
 q('.walk-position input').value=cities?station:i
 }
 q('.walk-nav span').textContent=(endId+1)+' / '+len
 const steps=cities?x[4].split('|'):museum?groupNames.map(a=>a.split(' · ')[0]):table.map((a,j)=>j+1)
 const sel=museum?Math.floor(i/3):endId
 q('.walk-steps').innerHTML=steps.map((s,j)=>`<button data-spot="${j}" aria-pressed="${sel===j}" aria-label="${museum?groupNames[j]:build?table[j][+en]:s}">${s}</button>`).join('')
 const title=museum?x[en?2:1]:cities?steps[station]:x[+en]
 const body=museum?x[en?5:4]:cities?x[en?6:5].split('|')[station]:x[en?3:2]
 const credit=museum?objectCredits[f]:null
 q('.walk-copy').innerHTML=`<small>${museum?(en?x[3].replace('yy.','century'):x[3]):cities?x[+en]:t('Aşama','Stage')+' '+(i+1)}</small><h3>${title}</h3><p>${body}</p>
 ${museum?`<div class="walk-actions"><button class="zoom-object">${detail?t('Salona dön','Return to hall'):t('Yakından incele','Inspect in 3D')}</button><button class="hear"></button></div>
 <small class="credits no-trans"><a target="_blank" rel="noopener" href="${credit.url}">${safeText(credit.by)} ↗</a> · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></small><small>${t('Web için sadeleştirildi','Optimized for the web')} · ${Math.round(credit.bytes/1024)} KB</small>`:''}
 ${build?`<button class="run-build">${timer?t('Duraklat','Pause'):t('İnşayı izle','Watch construction')}</button>`:''}
 ${cities?`<small>${t('Duraklar anlatım sırasındadır. Sokak dokusu ve mesafeler temsilidir.','Stops follow the story. Streets and distances are illustrative.')}</small>`:''}`
 if(museum){
 const kind=['Koleksiyon modeli','Mimari yorum','Maket taraması','Fotogrametri','Çeşme modeli','Çağdaş model','Kısmi model','Mimari model','Mimari yorum']
 const kindEn=['Collection model','Architectural interpretation','Miniature scan','Photogrammetry','Fountain model','Modern model','Partial model','Architecture model','Architectural interpretation']
 q('.credits').insertAdjacentHTML('beforebegin','<small>'+t(kind[i],kindEn[i])+'</small>')
 voice.pause();voice.preload='none';voice.src=url(f+(en?'-en':'-tr')+'.mp3');narration()
 q('.hear').onclick=()=>voice.paused?voice.play().catch(()=>{if(q('.hear'))q('.hear').textContent=t('Tekrar dene','Retry')}):voice.pause()
 q('.zoom-object').onclick=e=>{detail=!detail;q('.walk-position').hidden=detail||!world;pausedSpin=still;e.currentTarget.textContent=detail?t('Salona dön','Return to hall'):t('Yakından incele','Inspect in 3D');controls();spinLabel()}
 }
 if(build)q('.run-build').onclick=()=>{
 if(timer){clear();update();return}
 if(i===6)i=0
 timer=setInterval(()=>{if(document.hidden)return;i++;if(i===6)clear();update()},3300);update()
 }
 q('.walk-links').innerHTML=museum?`<button data-go="vault">${t("Hazine dairesi","Treasury")} ↗</button><button data-go="museum">${t('13 temsili eser','13 illustrative models')} ↗</button><button data-go="build">${t('İnşa süreci','Construction')} ↗</button>`:cities?`<button data-go="voyage">Evliya Çelebi ↗</button>${f?`<button class="visit-hall">${t('İlgili model','Related model')} ↗</button>`:''}`:`<button data-go="monuments">${t('Mimari galeri','Architecture')} ↗</button>`
 if(q('.visit-hall'))q('.visit-hall').onclick=()=>{openPage('hall');const list=$('.walk-info select');list.value=galleryItems.findIndex(x=>x[0]===f);list.onchange()}
 spinLabel();controls()
 }
 function clear(){clearInterval(timer);timer=null}
 function move(delta){
 clear()
 if(cities){const n=(i*3+station+delta+27)%27;i=Math.floor(n/3);station=n%3}
 else i=(i+delta+table.length)%table.length
 pausedSpin=still;update()
 }
 q('.walk-steps').onclick=e=>{if(!e.target.hasAttribute('data-spot'))return;clear();const j=+e.target.dataset.spot;if(cities)station=j;else i=museum?j*3:j;update()}
 q('.walk-expand').onclick=e=>{const big=h.classList.toggle('full-walk');e.currentTarget.setAttribute('aria-pressed',big);e.currentTarget.setAttribute('aria-label',big?t('Bilgileri göster','Show details'):t('Görünümü genişlet','Expand view'));h.scrollTop=0}
 q('.last').onclick=()=>move(-1);q('.forward').onclick=()=>move(1)
 q('.closer').onclick=()=>world?.zoom(.8);q('.further').onclick=()=>world?.zoom(1.25)
 turn.onclick=()=>{if(world){pausedSpin=!world.spin();spinLabel()}}
 cv.addEventListener('pointermove',e=>{if(e.buttons&&(detail||build)){pausedSpin=true;spinLabel()}})
 if(!build)q('.walk-position input').oninput=e=>{
  const v=+e.target.value,n=Math.round(v)
  if((cities?station:i)!==n){if(cities)station=n;else i=n;update();e.target.value=v}
  world?.stroll(v)
 }
 select.onchange=()=>{clear();i=Number(select.value);station=0;update()}
 h.onkeydown=e=>{if(e.target.matches('select,input'))return;if(['ArrowLeft','ArrowRight','w','s','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();move(['ArrowLeft','s','ArrowDown'].includes(e.key)?-1:1)}}
 update()
 return ()=>{clear();voice.onended=voice.onpause=voice.onplay=null;voice.pause();world?.dispose()}
}
