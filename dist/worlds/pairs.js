const recentViews=[["Nilüfer Çayı ve Hüdavendigâr Parkı", "Nilüfer River and Hüdavendigâr Park", 2022, "Metuboy", "https://commons.wikimedia.org/wiki/File:Bursa_image.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Selimiye’den Üç Şerefeli Cami’ye bakış", "Üç Şerefeli Mosque from Selimiye", 2012, "Ggia", "https://commons.wikimedia.org/wiki/File:Edirne_view_%C3%9C%C3%A7_%C5%9Eerefeli_Mosque.jpg", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Selanik sahil şeridi", "Thessaloniki waterfront", 2014, "G Da", "https://commons.wikimedia.org/wiki/File:Thessaloniki_waterfront_-_Greece_-_panoramio.jpg", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Doğudan Saraybosna vadisi", "Sarajevo valley from the east", 2015, "Julian Nyča", "https://commons.wikimedia.org/wiki/File:Sarajevo_City_Panorama.JPG", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Azm Sarayı kabul salonu cephesi", "Reception hall façade at Azm Palace", 2008, "Dosseman", "https://commons.wikimedia.org/wiki/File:Damascus_Azem_Palace_reception_hall_(qa'a)_5104.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Nil üzerinde Kasrü’n-Nil Köprüsü", "Qasr el-Nil Bridge", 2023, "سها القاضي", "https://commons.wikimedia.org/wiki/File:Cairo%E2%80%99s_Qasr_El_Nil_Bridge.jpg", "CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/"],
 ["Kudüs, Eski Şehir", "Old City of Jerusalem", 2014, "AVRAHAM GRAICER", "https://commons.wikimedia.org/wiki/File:THE_OLD_CITY_JERUSALEM.JPG", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Alsancak kıyıları", "Alsancak waterfront", 2020, "A.Savin", "https://commons.wikimedia.org/wiki/File:A_panoramic_view_of_the_Alsancak_quarter_in_Izmir.jpg", "Free Art License", "https://artlibre.org/licence/lal/en/"],
 ["Cumhuriyet Müzesi · İkinci Meclis", "Republic Museum · Second Parliament", 2021, "A.Savin", "https://commons.wikimedia.org/wiki/File:Ankara_asv2021-10_img71_Republic_Museum.jpg", "Free Art License", "https://artlibre.org/licence/lal/en/"],
 ["İstiklâl Caddesi", "İstiklâl Avenue", 2023, "Antimuonium", "https://commons.wikimedia.org/wiki/File:Istanbul,_%C4%B0stikl%C3%A2l_Caddesi,_2023.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
 ["III. Murad Has Odası’nın çeşmesi", "Fountain in Murad III’s privy chamber", 2012, "Myrabella", "https://commons.wikimedia.org/wiki/File:Fontaine_chambre_Murad_III_harem_palais_Topkapi.jpg", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"],
 ["Kubbealtı’nın revakı", "Portico of the Imperial Council", 2017, "Shoakat hossain", "https://commons.wikimedia.org/wiki/File:Exterior_of_the_Imperial_Council_(Topkapi_Palace).jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/"],
 ["Arz Odası’nın dış cephesi", "Exterior of the Audience Chamber", 2013, "Mark Ahsmann", "https://commons.wikimedia.org/wiki/File:20131204_Istanbul_085.jpg", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/"]]
function recentCredit(i){
 const a=recentViews[i]
 return `<span class="no-trans"><a href="${a[4]}" target="_blank" rel="noopener">${a[3]} ↗</a> · <a href="${a[6]}" target="_blank" rel="noopener">${a[5]}</a> · WebP</span>`
}
let comparisonTown=9
function compareTown(i){comparisonTown=i;openPage('compare')}
function cityComparison(h,en){
 const names=towns.map(r=>r[+en]).concat(tr('İstanbul','Istanbul'))
 let i=comparisonTown
 const coords=[[40.19,29.06],[41.68,26.56],[40.62,22.95],[43.86,18.42],[33.51,36.31],[30.04,31.23],[31.78,35.23],[38.43,27.14],[39.94,32.85],[41.03,28.98]]
 h.innerHTML=`<section class="pairs-view">
 <div class="shelf"><button class="prev round" aria-label="${tr('Önceki','Previous')}"><svg><use href="#next"/></svg></button>
 <select aria-label="${tr('Şehir','City')}">${names.map((n,j)=>`<option value="${j}">${n}</option>`).join('')}</select>
 <button class="next round" aria-label="${tr('Sonraki','Next')}"><svg><use href="#next"/></svg></button></div>
 <div class="then-now" aria-live="polite"></div><div class="walk-links"></div>
 <small>${tr('Fotoğraflar ve gravürler aynı şehrin farklı yıllarını gösterir. Bakış açıları ve konumlar değişebilir. Büyütmek için görsele dokunun.','These views show the same city in different years. Locations and viewpoints may vary. Select a view to enlarge it.')}
 <a target="_blank" rel="noopener" href="worlds/credits.txt">${tr('Görsel lisansları','Photo licences')} ↗</a></small></section>`
 const q=s=>h.querySelector(s),pair=q('.then-now')
 function show(j){
  i=comparisonTown=(j+10)%10;q('select').value=i
  const id=cityPlates[i]??documentsData.findIndex(x=>x.img==='documents/p5.webp')
  const old=documentsData[id],now=recentViews[i]
  pair.className='then-now'
  pair.innerHTML=[[old.img,old.year,en?old.enTitle:old.title,`<a href="${old.source}" target="_blank" rel="noopener">${old.credit} ↗</a>`],
  ['worlds/photo'+i+'.webp',now[2],now[+en],recentCredit(i)]].map(([img,year,label,credit])=>`
  <figure><button aria-pressed="false"><img src="${img}" alt="${label}"><strong>${year}</strong></button>
  <figcaption>${label}<small>${credit}</small></figcaption></figure>`).join('')
  pair.querySelectorAll('button').forEach(b=>b.onclick=()=>{
   const large=pair.classList.toggle('focus')
   b.parentNode.classList.toggle('chosen',large);b.setAttribute('aria-pressed',large)
  })
  q('.walk-links').innerHTML=`<button>${tr('3B gezi','3D tour')} →</button><button>${tr('Arşivi aç','View record')} →</button>
  <a target="_blank" rel="noopener" href="https://www.openstreetmap.org/#map=14/${coords[i].join('/')}">${tr('Güncel harita','Current map')} ↗</a>`
  q('.walk-links button').onclick=()=>i===9?openPage('istanbul'):visitTown(i)
  q('.walk-links button:nth-child(2)').onclick=()=>visitRecord(id)
 }
 q('select').onchange=e=>show(+e.target.value)
 q('.prev').onclick=()=>show(i-1);q('.next').onclick=()=>show(i+1)
 show(i)
}
function worldsPage(h,en,still){
 const routes=[
  ['istanbul','horizons/street.webp','Galata çarşısı','Galata market','İskeleler ve tezgâhlar','Piers and stalls',1],
  ['palace','new/room.webp','Topkapı Sarayı','Topkapı Palace','Üç oda · Dokuz ayrıntı','Three rooms · Nine details'],
  ['cities','new/bursa.webp','Osmanlı şehirleri','Ottoman cities','Dokuz şehir · Dört mevsim','Nine towns · Four seasons'],
  ['terrain','worlds/anatolia.webp','Anadolu kabartması','Anatolia relief','Yükselti haritası','Elevation map'],
  ['compare','documents/p1.webp','Dünden bugüne','Then and now','On şehir · İki dönem','Ten cities · Two eras'],
  ['hall','divan/models/foyer.webp','Sanal müze','Museum halls','Koleksiyonu gez','Walk the collection']
 ]
 h.innerHTML=`<section class="worlds-hub${still?' still':''}"><div class="worlds-lead">
 <small>İstanbul　·　1452 — 2026</small>
 <h3>${tr('Boğaz’da bir gün','A day on the Bosphorus')}</h3>
 <div><button data-destination="istanbul" data-point="4">${tr('Boğaz’a git','Visit the strait')} →</button>
 <button data-destination="istanbul" data-point="5">${tr('Fetihten önce ve sonra','Before and after the conquest')} ↗</button></div></div>
 <div class="worlds-cards">${routes.map(([id,path,trTitle,enTitle,trHint,enHint,n])=>`
 <button data-destination="${id}" data-point="${n??''}"><img alt="" src="${path}"><span>${tr(trTitle,enTitle)} <i>↗</i></span><small>${tr(trHint,enHint)}</small></button>`).join('')}</div>
 <small>${tr('Mekânlar ve kapak resimleri temsilîdir.','Scenes and cover art are illustrative.')} <a href="worlds/credits.txt" target="_blank" rel="noopener">${tr('Kaynaklar ve lisanslar','Sources and licences')} ↗</a></small></section>`
 for(const b of h.querySelectorAll('[data-destination]'))b.onclick=()=>{
  const {destination,point}=b.dataset
  openPage(destination)
  const back=$('.feature .toolbar button[data-go="menu"]')
  if(back){back.dataset.go='worlds';back.textContent='‹ '+placeName('worlds')}
  if(destination==='istanbul'){
   if(point==='5')$('.bh-era')?.click()
   else $('.bh-locations')?.children[+point]?.click()
  }
 }
}
