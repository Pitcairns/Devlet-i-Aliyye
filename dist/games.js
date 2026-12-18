const divanGames=(()=>{
 const t=exploreLocale.choose
 const catalog=[
 ['vizier','Bir günlüğüne sadrazam ol','Grand vizier for a day','5 karar','5 decisions','salon','Divan mührü','Council seal','Günü tamamla','Complete a day'],
 ['trade','Kervan yolları','Caravan routes','Ticaret','Trade','sea','Bezirgân','Merchant','En az 180 akçeyle dön','Finish with 180 akçe'],
 ['town','Şehir kur','Build a city','İmar','City planning','new/bursa','Mimar','Architect','40 kişilik bir mahalle kur','Settle 40 residents'],
 ['lab','Tarihin dönüm noktaları','Turning points','Karşılaştır','Compare','new/ink','Vakanüvis','Chronicler','Bir kararın sonuçlarını incele','Study a decision'],
 ['duel','Bilgi meydanı','Quiz arena','İki oyuncu','Two players','meclis','Münazır','Debater','Bir yarışmayı bitir','Finish a match'],
 ['vault','Hazine dairesi','The treasury','3B eserler','3D objects','tile','Koleksiyoncu','Collector','Üç farklı eser incele','Examine three pieces']
 ]
 // Translate text fields only. IDs, images and saved progress stay language-independent.
 for(const row of catalog)for(const i of [2,4,7,9])row[i]=exploreLocale.local(row[i])
 const date=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Istanbul'}).replaceAll('-','')
 const daily=()=>{const n=Math.floor(Date.parse(date().replace(/(....)(..)(..)/,'$1-$2-$3'))/86400000)
 return [catalog[n%3],catalog[3+n%2],catalog[5]]}
 const has=k=>profileState.medals.includes(k)
 const done=k=>has(k+date())
 function award(k){
  if(done(k))return ''
  const bonus=daily().some(x=>x[0]===k),first=!has(k)
  if(first)profileState.medals.push(k)
  if(bonus)profileState.medals.push(k+date())
  if(!bonus&&!first)return ''
  profileState.medals=[...profileState.medals.filter(k=>!/\d/.test(k)),...profileState.medals.filter(k=>/\d/.test(k)).slice(-560)]
  persist()
  return `<p class="gp-win" role="status">✦ +${(first?60:0)+(bonus?20:0)} XP · ${first?catalog.find(x=>x[0]===k)[EN?7:6]:t('Günlük görev','Daily mission')}</p>`
 }
 function level(){
  const xp=catalog.reduce((s,[id])=>s+(has(id)?60:0)+20*profileState.medals.filter(k=>k.startsWith(id)&&/^\d{8}$/.test(k.slice(id.length))).length,0)
  const ranks=t(['Çırak','Kâtip','Başkâtip','Defterdar','Vezir','Sadrazam'],['Apprentice','Scribe','Chief scribe','Treasurer','Vizier','Grand vizier'])
  const n=Math.min(5,Math.floor(xp/100))
  return {xp,n,label:`${t('Seviye','Level')} ${n+1} · ${ranks[n]} · ${xp} XP`}
 }
 const link=`<button class="gp-link" data-go="gamehub">‹ ${t('Oyunlar','Games')}</button>`
 const stats=list=>`<div class="gp-stats">${list.map(([name,value])=>`<span>${name}<b>${value}</b></span>`).join('')}</div>`
 function gamehub(h){
  const show=()=>{
   const {label,n,xp}=level()
   h.innerHTML=`<div class="gp gp-hub"><div class="gp-main"><div class="gp-cards">${catalog.map(([key,a,b,c,d,pic],i)=>`<button class="gp-card" style="--art:url('${pic}.webp')" data-go="${key}"><small>0${i+1} &nbsp; / &nbsp; ${t(c,d)}</small><strong>${t(a,b)}</strong><span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 18 18 6M6 6h12v12"/></svg></span></button>`).join('')}</div></div>
   <aside><div class="kicker">${t('Rütbem','My rank')}</div><h4>${label}</h4><progress value="${n===5?100:xp%100}" max="100"></progress>
   <h4>${t('Günün görevleri','Today’s missions')} · ${daily().filter(a=>done(a[0])).length}/3</h4>
   ${daily().map(a=>`<button class="gp-task" data-go="${a[0]}"><span>${done(a[0])?'✓':'◇'}</span>${a[EN?9:8]}<b>${done(a[0])?'✓':'+20'}</b></button>`).join('')}
   <small>${t('İstanbul saatiyle 00.00’da yenilenir.','Resets at midnight in Istanbul.')}</small>
   <h4>${t('Rozetler','Badges')} · ${catalog.filter(a=>has(a[0])).length}/6</h4>
   <div class="gp-badges">${catalog.map((a,i)=>`<button data-go="${a[0]}" class="${has(a[0])?'gp-earned':''}"><i>${['✦','⚖','♜','✎','♛','❖'][i]}</i>${a[EN?7:6]}</button>`).join('')}</div>
   <details><summary>${t('Nasıl kazanılır?','How to earn badges')}</summary>${catalog.map(a=>`<p>${a[EN?7:6]} · ${a[EN?9:8]}</p>`).join('')}<small>${t('Her ilk rozet 60 XP. Her 100 XP bir seviye, en yüksek rütbe 6. seviyede.','60 XP per new badge. Rank up every 100 XP until level six.')}</small></details>
   <button data-go="profile" class="gp-link">${t('Defterim','Notebook')} ↗</button></aside></div>`
  }
  show()
  let day=date()
  const timer=setInterval(()=>{if(day!==date()){day=date();show()}},15000)
  return ()=>clearInterval(timer)
 }
 function vizier(h){
  const deck=t([
   ['Seher','Haliç’te üç zahire gemisi bekliyor. Fırıncıların unu yarın bitecek.','Yükleri hazineden satın al','Ekmek arzı düzeldi, kasa hafifledi.','Tüccarla vadeli anlaş','Ödeme ertelendi. İki gemi yükünü bıraktı.'],
   ['Kuşluk','Kemerlerden biri sızdırıyor. Suyun kesilmesi beklenen üç mahalle var.','Ustaları hemen çağır','Kaçak onarıldı, çeşmeler açık kaldı.','Suyu sırayla dağıt','Masraf düşük kaldı. Çeşmelerde sıra uzadı.'],
   ['Öğle','Bursa’dan gelen ipekçiler geçiş vergisinin hafifletilmesini istiyor.','Bir mevsim indirim yap','Yeni kervanlar pazara girdi.','Tarifeyi koru','Gelir arttı. Bazı tüccarlar başka iskelelere yöneldi.'],
   ['İkindi','Bir vakıf, boş bir yapıyı mahalleye açacak. Önceliğin hangisi?','İmaret kur','Sıcak yemek dağıtımı başladı.','Han aç','Oda kiraları vakfa gelir sağladı.'],
   ['Akşam','Son dilekçe çarşıdaki eksik tartılardan yakınıyor.','Terazileri denetlet','Ölçüler eşitlendi, alışverişe güven arttı.','Esnafa düzeltme süresi ver','Tezgâhlar açık kaldı. Şikâyetler henüz dinmedi.']
  ],[
   ['Dawn','Three grain ships await at the Golden Horn. Bakeries have one day of flour.','Buy the cargo','Bread supply recovered at a cost.','Negotiate credit','Only two ships unloaded.'],
   ['Morning','An aqueduct leaks above three districts.','Repair it today','The fountains kept running.','Ration the water','Queues grew at the fountains.'],
   ['Noon','Silk merchants from Bursa seek a lower toll.','Cut it for a season','New caravans arrived.','Maintain the toll','Revenue rose. Some merchants left.'],
   ['Afternoon','A foundation can reopen an unused building. Which purpose should it serve?','Public kitchen','Hot meals reached the district.','An inn','Room rents funded the foundation.'],
   ['Evening','Shoppers report inaccurate weights.','Inspect the scales','Trust in trade improved.','Allow time to comply','Stalls stayed open. Complaints continued.']
  ])
  const deltas=[[[-32,15,7],[-8,4,-3]],[[-28,17,0],[-4,-11,0]],[[-10,3,18],[21,-4,-12]],[[-16,18,0],[12,0,9]],[[-12,8,7],[4,-9,4]]]
  const labels=t(['Hazine','Huzur','Ticaret'],['Treasury','Welfare','Trade'])
  let s,history
  function start(){s=[78,42,38];history=[];show()}
  function show(){
   const i=history.length,q=deck[i],end=!q
   h.innerHTML=`<div class="gp">${link}${stats(labels.map((a,k)=>[a,s[k]]))}<div class="gp-story"><div class="gp-cover" style="--art:url('salon.webp')"><div class="kicker">${end?t('Gün sonu','End of day'):q[0]+' · '+(i+1)+' / 5'}</div><h3>${end?(Math.min(...s)>=35?t('Dengeli idare','Balanced rule'):(exploreLocale.active?t('','Needs attention')+' · '+labels[s.indexOf(Math.min(...s))]:labels[s.indexOf(Math.min(...s))]+t(' öncelik bekliyor',' needs attention'))):q[1]}</h3></div>
   <aside>${end?award('vizier')+`<button class="gp-act" id="gp-again">${t('Yeniden oyna','Play again')} ↻</button>`:`<h4>${t('Hükmün nedir?','Your decree')}</h4>${[0,1].map(j=>`<button class="gp-opt" data-pick="${j}" ${s[0]+deltas[i][j][0]<0?'disabled':''}>${q[2+2*j]}<small>${labels[0]} ${deltas[i][j][0]>0?'+':''}${deltas[i][j][0]}</small></button>`).join('')}`}
   <small>${t('Kurgusal senaryo. Gün sonunda üç değeri de 35 ve üzerinde tutmaya çalış.','Fictional scenario. Keep all three at 35 or more.')}</small>
   <div aria-live="polite">${history.slice().reverse().join('')}</div></aside></div></div>`
   if(end)h.querySelector('#gp-again').onclick=start
   h.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{
    const j=+b.dataset.pick,change=deltas[i][j]
    s=s.map((v,k)=>v+change[k])
    history.push(`<p><b>${q[0]} · ${q[2+2*j]}</b><br>${q[3+2*j]}<small>${change.map((v,k)=>labels[k]+' '+(v>0?'+':'')+v).join(' · ')}</small></p>`)
    show()
   })
  }
  start()
 }

 function trade(h){
  const cities=exploreLocale.local(['Bursa','İstanbul','İzmir','Edirne']),goods=t(['İpek','Baharat','Üzüm'],['Silk','Spices','Grapes'])
  const base=[[11,18,8],[21,11,12],[18,16,5],[19,20,11]]
  let day,cash,at,stock,note
  const prices=i=>base[i].map((p,j)=>p+(day*3+j*2+i)%5-2)
  const fare=i=>6+Math.abs(i-at)*2
  function start(){day=1;cash=120;at=0;stock=[0,0,0];note='';show()}
  function show(end=false){
   const used=stock.reduce((a,b)=>a+b),p=prices(at)
   const value=cash+stock.reduce((s,n,i)=>s+n*(p[i]-1),0)
   h.innerHTML=`<div class="gp">${link}${stats([[t('Durak','Stop'),cities[at]],[t('Gün','Day'),day+'/7'],['Akçe',end?value:cash],[t('Yük','Cargo'),(end?0:used)+'/8']])}
   <div class="gp-story"><section><div class="gp-cover gp-short" style="--art:url('sea.webp')"><div class="kicker">${t('Hedef · 180 akçe','Goal · 180 akçe')}</div><h3>${end?value+' akçe':cities[at]}</h3></div>
   ${end?`<h4>${t('Net kazanç','Net profit')} · ${value-120} akçe</h4>${value>=180?award('trade'):t('Hedefe ulaşamadın. Bursa’dan ipek alıp İstanbul’da satmayı dene.','Try selling Bursa silk in Istanbul.')}<p><button id="restart" class="gp-act">${t('Yeni sefer','New journey')} ↻</button></p>`:
   goods.map((g,i)=>`<div class="gp-product"><b>${g} × ${stock[i]}</b><button data-buy="${i}" ${used>=8||cash<p[i]?'disabled':''}>${t('Al','Buy')} · ${p[i]}</button><button data-sell="${i}" ${!stock[i]?'disabled':''}>${t('Sat','Sell')} · ${p[i]-1}</button></div>`).join('')}
   <p role="status">${note}</p></section><aside>${end?'':`<h4>${day<7?t('Yola çık · 1 gün','Travel · 1 day'):t('Son pazar','Final market')}</h4>${day<7?cities.map((city,i)=>i===at?'':`<button class="gp-opt" data-travel="${i}" ${cash<fare(i)?'disabled':''}>${city} · −${fare(i)} akçe<small>${goods.map((g,j)=>g+' '+(prices(i)[j]-1)).join(' · ')}</small></button>`).join(''):''}
   <button id="finish" class="gp-act">${t('Yükü sat ve bitir','Liquidate and finish')} · ${value}</button>`}
   <p>${t('Varış noktalarında bugünkü satış fiyatları gösterilir. Her yolculukta piyasa değişir. Fiyatlar ve süreler oyun için kurgulandı.','Routes show today’s selling prices. Prices change with each trip. All values and travel times are simulated.')}</p>
   <button data-go="purse" class="gp-link">${t('Tarihî fiyatları incele','Explore historical prices')} ↗</button></aside></div></div>`
   if(end){h.querySelector('#restart').onclick=start;return}
   h.querySelectorAll('[data-travel]').forEach(b=>b.onclick=()=>{const i=+b.dataset.travel;cash-=fare(i);day++;at=i;note=t('Yeni fiyatlar açıklandı.','New prices announced.');show()})
   for(const action of ['buy','sell'])h.querySelectorAll('[data-'+action+']').forEach(b=>b.onclick=()=>{
    const i=+b.dataset[action],buy=action==='buy'
    stock[i]+=buy?1:-1;cash+=buy?-p[i]:p[i]-1;note=exploreLocale.active?goods[i]+' · '+exploreLocale.local(buy?'Purchased':'Sold'):goods[i]+(buy?t(' alındı.',' purchased.'):t(' satıldı.',' sold.'));show()
   })
   h.querySelector('#finish').onclick=()=>show(true)
  }
  start()
 }
 function silhouette(type,v){
  const roof='<path d="M-25 -22L0 -37L25 -22L0 -11Z" fill="#c77348" stroke="#743b28"/><path d="M0 -37L0 -11L25 -22Z" fill="#9d4c32"/>'
  const house=`<path fill="#eed9ae" d="M-21 -23L0 -12V5L-21 -5Z"/><path fill="#ae9368" d="M21 -23L0 -12V5L21 -5Z"/><path d="M-18 -16l5 3v6l-5 -3M-10 -12l6 3v6l-6 -3M6 2v-9l7 -4v10" fill="#43352c"/>${roof}`
  const tree='<ellipse fill="#234439" cy="-13" rx="4" ry="14"/><path fill="#354327" d="M-1 -8H1V3H-1Z"/>'
  const art=[
   house,
   house+'<path d="M-22 -18L0 -7L-5 0L-27 -12Z" fill="#ad382c"/><path stroke="#f8cb89" stroke-width="4" d="M-18 -16L-23 -10M-10 -12L-15 -6M-3 -8L-8 -3"/>',
   '<ellipse cy="-3" rx="20" ry="10" fill="#ebe0c1"/><ellipse cy="-4" rx="17" ry="7" fill="#499591"/><path stroke="#e1cf9d" stroke-width="6" d="M0 -4V-20"/><ellipse cy="-18" rx="9" ry="4" fill="#fff0cb"/><circle cy="-24" r="3" fill="#f3c668"/>',
   '<path d="M17 0V-40L20 -53L23 -40V0" fill="#e6c694"/><path stroke="#784f2e" stroke-width="2" d="M15 -29H25"/>'+house+'<path d="M-20 -23a20 20 0 0 1 40 0q-20 11 -40 0" fill="#527275"/><path fill="#9cb1a7" d="M-18 -23Q-16 -40 0 -43Q-9 -39 -10 -21Z"/><path stroke="#ffc461" stroke-width="2" d="M0 -48V-42"/>'
  ]
  return type<0?`<g transform="translate(-16 0) scale(.8)">${tree}</g>`:`<g transform="scale(${v===2?1.18:.93})">${art[type]}</g>${v===2?'<g transform="translate(-25 2) scale(.72)">'+tree+'</g>':''}`
 }
 function town(h){
  const names=t(['Konak','Çarşı','Çeşme','Külliye'],['House','Bazaar','Fountain','Complex'])
  const benefits=t(['12 kişilik konut','Her tur +9 akçe','20 kişiye su','Her tur +4 göç'],['Homes for 12','+9 akçe per turn','Water for 20','+4 arrivals per turn'])
  const costs=[26,34,22,44]
  let city,selected=5
  try{city=JSON.parse(localStorage.getItem('mahalle1'))}catch{}
  function start(){city={plots:Array(16).fill(null),cash:100,pop:0,turn:1};selected=5;show()}
  function show(){
   try{localStorage.setItem('mahalle1',JSON.stringify(city))}catch{}
   const {cash,pop,plots,turn}=city,plot=plots[selected],tot=[0,0,0,0]
   plots.forEach(p=>{if(p)tot[p[0]]+=p[1]})
   const limit=Math.min(tot[0]*12,tot[2]*20),income=7+tot[1]*9+Math.floor(pop/4),growth=Math.min(limit-pop,5+tot[3]*4)
   const tiles=plots.map((p,i)=>{
    const x=i%4,y=Math.floor(i/4)
    return `<g role="button" aria-label="${i+1} · ${p?names[p[0]]:t('Boş arsa','Empty lot')}" tabindex="0" data-lot="${i}" transform="translate(${(x-y)*42} ${(x+y)*21})"><path fill="#655333" d="M-41 0L0 21L41 0V7L0 28L-41 7Z"/><path fill="${selected===i?'#ddac5e':p?'#b39461':'#748458'}" stroke="${selected===i?'#ffe09e':'#c6b382'}" stroke-width="2" d="M-41 0L0 -20L41 0L0 20Z"/>${silhouette(p?p[0]:-1,p?.[1])}</g>`
   }).join('')
   h.innerHTML=`<div class="gp">${link}${stats([[t('Tur','Turn'),turn],['Akçe',cash],[t('Nüfus','Residents'),pop+'/'+limit],[t('Gelir','Income'),'+'+income]])}
   <div class="gp-story"><section><svg class="gp-town" viewBox="-180 -62 360 236">${tiles}</svg>
   <p>${t('Hedef 40 kişi. Arsa seç, konak ve çeşme kur. Nüfusu konut ve su kapasitesi sınırlar.','Goal 40 residents. Choose a lot and build houses and fountains. Both water and housing limit growth.')}</p>
   <p>${t('Konut','Housing')} ${tot[0]*12} · ${t('Su','Water')} ${tot[2]*20} · ${t('Cihazda kayıtlı','Saved locally')}</p>
   <details><summary>${t('Şehri sıfırla','Reset city')}</summary><button class="gp-opt" id="restart">${t('Kaydı sil ve yeniden kur','Clear save and restart')}</button></details></section>
   <aside>${pop>=40?`<h4>✓ ${t('Mahalle kuruldu','District established')}</h4>${award('town')}`:''}<button id="settle" class="gp-act">${t('Sonraki tur','Next turn')} · +${income} akçe · +${growth} ${t('kişi','people')}</button>
   <h4>${t('Arsa','Lot')} ${selected+1} ${plot?'· '+names[plot[0]]+' '+plot[1]+'/2':''}</h4>
   ${names.map((n,i)=>{
    if(plot&&(plot[1]===2||plot[0]!==i))return ''
    return `<button class="gp-opt" data-build="${i}" ${cash<costs[i]?'disabled':''}>${plot?t('Geliştir','Upgrade'):n} · ${costs[i]} akçe<small>${benefits[i]}</small></button>`
   }).join('')}
   ${plot?`<button class="gp-link" id="demolish">${t('Yık · Nüfus azalabilir','Demolish · Population may fall')}</button>`:''}</aside></div></div>`
   h.querySelectorAll('[data-lot]').forEach(b=>{b.onclick=()=>{selected=+b.dataset.lot;show()};b.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();b.onclick();h.querySelector('[data-lot="'+selected+'"]').focus()}}})
   h.querySelectorAll('[data-build]').forEach(b=>b.onclick=()=>{const i=+b.dataset.build;city.cash-=costs[i];plots[selected]=[i,plot?2:1];show()})
   if(plot)h.querySelector('#demolish').onclick=()=>{plots[selected]=null;tot[plot[0]]-=plot[1];city.pop=Math.min(pop,tot[0]*12,tot[2]*20);show()}
   h.querySelector('#settle').onclick=()=>{city.cash+=income;city.turn++;city.pop+=growth;show()}
   h.querySelector('#restart').onclick=start
  }
  const validPlot=p=>p===null||(Array.isArray(p)&&Number.isInteger(p[0])&&p[0]>=0&&p[0]<names.length&&[1,2].includes(p[1]))
  if(Array.isArray(city?.plots)&&city.plots.length===16&&city.plots.every(validPlot)&&
    [city.cash,city.turn,city.pop].every(v=>Number.isSafeInteger(v)&&v>=0)&&city.turn>0)show()
  else start()
 }

 function lab(h){
  const cases=t([
   [1727,'Matbaa izni','İbrahim Müteferrika ve Said Efendi’nin basım girişimine izin verilsin mi?','Belirli eserler için izin ver','İzni ertele','1729 · Vankulu Lugatı basıldı.','1732 · Kâtip Çelebi’nin Cihannümâ’sı yayımlandı.','Türkçe basılı başvuru eserleri daha geç yaygınlaşabilirdi. Gayrimüslim toplulukların matbaaları zaten faaldi.'],
   [1839,'Tanzimat','Can ve mal güvenliği ile vergi düzeni için taahhütler nasıl duyurulsun?','Gülhane’de ferman oku','Yalnız valilere talimat gönder','1839 · Ferman kamu önünde okundu.','1840 · Yeni bir ceza kanunnamesi çıkarıldı. Uygulamalar bölgeden bölgeye değişti.','Hakların halkça bilinmesi daha uzun sürebilir, uygulamada valilerin yorumu ağırlık kazanabilirdi.'],
   [1876,'Meşrutiyet','Temsil ve yönetim kuralları bir anayasada toplansın mı?','Kanun-ı Esasi’yi ilan et','Danışma meclisleriyle sürdür','1877 · İlk Osmanlı parlamentosu toplandı.','1878 · Meclisin çalışmaları durduruldu. 1908’de yeniden seçim yapıldı.','Yerel taleplerin merkezde seçilmiş vekillerce dile getirilmesi gecikebilirdi.'],
   [1923,'Başkent','Yeni devletin yönetim merkezi neresi olsun?','Ankara','İstanbul','13 Ekim 1923 · TBMM Ankara’yı başkent kabul etti.','1920’lerde bakanlıklar, yeni konutlar ve kamu yapıları Ankara’nın büyümesini hızlandırdı.','İstanbul’un mevcut kurumlarından yararlanılabilir, Ankara’daki kamu yatırımları daha sınırlı kalabilirdi.']
  ],[
   [1727,'Printing','Permit Müteferrika and Said Efendi to print?','License selected works','Delay permission','1729 · The Vankulu dictionary was printed.','1732 · Kâtip Çelebi’s Cihannümâ appeared in print.','Printed Turkish reference works might have spread later. Non-Muslim communities already ran presses.'],
   [1839,'Tanzimat','How should guarantees for property, life and taxes be communicated?','Read a public edict','Instruct governors privately','1839 · The edict was read at Gülhane.','1840 · A penal code followed. Enforcement varied regionally.','Public awareness might have spread more slowly, increasing governors’ discretion.'],
   [1876,'Constitution','Codify representative government?','Proclaim the constitution','Retain advisory bodies','1877 · Parliament convened.','1878 · Parliament was suspended. Elections resumed in 1908.','Local demands might have reached elected representatives later.'],
   [1923,'Capital','Where should the government sit?','Ankara','Istanbul','13 October 1923 · Parliament designated Ankara.','In the 1920s, ministries, housing and public works accelerated growth.','Existing institutions could have been reused in Istanbul, slowing investment in Ankara.']
  ])
  function show(i,pick){
   const [year,name,question,a,b,c,d,e]=cases[i]
   const ix=events.findIndex(ev=>ev.year===year)
   h.innerHTML=`<div class="gp">${link}<div class="gp-flex">${cases.map(([y,n],j)=>`<button class="gp-tab" aria-pressed="${j===i}" data-case="${j}">${y} · ${n}</button>`).join('')}</div>
   <div class="gp-story"><div class="gp-cover" style="--art:url('${['new/ink','reel2','meclis','new/ankara'][i]}.webp')"><div class="kicker">${year} · ${name}</div><h3>${question}</h3></div><aside>${[a,b].map((x,j)=>`<button class="gp-opt" data-choice-lab="${j}" aria-pressed="${pick===j}">${x}</button>`).join('')}
   ${pick===undefined?`<p>${t('Seçimini yap, ardından yaşananlarla olası bir alternatifi karşılaştır.','Choose to compare the record with a hypothetical outcome.')}</p>`:
   `<div role="status"><h4>${pick?t('Alternatifi seçtin','You chose the alternative'):t('Tarihteki seçimi yaptın','You followed history')}</h4><b>${t('Tarihî kayıt','Historical record')} · ${a}</b><p>${c}</p><p>${d}</p><b>${t('Varsayım','Hypothesis')} · ${b}</b><p>${e}</p></div>${award('lab')}<button class="gp-link" data-go="${ix<0?'chrono':'event'+ix}">${t('Tarih şeridine git','Explore the timeline')} ↗</button>`}</aside></div></div>`
   h.querySelectorAll('[data-case]').forEach(b=>b.onclick=()=>show(+b.dataset.case))
   h.querySelectorAll('[data-choice-lab]').forEach(b=>b.onclick=()=>show(i,+b.dataset.choiceLab))
  }
  show(0)
 }
 function duel(h){
  let room,waiting=false,closed=false,timer,answers=[],questions,first
  const txt=t('Aynı cihazda oyna','Play on one device')
  const page=body=>{h.innerHTML=`<div class="gp">${link}<div class="gp-quiz">${body}</div></div>`}
  const on=(sel,fn)=>{const b=h.querySelector(sel);if(b)b.onclick=fn}
  function lobby(){
   clearTimeout(timer);room=null;answers=[]
   let last=''
   try{last=localStorage.getItem('matchCode')||''}catch{}
   page(`<div class="gp-story"><div class="gp-cover" style="--art:url('meclis.webp')"><div class="kicker">${t('2 oyuncu · 6 soru','2 players · 6 questions')}</div><h3>${t('Hangi yılda?','Which year?')}</h3><button class="gp-act" id="localplay">${txt} →</button></div><aside>
   ${staticAtlas?`<h4>${t('İki oyuncu','Two players')}</h4>
   <p>${t('Aynı altı soruyu sırayla yanıtlayın. İlk turdan sonra cihazı diğer oyuncuya verin.','Take turns answering the same six questions. Pass the device to the other player after the first round.')}</p>
   <small>${t('Bu sürümde çevrimiçi oda açılamıyor.','Online rooms are unavailable on this site.')}</small>`:`
   <h4>${t('Davetli yarışma','Private match')}</h4><p>${t('Siteye erişimi olan başka bir hesapla oyna. İkiniz de aynı altı soruyu kendi zamanınızda yanıtlayın. Oda 24 saat açık.','Play with another account that has site access. Each player answers the same six questions within 24 hours.')}</p>
   <button id="create" class="gp-act">${t('Oda oluştur','Create room')}</button>
   <form id="matchjoin"><label>${t('Oda kodu','Room code')}<input maxlength="12" autocomplete="off" required pattern="[A-Fa-f0-9]{12}" value="${/^[A-F0-9]{12}$/.test(last)?last:''}"></label>
   <button class="gp-opt">${t('Katıl veya devam et','Join or resume')} →</button></form>
   <p role="status"></p>`}</aside></div>`)
   on('#localplay',()=>{
    const mix=a=>a.map(v=>[Math.random(),v]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
    const pool=events.filter(e=>Number.isInteger(e.year)&&e.year>=1300&&!e.name.includes(String(e.year)))
    questions=mix(pool).slice(0,6).map(e=>{
     const choices=mix([e.year,...mix([...new Set(pool.map(o=>o.year))].filter(y=>y!==e.year)).slice(0,3)])
     return {q:[e.name,e.name],choices,key:choices.indexOf(e.year)}
    })
    first=null;play()
   })
   if(staticAtlas)return
   on('#create',()=>request('create'))
   h.querySelector('form').onsubmit=e=>{e.preventDefault();request('join',h.querySelector('input').value.toUpperCase())}
  }
  async function request(action,code=room?.code){
   if(waiting||closed)return
   waiting=true;clearTimeout(timer)
   h.querySelectorAll('button:not([data-go])').forEach(b=>b.disabled=true)
   try{
    const res=await fetch('/api/match'+(action?'':'?code='+code),action?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,code,answers})}:{cache:'no-store'})
    if(!res.ok)throw Error(res.status)
    const result=await res.json()
    if(closed)return
    room=result;questions=room.questions
    try{localStorage.setItem('matchCode',room.code)}catch{}
    if(room.done)return finish(room.mine,room.other)
    const ready=!room.submitted
    page(`<div class="kicker">${t('Oda kodu','Room code')}</div><h3 class="roomcode">${room.code}</h3>
    <p>${room.joined?t('İki oyuncu da odada.','Both players joined.'):t('Bu kodu diğer oyuncuyla paylaş.','Share this code with your opponent.')}</p>
    <p>${t('Bitiş','Expires')} · ${new Date(room.expires).toLocaleString(exploreLocale.active?chosenLanguage:EN?'en-GB':'tr-TR')}</p>
    ${ready?`<button class="gp-act" id="begin">${t('Sorulara geç','Start round')} →</button>`:`<p>${t('Yanıtların kaydedildi. Rakip bitirince sonuç otomatik açılacak.','Answers saved. Results appear when your opponent finishes.')}</p>`}
    <p role="status"></p><button class="gp-link" id="back">${t('Lobiye dön','Return to lobby')}</button>`)
    on('#begin',()=>{answers=[];play()});on('#back',lobby)
    if(!ready)timer=setTimeout(()=>request(),6500)
   }catch(err){
    if(closed)return
    const status=h.querySelector('[role=status]')
    if(status)status.innerHTML=`${err.message==='404'?t('Kod geçersiz, oda dolu veya süresi dolmuş.','Invalid code, full or expired.'):t('Bağlantıyı ve site oturumunu kontrol et.','Check your connection and sign-in.')} ${room?`<button class="gp-link" id="retry">${t('Tekrar dene','Retry')}</button> <button class="gp-link" id="back">${t('Lobi','Lobby')}</button>`:''}`
    on('#retry',()=>request(action,code));on('#back',lobby)
   }finally{waiting=false;h.querySelectorAll('button:disabled').forEach(b=>b.disabled=false)}
  }
  function play(){
   const i=answers.length
   if(i===6){
    if(room){page(`<p role="status">${t('Sonuç gönderiliyor…','Submitting…')}</p>`);request('submit');return}
    const score=questions.filter((a,j)=>a.key===answers[j]).length
    if(first!==null)return finish(first,score)
    first=score;answers=[]
    page(`<h3>${t('Sıra ikinci oyuncuda','Pass to player two')}</h3><p>${t('Sonuçlar iki turdan sonra açılır.','Results appear after both rounds.')}</p><button class="gp-act" id="pass">${t('Hazırım','Ready')} →</button>`)
    on('#pass',play);return
   }
   const q=questions[i]
   page(`<div class="kicker">${room?room.code:first===null?t('Oyuncu 1','Player 1'):t('Oyuncu 2','Player 2')} · ${i+1}/6</div><h3>${safeText(exploreLocale.text(q.q[EN?1:0]))}</h3><p>${t('Hangi yılda?','Which year?')}</p><div class="gp-answers">${q.choices.map((v,j)=>`<button class="gp-opt" data-year="${j}">${v}</button>`).join('')}</div>`)
   h.querySelectorAll('[data-year]').forEach(b=>b.onclick=()=>{answers.push(+b.dataset.year);play()})
  }
  function finish(a,b){
   const names=room?t(['Sen','Rakip'],['You','Opponent']):t(['Oyuncu 1','Oyuncu 2'],['Player 1','Player 2'])
   page(`<h3>${a===b?t('Berabere','Draw'):t('Kazanan','Winner')+' · '+names[+(a<b)]}</h3>${stats([[names[0],a+'/6'],[names[1],b+'/6']])}${award('duel')}${questions.map(o=>`<p>${safeText(exploreLocale.text(o.q[EN?1:0]))} · <b>${o.choices[o.key]}</b></p>`).join('')}<button id="again" class="gp-act">${t('Yeni yarışma','New match')} ↻</button>`)
   on('#again',lobby)
  }
  lobby();return ()=>{closed=true;clearTimeout(timer)}
 }
 return {pages:{gamehub,vizier,trade,town,lab,duel},catalog,award,level}
})()
