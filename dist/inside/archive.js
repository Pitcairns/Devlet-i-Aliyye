const readingGroups=[
 ['Tüm kayıtlar','All records'],['Resmî belgeler','State documents'],['Basın ve kitap','Print and books'],['Kent görünümleri','City views'],['Saray','Court'],
 ['Diplomatik yazışmalar','Diplomatic letters'],['Antlaşmalar','Treaties'],['Cumhuriyet’in kuruluşu','Founding documents'],['Eski İstanbul','Old Istanbul'],['Gündelik yaşam','Daily life'],['Ferman ve beratlar','Decrees and patents'],['Tarihî gazeteler','Historical press'],['Satır satır','Line by line']
]
const archiveId=key=>documentsData.findIndex(d=>d.key===key)
{
 const points={
  law1:[
   [57,25.4,'Hâkimiyet bilâkaydüşart milletindir.','Yetkinin kaynağı hiçbir koşula bağlı olmaksızın millettir.','Sovereignty belongs to the nation without qualification.'],
   [42,27,'mukadderatını bizzat ve bilfiil idare etmesi esasına müstenittir.','Yönetimin temeli, halkın kendi geleceğini doğrudan belirlemesidir.','Government rests on the people actively determining their future.'],
   [56,29.3,'İcra kudreti ve teşri salâhiyeti','İcra yürütmeyi, teşri ise kanun yapma yetkisini ifade eder.','The words refer to executive power and lawmaking authority.'],
   [50,31,'Büyük Millet Meclisinde tecelli ve temerküz eder.','Bu iki yetki Mecliste toplanır.','Both powers are vested in the Grand National Assembly.'],
   [55,33.2,'Türkiye Devleti Büyük Millet Meclisi tarafından idare','Üçüncü madde yönetim organını açıkça adlandırır.','Article 3 names the assembly as the governing body.'],
   [52,34.9,'Büyük Millet Meclisi Hükümeti','Hükümetin resmî adı belirtilir.','The formal name of the government follows.']
  ],
  law:[
   [53,18.9,'Hâkimiyet, bilâkaydü şart milletindir.','1921’deki millî egemenlik ilkesi korunur.','The 1921 principle of national sovereignty remains.'],
   [48,20.6,'kın mukadderatını bizzat ve bilfiil idare etmesi esasına müstenittir. Türkiye','Önceki satırdaki “hal-” sözcüğü burada tamamlanır. Halkın kendi geleceğine yön vermesi esastır.','The split word is halkın, “of the people”. The public is to direct its own affairs.'],
   [30,22.4,'Devletinin şekli Hükümeti, Cumhuriyettir.','Bir önceki satırın sonundaki “Türkiye” ile birlikte oku. Devletin yönetim biçimi açıkça Cumhuriyet olarak belirlenir.','Read with “Türkiye” on the previous line. The amendment explicitly declares a republic.'],
   [52,24.8,'Türkiye Devletinin dini, Dini İslâmdır. Resmî lisanı türk-','İkinci madde 1923’teki din ve resmî dil hükümlerini kaydeder. Bu tarihî metindeki din hükmü 1928’de kaldırıldı.','Article 2 records the provisions of 1923. The state religion provision was removed in 1928.'],
   [10,26.6,'çedir.','Satır sonundaki “türk-” ile birleşir. Resmî dil Türkçedir.','The word begun on the line above identifies Turkish as the official language.'],
   [56,28.9,'Türkiye Devleti Büyük Millet Meclisi tarafından','Dördüncü madde devletin yönetimini Meclise verir.','Article 4 entrusts administration to the assembly.'],
   [48,34.9,'Türkiye Reisicumhuru, Türkiye Büyük Millet Mec-','Onuncu madde cumhurbaşkanının Meclis tarafından seçilmesini düzenler.','Article 10 specifies election of the president by parliament.']
  ],
  law2:[[54,15,'','Osmanlı harfli gazete başlığı. Tarihi üst köşelerden takip et.','The masthead in Ottoman script. Check the date at the top.'],[78,40,'','Sağ sütunda 364 sayılı kanunun başlığı ve ilk maddesi yer alır.','The right column carries the heading and opening article of Act 364.']],
  galata:[[50,31,'','Galata Kulesi çatılar arasından yükseliyor.','Galata Tower rises above the roofs.'],[76,61,'','Köprünün üstündeki yayaları takip et.','Follow the pedestrians on the bridge.'],[21,79,'','İskele yapıları kıyıdaki aktarma noktasını işaret ediyor.','The landings mark a transfer point.']],
  halic:[[48,19,'','Kartpostalın üstündeki Fransızca başlık görüntüyü tanımlıyor.','The French caption identifies the view.'],[62,67,'','Köprü ile Haliç’teki tekneler birbirine bağlanan iki ulaşım ağını gösteriyor.','The bridge and boats reveal two connected transport networks.']],
  bank:[[28,33,'','Yüksek cephelerdeki düzenli pencere sıralarına bak.','Look at the ordered rows of windows.'],[55,73,'','Yolun eğimini ve araçların ölçeğini karşılaştır.','Compare the incline with the scale of the vehicles.']],
  coffee:[[18,43,'','Soldaki yüksek ocak başlığına ve çevresindeki servis alanına bak.','Find the tall hood over the hearth and service area on the left.'],[62,68,'','Sedirler, pencere önünde yan yana oturmayı sağlıyor.','Benches allow people to sit together in front of the windows.']],
  loom:[[25,28,'','Meydanı yukarıdan izleyen saray çevresi ile geçit alanının sınırını bul.','Find the boundary between the spectators above and the parade ground.'],[24,72,'','Dokumacıların sokakta taşıdığı tezgâhta renkli iplikleri ara.','Look for threads on the loom carried by the weavers.']],
  glass:[[26,70,'','Geçit için hazırlanan hareketli cam atölyesini incele.','Examine the mobile glass workshop built for the procession.'],[72,32,'','Seyirciler gösteriyi kat kat dizilmiş sıralardan izliyor.','Spectators watch from tiered galleries.']],
  soup:[[46,63.4,'6. Nokhud Chorbassi','Kabukları ayrılan nohut iyice yumuşayana kadar pişirilir.','The chickpeas are peeled and softened.'],[51,71.2,'through a sieve','Süzgeç, pürüzsüz kıvamı sağlar.','The sieve produces a smooth texture.'],[44,77.4,'cinnamon','Üstüne tarçın serpilir ve ekmekle sunulur.','Cinnamon and bread finish the soup.']],
  rice:[[44,55.7,'121. Aadi Pilaw','Sade pilav için pirinç kaynayan suya eklenir.','Rice goes into boiling water.'],[56,64,'fresh butter','Tereyağı ayrı ısıtılıp suyunu çeken pirince dökülür.','Butter is heated separately and poured over the rice.'],[38,73.2,'in the shape of a dome','Servis için kubbe biçimi verilir.','The rice is shaped into a dome.']],
  milk:[[36,20.6,'189. Sutlu-Ash','Pirinç önceden haşlanır.','The rice is blanched first.'],[51,31.2,'cream','Bekletilince yüzeyde kaymak oluşur.','A skin forms as the pudding rests.'],[52,38,'rose-water','Gül suyu isteğe bağlıdır.','Rose water is optional.']],
  fruit:[[34,22,'229. Vishne Khoshabi','Küçük ve büyük meyveler ayrılır.','The fruit is sorted by size.'],[53,35,'syrup','Şurup ile pişmiş meyve son aşamada birleştirilir.','Syrup is combined with the cooked fruit near the end.'],[49,42.5,'orange-flower or rose','Çiçek aroması ve buzla servis önerilir.','Floral flavouring and ice are suggested.']]
 }
 for(const r of newSheets){
  const [a,b]=readingGroups[r.category]
  r.kind=r.key==='law2'?'Resmî gazete':a;r.enKind=r.key==='law2'?'Official gazette':b
  r.notes=points[r.key]||r.notes
  if(['law','law1'].includes(r.key))r.label=['Seçili satırlar · Latin harfli baskı','Selected lines · Latin-script edition']
  if(['soup','rice','milk','fruit'].includes(r.key))r.label=['Seçili terimler · Sade yazım','Selected terms · Simplified spelling']
  r.modern=r.notes[0]?.[3]||'';r.enModern=r.notes[0]?.[4]||''
  documentsData.push(r)
 }
 const areas={
  0:[[45,33,'','II. Bayezid’in tuğrası belgenin hangi hükümdar adına düzenlendiğini gösterir.','Bayezid II’s monogram identifies the ruler issuing the patent.'],[52,48,'','Tuğranın altındaki ilk yazı sırasının eğimine bak.','Notice the slope of the first line below the monogram.'],[34,84,'','Son satır ile üstteki satırların uzunluğunu karşılaştır.','Compare the length of the last line with those above.']],
  2:[[47,37,'','Tuğranın sağındaki uzun servi ile iki yandaki çiçekleri bul.','Locate the cypress and flowers flanking the monogram.'],[45,66,'','Sık satırlı emir bölümü, üstteki geniş bezeme alanından ayrılır.','The compact lines of the decree contrast with the illuminated area.']],
  5:[[53,13,'','Cerîde-i Resmiye’nin başlığını ve tarihini bul.','Locate the masthead and date.'],[76,33.9,'Korkma, sönmez bu şafaklarda yüzen al sancak','Sağ sütun ilk dizeyle başlıyor. Şair doğrudan okura sesleniyor.','The first line addresses the reader directly.'],[76,36.4,'Sönmeden yurdumun üstünde tüten en son ocak','Ocak, yaşamını sürdüren son haneyi simgeliyor.','The hearth represents the last inhabited home.']],
  6:[[51,10,'','Gazetenin adını iki yandaki yayın bilgilerinden ayıran büyük yazıyı bul.','Find the large lettering between the publication details.'],[47,40,'','Portre etrafında sütunların nasıl daraldığını izle.','Follow the columns as they narrow around the portrait.']],
  9:[[47,8,'','Tuğra ile metnin üst kenarı arasındaki boşluğu incele.','Study the space between the monogram and the text.'],[68,26,'','Metin sağdan sola okunur. Satırların başlangıç noktalarını karşılaştır.','The text runs right to left. Compare where the lines begin.']],
  10:[[50,9,'','Orta sütunun tepesindeki tuğraya bak.','Find the monogram above the central column.'],[77,26,'','Üç sütunu harflerin biçimleri ve satır aralıkları bakımından karşılaştır.','Compare letter forms and spacing across the three columns.']],
  20:[[44,28,'','Caddeye açılan üst kat pencerelerini karşılaştır.','Compare upper-storey windows.'],[51,76,'','Sokakta atlılarla yayalar bir arada.','Pedestrians and riders share the street.']]
 }
 for(const [id,lines] of Object.entries(areas))documentsData[id].notes=lines
 const url=new URLSearchParams(location.search)
 if(url.get('bolum')==='records'&&url.get('belge'))requestedRecord=Math.max(0,archiveId(url.get('belge')))
 const entry=collection.find(x=>x[0]==='records')
 entry.splice(1,4,'Dijital devlet arşivi','Digital state archive',documentsData.length+' kayıt',documentsData.length+' records')
}
function inReadingGroup(r,j,g){
 return [true,(!r.category&&r.king==null&&!r.cityView&&![4,5,6,7,8].includes(j))||r.category===7,[5,6,7,8].includes(j)||r.key==='law2'||['soup','rice','milk','fruit'].includes(r.key),r.cityView||j===4||r.category===8,r.king!=null,r.category===5,r.category===6,r.category===7||[4,5,7].includes(j)||r.key==='lozan',r.category===8||j===20,r.category===9,[0,2,9,10].includes(j),[5,6,8].includes(j)||r.key==='law2',r.category===6||['law','law1'].includes(r.key)][g]
}

function readingTools(folio,r){
 const q=s=>folio.querySelector(s),t=tr
 const image=q('.paper img'),paper=q('.paper'),scan=q('.scan'),notes=r.notes||[]
 const article=q('article')
 const linked={law:'law2',law2:'law',law1:'law',sevr:'lozan',lozan:'sevr',halic:'galata',galata:'halic'}[r.key]
 const label=r.label?.[+EN]||t('Görsel okuma','Visual guide')
 scan.insertAdjacentHTML('beforebegin','<section class="ar-stand"></section>')
 const stand=q('.ar-stand')
 stand.append(scan)
 paper.insertAdjacentHTML('beforeend','<span class="ar-lens" hidden></span><i class="ar-band" hidden></i>')
 stand.insertAdjacentHTML('beforeend',`<div class="ar-commands"><button id="lens-toggle" aria-pressed="false">⊕ ${t('Büyüteç','Lens')}</button><label><input aria-label="${t('Büyüteç oranı','Lens power')}" type="range" min="2" max="6" step=".5" value="3"><output>3×</output></label></div>
 <small class="ar-tip">${t('Büyüteci açıp sayfada gezdir veya ok tuşlarını kullan.','Enable the lens, then move it across the page or use arrow keys.')}</small>`)
 const commands=q('.ar-commands'),zoom=q('#enlarge')
 commands.prepend(zoom)
 const lens=q('.ar-lens'),toggle=q('#lens-toggle'),power=q('.ar-commands input'),band=q('.ar-band')
 let x=50,y=50,active=false,marked=false
 const clamp=(a,b,c)=>Math.max(a,Math.min(b,c))
 function layout(){
  if(!paper.isConnected||!image.offsetWidth)return
  const p=image.getBoundingClientRect(),b=paper.getBoundingClientRect(),s=scan.getBoundingClientRect()
  if(marked)Object.assign(band.style,{top:(p.top-b.top+p.height*y/100)+'px',left:p.left-b.left+'px',width:p.width+'px',height:Math.max(7,p.height*.016)+'px'})
  if(!active)return
  const w=Math.min(172,s.width*.49,s.height*.85),k=+power.value
  const px=p.left+p.width*x/100,py=p.top+p.height*y/100
  const l=clamp(px-w/2,s.left+1,s.right-1-w)-b.left,top=clamp(py-w/2,s.top+1,s.bottom-1-w)-b.top
  Object.assign(lens.style,{width:w+'px',height:w+'px',left:l+'px',top:top+'px',backgroundImage:'url("'+r.img+'")',backgroundSize:p.width*k+'px '+p.height*k+'px',backgroundPosition:(w/2-p.width*k*x/100)+'px '+(w/2-p.height*k*y/100)+'px'})
 }
 function setLens(on){
  if(on&&scan.classList.contains('magnify'))zoom.click()
  active=on;toggle.setAttribute('aria-pressed',String(on));paper.classList.toggle('ar-active',on);lens.hidden=!on;layout()
 }
 const original=zoom.onclick
 zoom.onclick=e=>{setLens(false);original(e);layout()}
 paper.onclick=e=>{if(!active)zoom.onclick(e)}
 toggle.onclick=()=>{setLens(!active);if(active)paper.focus({preventScroll:true})}
 power.oninput=()=>{q('.ar-commands output').textContent=power.value+'×';setLens(true)}
 function point(e){
  if(!active)return
  const rect=image.getBoundingClientRect()
  x=clamp((e.clientX-rect.left)*100/rect.width,0,100);y=clamp((e.clientY-rect.top)*100/rect.height,0,100)
  marked=false;band.hidden=true;layout()
 }
 paper.addEventListener('pointermove',point);paper.addEventListener('pointerdown',point)
 paper.onkeydown=e=>{
  if(!active||!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return
  e.preventDefault();marked=false;band.hidden=true
  x=clamp(x+(e.key==='ArrowRight'?2:e.key==='ArrowLeft'?-2:0),0,100)
  y=clamp(y+(e.key==='ArrowDown'?1:e.key==='ArrowUp'?-1:0),0,100);layout()
 }
 image.onload=layout
 const observer=new ResizeObserver(layout);observer.observe(image)
 if(notes.length){
  q('h3').insertAdjacentHTML('afterend',`<div class="ar-reading"><div class="ar-counter"><b>${label}</b><button aria-label="${t('Önceki açıklama','Previous note')}">←</button><output></output><button aria-label="${t('Sonraki açıklama','Next note')}">→</button></div><div class="ar-note" aria-live="polite"></div><button id="ar-focus">${t('Görselde bul','Locate on image')} ↖</button></div>`)
  let pos=0
  function select(index,highlight=true){
   pos=(index+notes.length)%notes.length
   const [u,v,quote,a,b]=notes[pos]
   q('.ar-counter output').textContent=(pos+1)+' / '+notes.length
   q('.ar-note').innerHTML=`${quote?`<blockquote class="no-trans">${safeText(quote)}</blockquote>`:''}<p>${t(a,b)}</p>`
   folio.querySelectorAll('[data-line]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.line===pos)))
   if(highlight){
    x=u;y=v;marked=true;band.hidden=false;setLens(true)
    if(window.innerWidth<=720)stand.scrollIntoView?.({block:'start'})
   }
  }
  q('.ar-counter button').onclick=()=>select(pos-1)
  q('.ar-counter button:last-child').onclick=()=>select(pos+1)
  q('#ar-focus').onclick=()=>select(pos)
  if(notes.every(a=>a[2])){
   const full=['lozan','sevr'].includes(r.key)
   q('.ar-reading').insertAdjacentHTML('beforeend',`<details class="ar-lines"><summary>${full?t('Maddenin Fransızca metni','French text of this article'):t('Seçili satırları birlikte oku','Read the selected lines')}</summary>${notes.map((a,j)=>`<button data-line="${j}" class="no-trans"><span>${j+1}</span>${safeText(a[2])}</button>`).join('')}</details>`)
   folio.querySelectorAll('[data-line]').forEach(b=>b.onclick=()=>select(+b.dataset.line))
  }
  select(0,false)
 }
 if(linked){
  const n=archiveId(linked)
  article.insertAdjacentHTML('beforeend',`<button class="row ar-compare">${documentsData[n][EN?'enTitle':'title']}<span>${t('Karşılaştır','Compare')} →</span></button>`)
  q('.ar-compare').onclick=()=>visitRecord(n)
 }
 if(r.category===9){
  article.insertAdjacentHTML('beforeend',`<button class="row ar-daily">${t('Saray ve gündelik yaşam','Court and daily life')} ↗</button>`)
  q('.ar-daily').onclick=()=>openDaily(['soup','rice','milk','fruit'].includes(r.key)?1:r.key==='coffee'?5:4,r.key)
 }
 return ()=>observer.disconnect()
}
