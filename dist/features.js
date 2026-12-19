if(EN){
 const lang=$('#language')
 lang.textContent='TR';lang.href='?lang=tr';lang.lang='tr';lang.setAttribute('aria-label','Türkçe')
}
function englishSources(){
 return title('Reading guide','Sources')+`<p>The timeline covers eight periods from 1299 to 1938. Early reign dates are approximate. Profiles are ordered by first accession and include events involving other people during each reign.</p>
 <p>For further reading see Halil İnalcık, <i>The Ottoman Empire, The Classical Age 1300–1600</i>, Donald Quataert, <i>The Ottoman Empire, 1700–1922</i>, and the <a target="_blank" rel="noopener" href="https://islamansiklopedisi.org.tr/osmanlilar">TDV Encyclopedia of Islam</a>.</p>
 <p>On independence, see Atatürk’s <i>Nutuk</i>, the <a target="_blank" rel="noopener" href="https://ataturkansiklopedisi.gov.tr/">Atatürk Encyclopedia</a> and parliamentary minutes for 23 August and 29 October 1923. Some names include later surnames. Photographs may postdate 1923. Individual archive entries and profiles link to sources.</p>
 <p>Paintings and illustrated portraits are AI interpretations. The original thirteen models, the Istanbul reconstruction and historical boundaries are illustrative. The ambient music was composed digitally for this site. The music archive plays the “Mehter Marşları” playlist by Üstâd Kemânkeş via YouTube. Classic narrations use Piper with <a target="_blank" rel="noopener" href="https://keithito.com/LJ-Speech-Dataset/">LJ Speech</a> and <a target="_blank" rel="noopener" href="https://github.com/marytts/dfki-ot-data/">DFKI</a> (<a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>). <a target="_blank" rel="noopener" href="https://commons.wikimedia.org/wiki/File:Tughra_of_Suleiman_I_the_Magnificent.svg">Süleyman’s monogram</a>.</p>`
}
const collection=[
 ['cinema','İnteraktif belgesel','Interactive documentary','6 sahne','6 scenes'],
 ['map','Tarihî harita','Historical map','1299 – 1923'],
 ['city','İstanbul 360°','Istanbul 360°','3D'],
 ['museum','Eser koleksiyonu','Object collection','13 eser','13 objects'],
 ['chrono','Tarih şeridi','Timeline',events.length+' olay',events.length+' events'],
 ['tree','Soy ağacı','Family tree','Hanedan','Dynasty'],
 ['rulers','Padişahlar','Sultans','36 portre','36 portraits'],
 ['masters','İz bırakanlar','Notable figures','8 portre','8 portraits'],
 ['independence','Millî Mücadele','National Struggle','1918 – 1923'],
 ['people','Mücadelenin isimleri','Lives of the Struggle','12 kişi','12 people'],
 ['records','Dijital arşiv','Digital archive','8 kayıt','8 records'],
 ['culture','Kültür ve Sanat','Arts & Culture','5 başlık','5 themes'],
 ['quiz','Tarih sınavı','History quiz','3 seviye','3 levels']
]
function openFeature(k){
 const section=library.find(([id])=>id===k)
 if(!extensions[k]&&!['menu','cinema','map','city','tree','masters','records','quiz'].includes(k))return false
 const hub=k==='menu',name=hub?tr('Keşfet','Explore'):section[EN?2:1]
 view.innerHTML=`<div class="feature f-${k}"><div class="toolbar">${hub?'<img src="tugra.svg" width="56" alt="">':'<button data-go="menu">‹ '+tr('Keşfet','Explore')+'</button>'}<h2 id="heading">${name}</h2></div><div class="feature-body" tabindex="-1"></div></div>`
 if(!dialog.open)dialog.showModal()
 const h=$('.feature-body')
 h.focus({preventScroll:true})
 if(hub){
 return directory(h)
 }else if(extensions[k]){cleanup=extensions[k](h,EN,paused)||(()=>{})
 }else if(k==='map')cleanup=window.mountMap(h,EN,paused)
 else if(k==='city')cleanup=window.mountCity(h,EN,paused)
 else if(k==='tree')family(h)
 else if(k==='records')cleanup=records(h)
 else if(k==='masters')notables(h)
 else if(k==='quiz')historyQuiz(h)
 else cleanup=cinema(h)
 if(!paused&&h.animate)h.animate([{opacity:.25,transform:'perspective(1200px) translateZ(-40px) rotateX(-3deg)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'})
 return true
}
function cinema(h){
 let current=0,speech=new Audio(),playingVoice=false,ended=false,busy=0,start
 const hadMusic=playing
 const rates=[.8,1,1.15,1.3,1.5]
 let professional=!EN,rate=1
 try{
  professional=!EN&&localStorage.getItem('divan.narrator')!=='classic'
  const saved=Number(localStorage.getItem('divan.rate'))
  if(rates.includes(saved))rate=saved
 }catch{}
 const stamp=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
 h.innerHTML=`<section class="theatre" tabindex="0">
 <div class="stills">${reels.map(x=>`<img src="${x[1]}.webp" alt="">`).join('')}</div>
 <div class="motes" aria-hidden="true">${paused?'':Array.from({length:44},(_,i)=>`<i style="left:${i*31%100}%;animation-delay:-${i*.43}s;animation-duration:${8+i%12}s"></i>`).join('')}</div>
 <div class="film-tools"><button id="cc" aria-pressed="true">CC</button><button id="fileOpen">${tr('Tarihî belge','Historic document')} ↗</button></div>
 <aside class="film-sheet" hidden></aside><div id="caption" aria-live="polite"></div>
 <div class="projection">
 <div class="cuts">${reels.map((x,i)=>`<button data-cut="${i}" aria-label="${x[EN?3:2]}">${x[0].slice(0,4)}</button>`).join('')}</div>
 <div class="mix"><div class="track"><time>0:00</time><input type="range" min="0" max="1" value="0" step=".01" aria-label="${tr('Sahne içinde ilerle','Seek in scene')}"><time>–:––</time></div>
 ${EN?'':'<select class="reader" aria-label="Anlatıcı"><option value="studio">Mehmet · Belgesel</option><option value="classic">Piper · Klasik</option></select>'}
 <select class="rate" aria-label="${tr('Anlatım hızı','Narration speed')}">${rates.map(r=>`<option value="${r}">${r}×</option>`).join('')}</select></div>
 <div class="transport"><button class="prev round" aria-label="${tr('Önceki','Previous')}"><svg><use href="#next"/></svg></button><button id="voice"></button><button id="bed"></button><button class="next round" aria-label="${tr('Sonraki','Next')}"><svg><use href="#next"/></svg></button></div>
 </div></section>`
 const stage=$('.theatre'),voice=$('#voice'),bed=$('#bed')
 const sheet=$('.film-sheet'),cc=$('#cc')
 const seek=h.querySelector('.track input'),reader=h.querySelector('.reader'),speed=h.querySelector('.rate')
 speed.value=rate
 speed.onchange=()=>{
  rate=Number(speed.value);speech.playbackRate=rate
  try{localStorage.setItem('divan.rate',rate)}catch{}
 }
 if(reader){
  reader.value=professional?'studio':'classic'
  reader.onchange=()=>{
   professional=reader.value==='studio'
   try{localStorage.setItem('divan.narrator',reader.value)}catch{}
   const fraction=speech.duration?speech.currentTime/speech.duration:0
   cut(current,fraction)
  }
 }
 seek.oninput=()=>{if(speech.duration){speech.currentTime=+seek.value;subtitle()}}
 let captions=true,prior=false
 function subtitle(){
 const line=$('#caption p')
 if(!line)return
 seek.value=speech.currentTime||0
 seek.previousElementSibling.textContent=stamp(speech.currentTime||0)
 const cues=professional?narratorCues[current]:filmCues[+EN][current]
 const text=captions?(speech.currentTime||playingVoice?cues.filter(x=>x[0]<=speech.currentTime).at(-1)?.[1]:reels[current][EN?5:4]):''
 if(line.dataset.line!==text){line.dataset.line=text;line.textContent=text}
 }
 speech.ontimeupdate=subtitle
 cc.onclick=()=>{captions=!captions;cc.setAttribute('aria-pressed',captions);subtitle()}
 $('#fileOpen').onclick=()=>{
 const doc=documentsData[[0,0,1,3,7,4][current]]
 prior=playingVoice
 if(playingVoice){playingVoice=false;speech.pause();status()}
 sheet.hidden=false
 const why=tr(['Kuruluş döneminden çok sonra yazılan bu berat, yönetim kadrolarının nasıl atandığına örnek verir.','Fetihten bir kuşak sonra Rumeli’de bir eyalet yöneticisinin nasıl atandığını gösterir.','Kanûnî’den yedi yıl önce çizilen harita, saray çevresindeki denizcilik bilgisini yansıtır.','Çanakkale muharebeleri sırasında yürürlükte olan anayasanın ilk metnidir.','Atatürk, Samsun’a çıkışını sekiz yıl sonra bu metinde anlattı.','Cumhuriyet’ten önce Büyük Millet Meclisinin çalışmasına bir örnek.'],['This later patent illustrates the developing administration, long after the founding.','A provincial appointment in Rumelia a generation after the conquest.','Made seven years before Süleyman’s accession, the map reflects Ottoman maritime knowledge.','The original text of the constitution in force, as amended, during the Dardanelles campaign.','Atatürk recalled the landing in Samsun eight years later.','A glimpse of the Grand National Assembly at work before the Republic.'])[current]
 sheet.innerHTML=`<button class="return-film">‹ ${tr('Belgesel','Documentary')}</button><img src="${doc.img}" alt="${EN?doc.enTitle:doc.title}"><div><small>${tr('Bağlam belgesi','Related document')} · ${doc.year}</small><h3>${EN?doc.enTitle:doc.title}</h3><p>${why}</p><p>${EN?doc.enInfo:doc.info}</p><a target="_blank" rel="noopener" href="${doc.source}">${tr('Kaynak','Source')} ↗</a></div>`
 sheet.querySelector('button').onclick=()=>{sheet.hidden=true;$('#fileOpen').focus();if(prior)sing()}
 sheet.querySelector('button').focus()
 }
 const status=()=>{
 if(master&&playing)master.gain.setTargetAtTime(playingVoice ? .14 : .65,sound.currentTime,.18)
 voice.textContent=playingVoice?tr('Ⅱ  Duraklat','Ⅱ  Pause'):tr('▷  Dinle','▷  Listen')
 bed.textContent='♫  '+(playing?tr('Müziği kapat','Mute music'):tr('Müzik','Music'))
 bed.setAttribute('aria-pressed',playing)
 }
 const sing=()=>{playingVoice=true;status();subtitle();speech.play().catch(e=>{if(ended||e.name==='AbortError')return;playingVoice=false;status();voice.textContent=tr('Tekrar dene','Try again')})}
 function cut(i,fraction=0){
 current=(i+6)%6
 const x=reels[current]
 soundtrack=current;note=0
 h.querySelectorAll('.stills img').forEach((el,j)=>{el.classList.toggle('on',j===current);el.style.transitionDuration=paused?'0s':'.85s'})
 h.querySelectorAll('[data-cut]').forEach((el,j)=>el.setAttribute('aria-current',j===current?'step':'false'))
 $('#caption').innerHTML=`<div class="kicker">${seq(current)} / 06　·　${x[0]}</div><h3>${x[EN?3:2]}</h3><p>${x[EN?5:4]}</p>`
 if(!paused&&$('#caption').animate)$('#caption').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:650})
 speech.pause();seek.disabled=true;seek.value=0;seek.nextElementSibling.textContent='–:––'
 speech.onloadedmetadata=()=>{
  if(ended||!Number.isFinite(speech.duration))return
  seek.max=speech.duration;seek.disabled=false;seek.nextElementSibling.textContent=stamp(speech.duration)
  if(fraction>0&&fraction<1)speech.currentTime=speech.duration*fraction
  subtitle()
 }
 speech.src='sounds/'+(professional?'narrator':EN?'film-en':'film')+current+'.mp3'
 speech.defaultPlaybackRate=rate;speech.playbackRate=rate
 if(!sheet.hidden){sheet.hidden=true;prior=false}
 subtitle();if(playingVoice)sing()
 }
 speech.onended=()=>{if(current<5)cut(current+1);else{playingVoice=false;status()}}
 voice.onclick=()=>{if(playingVoice){speech.pause();playingVoice=false;status()}else sing()}
 bed.onclick=()=>{toggleAmbience();status()}
 $('.theatre .prev').onclick=()=>cut(current-1);$('.theatre .next').onclick=()=>cut(current+1)
 h.querySelectorAll('[data-cut]').forEach(el=>el.onclick=()=>cut(+el.dataset.cut))
 h.onkeydown=e=>{if(!sheet.hidden||e.target.closest('input,select'))return;if(['ArrowDown','ArrowUp','ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();cut(current+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1))}}
 stage.onwheel=e=>{if(!sheet.hidden||e.target.closest("input,select")||stage.scrollHeight>stage.clientHeight+1||Math.abs(e.deltaY)<9||Date.now()<busy)return;busy=Date.now()+850;cut(current+Math.sign(e.deltaY))}
 stage.ontouchstart=e=>start=sheet.hidden&&!e.target.closest("input,select,button")?e.touches[0]:null
 stage.ontouchend=e=>{if(!start)return;const x=start.clientX-e.changedTouches[0].clientX,y=start.clientY-e.changedTouches[0].clientY
 if(Math.abs(x)>60&&Math.abs(x)>Math.abs(y))cut(current+Math.sign(x))
 else if(Math.abs(y)>60&&stage.scrollHeight<=stage.clientHeight+1)cut(current+Math.sign(y))}
 const bookmark=edition.film()
 status();cut(bookmark.index,bookmark.ratio)
 return ()=>{edition.saveFilm(current,speech.currentTime/speech.duration);ended=true;soundtrack=null;speech.onended=speech.ontimeupdate=speech.onloadedmetadata=null;speech.pause();if(playing!==hadMusic)toggleAmbience()
 if(master&&playing)master.gain.setTargetAtTime(.65,sound.currentTime,.18)}
}
function records(h){
 let i=requestedRecord,ids=[]
 requestedRecord=0
 const groups=readingGroups.map(a=>a[+EN])
 let release=()=>{}
 h.innerHTML=`<div class="catalogue"><input type="search" aria-label="${tr('Arşivde ara','Search archive')}" placeholder="${tr('Başlık, yıl veya metin ara','Search by title, date or text')}">
 <select aria-label="${tr('Koleksiyon','Collection')}">${groups.map((x,j)=>`<option value="${j}">${x}</option>`).join('')}</select><output></output></div>
 <div class="shelf"><button class="round prev" aria-label="${tr('Önceki','Previous')}"><svg><use href="#next"/></svg></button><select aria-label="${tr('Belge seç','Select a record')}"></select><button class="round next" aria-label="${tr('Sonraki','Next')}"><svg><use href="#next"/></svg></button></div><div class="folio"></div>`
 const search=$('.catalogue input'),group=$('.catalogue select'),list=$('.shelf select'),folio=$('.folio')
 function sheet(n){
 release();i=n
 let r=documentsData[i],name=EN?r.enTitle:r.title
 list.value=i
 folio.innerHTML=`<div class="scan"><button class="paper" title="${tr('Büyüt veya küçült','Toggle magnification')}"><img src="${r.img}" alt="${name}"></button></div>
 <article><div class="kicker">${r.year}　·　${EN?r.enKind:r.kind}</div><h3>${name}</h3>
 <button id="enlarge">＋ ${tr('Büyüt','Zoom in')}</button><p>${EN?r.enInfo:r.info}</p>
 ${r.original?`<h4>${tr('Özgün metinden','Original excerpt')}</h4><blockquote lang="tr">${r.original}</blockquote>`:''}
 ${r.key?'':`<h4>${r.original?tr('Günümüz Türkçesi','In English'):tr('Okuma notu','Reading note')}</h4><p>${EN?r.enModern:r.modern}</p>`}
 ${r.credit?`<small class="no-trans">${safeText(r.credit)}</small> `:''}
 ${r.key==='bank'?'<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a> · ':''}
 ${r.share?`<a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a> · `:''}
 <a href="${r.source}" target="_blank" rel="noopener">${r.category===6?tr('Tam metin','Full treaty'):tr('Görsel kaynağı','Image source')} ↗</a>
 ${r.textSource&&r.textSource!==r.source?` · <a href="${r.textSource}" target="_blank" rel="noopener">${tr('Metin kaynağı','Text source')} ↗</a>`:''}
 ${r.town!=null?`<button class="row to-town">${towns[r.town][+EN]}<span>${tr('3B gezi','3D tour')} →</span></button>`:r.king!=null?row('king'+r.king,dynasty[r.king].name,'→'):''}</article>`
 if($('.to-town'))$('.to-town').onclick=()=>visitTown(r.town)
 const scan=$('.scan'),paper=$('.paper'),zoom=$('#enlarge')
 let drag,moved=false
 paper.onpointerdown=e=>{
  moved=false
  if(e.pointerType==='mouse'&&scan.classList.contains('magnify')){
   paper.setPointerCapture(e.pointerId);drag=[e.clientX+scan.scrollLeft,e.clientY+scan.scrollTop]
  }
 }
 paper.ondragstart=()=>false
 paper.onpointermove=e=>{
  if(!drag||!e.buttons)return
  const x=drag[0]-e.clientX,y=drag[1]-e.clientY
  if(Math.abs(scan.scrollLeft-x)+Math.abs(scan.scrollTop-y)>3)moved=true
  if(moved){scan.scrollLeft=x;scan.scrollTop=y}
 }
 paper.onlostpointercapture=()=>drag=null
 paper.onclick=zoom.onclick=e=>{
  if(moved&&e.currentTarget===paper&&e.detail){moved=false;return}
  const large=scan.classList.toggle('magnify')
  zoom.textContent=large?'− '+tr('Küçült','Zoom out'):'＋ '+tr('Büyüt','Zoom in')
  zoom.setAttribute('aria-pressed',large)
  scan.scrollLeft=large?(scan.scrollWidth-scan.clientWidth)/2:0
  scan.scrollTop=0
 }
 release=readingTools(folio,r)
 h.scrollTop=0
 }
 function filter(){
  const terms=fold(search.value.trim()).split(/\s+/)
  ids=documentsData.map((_,j)=>j).filter(j=>{
   const r=documentsData[j]
   if(!inReadingGroup(r,j,+group.value))return false
   const words=searchText([r.title,r.enTitle,r.kind,r.enKind,r.year,r.info,r.enInfo,r.original,r.modern,r.enModern,r.credit,r.notes?.flat().join(" "),r.town!=null?towns[r.town].slice(0,2).join(' '):''])
   return terms.every(t=>words.includes(t))
  })
  $('.catalogue output').textContent=ids.length+' / '+documentsData.length
  $('.shelf').hidden=!ids.length
  h.querySelectorAll('.shelf button').forEach(b=>b.disabled=ids.length<2)
  list.innerHTML=ids.map(j=>`<option value="${j}">${documentsData[j].year} · ${safeText(exploreLocale.text(documentsData[j][EN?'enTitle':'title']))}</option>`).join('')
  if(ids.length)sheet(ids.includes(i)?i:ids[0])
  else {release();folio.textContent=tr('Kayıt bulunamadı. Aramayı veya filtreyi değiştirin.','No records found. Change your search or filter.')}
 }
 list.onchange=()=>sheet(+list.value)
 search.oninput=group.onchange=filter
 const move=d=>sheet(ids[(ids.indexOf(i)+d+ids.length)%ids.length])
 $('.shelf .prev').onclick=()=>move(-1);$('.shelf .next').onclick=()=>move(1);filter()
 document.addEventListener('divan-language-ready',filter)
 return ()=>{document.removeEventListener('divan-language-ready',filter);release()}
}
function family(h){
 const fathers=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,13,14,14,14,18,18,18,19,19,22,22,23,23,26,27,27,30,30,31,31,31,31]
 const layers=[],points=[]
 fathers.forEach((f,i)=>{
 const level=f?points[f-1].level+1:0
 points[i]={level,x:110+level*211}
 ;(layers[level]??=[]).push(i)
 })
 for(const row of layers)row.forEach((n,j)=>points[n].y=337+(j-(row.length-1)/2)*160)
 const w=layers.length*211,hgt=674
 let zoom=.9,focal=rulerNo
 const bonds=fathers.map((f,i)=>{
 if(!f)return ''
 let {x,y}=points[f-1],to=points[i]
 return `<path d="M${x+78} ${y} H${x+105} V${to.y} H${to.x-78}"/>`
 }).join('')
 h.innerHTML=`<div class="tree-tools"><select aria-label="${tr('Padişah bul','Find a sultan')}">${dynasty.map((k,n)=>`<option value="${n}">${seq(n)} · ${k.name}</option>`).join('')}</select><button class="round" id="shrink" aria-label="${tr('Uzaklaştır','Zoom out')}">−</button><output></output><button class="round" id="grow" aria-label="${tr('Yakınlaştır','Zoom in')}">+</button></div>
 <div class="grove" tabindex="0"><div class="bounds"><div class="branches"><svg aria-hidden="true" width="${w}" height="${hgt}" style="width:${w}px;height:${hgt}px">${bonds}</svg>
 ${dynasty.map((k,i)=>`<button data-go="king${i}" style="left:${points[i].x-78}px;top:${points[i].y-72}px">${picture(i)}<span>${k.name}</span></button>`).join('')}</div></div></div>
 <div class="kin"></div>`
 const g=$('.grove')
 function center(n,change=0){
 focal=n;zoom=Math.max(.35,Math.min(1.55,zoom+change))
 const b=$('.bounds'),tree=$('.branches')
 b.style.width=w*zoom+'px';b.style.height=hgt*zoom+'px'
 tree.style.transform='scale('+zoom+')'
 $('.tree-tools select').value=n
 $('.tree-tools output').textContent=Math.round(zoom*100)+'%'
 g.querySelectorAll('button').forEach((el,i)=>el.setAttribute('aria-current',i===n))
 const parent=fathers[n],kin=fathers.flatMap((f,i)=>f===parent&&i!==n?[i]:[])
 const link=i=>`<button data-root="${i}">${dynasty[i].name}</button>`
 $('.kin').innerHTML=`<button data-go="king${n}">${dynasty[n].name} ↗</button>
 ${parent?tr('Babası','Father')+' · '+link(parent-1):''} ${kin.length?tr('　Kardeşleri','　Brothers')+' · '+kin.map(link).join(' / '):''}<small>${tr('Yalnızca tahta çıkanlar gösterilir. Portreye dokunarak profili açın.','Only reigning sultans are shown. Select a portrait for the biography.')}</small>`
 $('.kin').querySelectorAll('[data-root]').forEach(el=>el.onclick=()=>center(+el.dataset.root))
 g.scrollTo({left:points[n].x*zoom-g.clientWidth/2,top:points[n].y*zoom-g.clientHeight/2,behavior:paused||change?'instant':'smooth'})
 }
 let dragging,moved=false
 g.onpointerdown=e=>{moved=false;if(e.pointerType==='mouse'&&e.button===0)dragging=[e.clientX+g.scrollLeft,e.clientY+g.scrollTop]}
 g.onpointermove=e=>{if(!dragging||!e.buttons)return
 if(!moved&&Math.hypot(dragging[0]-e.clientX-g.scrollLeft,dragging[1]-e.clientY-g.scrollTop)<5)return
 g.setPointerCapture(e.pointerId);moved=true;g.scrollLeft=dragging[0]-e.clientX;g.scrollTop=dragging[1]-e.clientY}
 g.onpointerup=g.onpointercancel=()=>dragging=null
 g.onclick=e=>{if(moved&&e.detail)e.stopPropagation()}
 $('.tree-tools select').onchange=e=>center(+e.target.value)
 $('#shrink').onclick=()=>center(focal,-.15);$('#grow').onclick=()=>center(focal,.15)
 center(focal)
}
